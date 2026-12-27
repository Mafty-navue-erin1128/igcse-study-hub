(function () {
const { EXAM_GUIDE, BUSINESS_NOTES, ECONOMICS_NOTES, QUESTION_BANK, MOCK_PAPERS = [] } = window.IGCSE_DATA || {};
if (!EXAM_GUIDE || !BUSINESS_NOTES || !ECONOMICS_NOTES || !QUESTION_BANK) {
  document.body.innerHTML = '<div style="padding:40px;font-family:sans-serif;"><h2>资料加载失败</h2><p>请确认 data/ 目录下的 JS 文件完整。</p></div>';
  return;
}

const STORAGE_KEY = 'igcse_study_hub_state_v1';

const PDF_DOCS = [
  {
    id: 'note-bus',
    title: 'IGCSE Business Studies (0450) 双语复习笔记',
    desc: '覆盖全书 6 大 Section 核心术语、对比表格、必背公式与英文满分示范。',
    url: './notes-pdf/IGCSE-Business-Studies-双语复习手册.pdf'
  },
  {
    id: 'note-econ',
    title: 'IGCSE Economics (0455 / 2027 新考纲) 双语复习笔记',
    desc: '覆盖全书 6 大 Section，含 2027 新考纲六大宏观目标（新增环境可持续性）与三大政策对比。',
    url: './notes-pdf/IGCSE-Economics-2027新考纲-双语复习手册.pdf'
  },
  {
    id: 'note-2024',
    title: '2024 June 0450/11 真题逐题精讲与范文',
    desc: 'Q1–Q4 全部 20 道真题中文拆解、给分清单与英文满分作答示范。',
    url: './notes-pdf/2024-June-Paper11-真题全解与满分范文.pdf'
  }
];

const ALL_NOTES = [...BUSINESS_NOTES, ...ECONOMICS_NOTES];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          readDocs: Array.isArray(parsed.readDocs) ? parsed.readDocs : [],
          questions: parsed.questions && typeof parsed.questions === 'object' ? parsed.questions : {}
        };
      }
    }
  } catch (_) {}
  return {
    readDocs: [],
    questions: {}
  };
}

let state = loadState();
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
  renderHeaderStats();
}

function getQState(qid) {
  if (!state.questions[qid]) {
    state.questions[qid] = {
      attempts: 0,
      wrongAttempts: 0,
      hintLevel: 0, // 0 = no hint (first try), 1 = CN hint, 2 = EN keywords, 3 = full model + CN explain
      mastered: false,
      mustRestate: false, // after seeing model answer, must restate in own English to master
      lastAnswer: '',
      lastEval: null,
      manualOverrides: {}
    };
  }
  return state.questions[qid];
}

// UI State
let currentTab = 'library';
let libraryFilter = 'all';
let librarySearch = '';
let selectedLibId = 'exam-guide';
let selectedPdfUrl = PDF_DOCS[0].url;
let hideTermDefs = false;

let quizFilter = 'all';
let currentQuestionId = QUESTION_BANK[0].id;
let justMasteredId = null;
let selectedMockId = MOCK_PAPERS[0]?.id || 'past2024';
let timerSeconds = 90 * 60;
let timerInterval = null;

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.nav-btn').forEach(b => {
    const active = b.dataset.tab === tab;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tab}`));
  if (tab === 'library') renderLibrary();
  if (tab === 'quiz') renderQuiz();
  if (tab === 'paper2024') renderPaper2024();
  if (tab === 'progress') renderProgress();
}

function renderHeaderStats() {
  const masteredCount = QUESTION_BANK.filter(q => state.questions[q.id]?.mastered).length;
  const readCount = state.readDocs.length;
  const totalDocs = ALL_NOTES.length + 1; // +1 for exam guide
  document.getElementById('headerStats').innerHTML = `
    <span class="stat-chip">📖 已读资料 ${readCount}/${totalDocs}</span>
    <span class="stat-chip">✅ 已弄懂 ${masteredCount}/${QUESTION_BANK.length} 题</span>
  `;
}

// ---------------------------------------------------------------------------
// TAB 1: STUDY LIBRARY (温习资料库)
// ---------------------------------------------------------------------------
document.getElementById('libraryFilters').addEventListener('click', e => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  libraryFilter = pill.dataset.filter;
  document.querySelectorAll('#libraryFilters .pill').forEach(p => p.classList.toggle('active', p === pill));
  renderLibraryList();
});

document.getElementById('librarySearch').addEventListener('input', e => {
  librarySearch = e.target.value.trim().toLowerCase();
  renderLibraryList();
});

function getLibraryItems() {
  const items = [
    {
      id: 'exam-guide',
      type: 'exam',
      badge: '考试方式',
      badgeClass: 'badge-exam',
      title: 'IGCSE 考试方式与高分答题模板',
      sub: '0450/11 题型拆解 · AO1-AO4 评分规则'
    },
    ...BUSINESS_NOTES.map(n => ({
      id: n.id,
      type: 'business',
      badge: `Business · ${n.section}`,
      badgeClass: 'badge-bus',
      title: n.titleCn,
      sub: n.titleEn,
      raw: n
    })),
    ...ECONOMICS_NOTES.map(n => ({
      id: n.id,
      type: 'economics',
      badge: `Econ 2027 · ${n.section}`,
      badgeClass: 'badge-econ',
      title: n.titleCn,
      sub: n.titleEn,
      raw: n
    })),
    {
      id: 'raw-pdfs',
      type: 'pdfs',
      badge: '原版 PDF',
      badgeClass: 'badge-pdf',
      title: '双语笔记离线下载与打印说明',
      sub: '支持 iPad / iPhone 离线保存与打印'
    }
  ];

  return items.filter(item => {
    if (libraryFilter !== 'all' && item.type !== libraryFilter) return false;
    if (!librarySearch) return true;
    const hay = [
      item.title,
      item.sub,
      item.raw?.summaryCn || '',
      item.raw?.chapters || '',
      ...(item.raw?.keyTerms || []).map(t => `${t.en} ${t.cn} ${t.defEn} ${t.noteCn}`),
      ...(item.raw?.coreConceptsCn || []).map(c => `${c.heading} ${(c.points || []).join(' ')}`)
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(librarySearch);
  });
}

function renderLibrary() {
  renderLibraryList();
  renderLibraryReader();
}

function renderLibraryList() {
  const listEl = document.getElementById('libraryList');
  const items = getLibraryItems();
  if (!items.length) {
    listEl.innerHTML = `<p style="color:var(--muted);font-size:13px;padding:8px;">没有匹配的资料，请换个关键词。</p>`;
    return;
  }
  listEl.innerHTML = items
    .map(item => {
      const isRead = state.readDocs.includes(item.id);
      return `
        <button class="lib-item ${item.id === selectedLibId ? 'active' : ''}" data-id="${item.id}">
          <div class="lib-item-top">
            <span class="badge ${item.badgeClass}">${item.badge}</span>
            ${isRead ? '<span class="badge badge-done">已读</span>' : ''}
          </div>
          <div class="lib-item-title">${item.title}</div>
          <div class="lib-item-sub">${item.sub}</div>
        </button>
      `;
    })
    .join('');

  listEl.querySelectorAll('.lib-item').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedLibId = btn.dataset.id;
      renderLibraryList();
      renderLibraryReader();
    });
  });
}

function renderLibraryReader() {
  const reader = document.getElementById('libraryReader');
  if (selectedLibId === 'exam-guide') {
    const isRead = state.readDocs.includes('exam-guide');
    reader.innerHTML = `
      <div class="reader-header">
        <span class="badge badge-exam">必读 · 考试方式与得分规则</span>
        <h2>${EXAM_GUIDE.title}</h2>
        <p class="reader-meta">${EXAM_GUIDE.subtitle}</p>
      </div>
      <div class="summary-box">
        <strong>${EXAM_GUIDE.paperStructure.title}</strong><br/>
        ${EXAM_GUIDE.paperStructure.summaryCn}
      </div>
      <h3>📌 Paper 1 五大题型得分公式（a → e 递增）</h3>
      ${EXAM_GUIDE.paperStructure.breakdown
        .map(
          b => `
        <div class="concept-block">
          <h4>${b.part} · ${b.marks} <span style="color:var(--muted);font-weight:500;">(${b.ao})</span></h4>
          <p style="margin:4px 0 8px;font-size:14px;"><strong>中文策略：</strong>${b.cnTip}</p>
          <div class="model-en" style="margin-bottom:6px;"><strong>英文骨架：</strong>${b.enTemplate}\n<strong>真题范例：</strong>${b.example}</div>
        </div>
      `
        )
        .join('')}

      <h3>📈 ${EXAM_GUIDE.economicsExamGuide.title}</h3>
      <p style="font-size:14px;color:var(--muted);">${EXAM_GUIDE.economicsExamGuide.summaryCn}</p>
      <div class="terms-grid">
        ${EXAM_GUIDE.economicsExamGuide.commandWords
          .map(
            c => `
          <div class="term-card">
            <div class="term-en">${c.word}</div>
            <div class="term-note" style="margin-top:6px;">${c.cn}</div>
          </div>
        `
          )
          .join('')}
      </div>

      <h3>🏆 四条考场黄金法则</h3>
      <div class="concept-block">
        <ul>
          ${EXAM_GUIDE.goldenRules.map(r => `<li><strong>${r.title}：</strong>${r.detail}</li>`).join('')}
        </ul>
      </div>

      <div class="reader-actions">
        <button class="btn ${isRead ? 'btn-emerald' : 'btn-secondary'}" id="toggleReadBtn">
          ${isRead ? '✅ 已标记温习完成' : '☑️ 标记本篇已读'}
        </button>
        <button class="btn btn-primary" id="jumpPracticeBtn">✍️ 看完规则了，去挑战 2024 真题 →</button>
      </div>
    `;
    document.getElementById('toggleReadBtn').onclick = () => toggleRead('exam-guide');
    document.getElementById('jumpPracticeBtn').onclick = () => {
      quizFilter = 'past2024';
      currentQuestionId = QUESTION_BANK.find(q => q.category === 'past2024').id;
      switchTab('quiz');
    };
    return;
  }

  if (selectedLibId === 'raw-pdfs') {
    reader.innerHTML = `
      <div class="reader-header">
        <span class="badge badge-pdf">原版教材与真题</span>
        <h2>📥 双语笔记下载 & iPad/iPhone 使用贴士</h2>
        <p class="reader-meta">所有章节笔记已全部内置在左侧「温习资料库」中可直接阅读和打印；你也可以下载下方 3 份排版精美的 PDF 复习手册离线收藏。在 iPhone / iPad Safari 中点击底部分享按钮 →「添加到主屏幕」，即可像独立 App 一样随时刷 6 套模拟卷！</p>
      </div>
      <div class="pdf-card-grid">
        ${PDF_DOCS.map(
          d => `
          <div class="pdf-card">
            <div>
              <strong>${d.title}</strong>
              <p style="font-size:12.5px;color:var(--muted);margin:6px 0 0;">${d.desc}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              
              <a class="btn btn-secondary" href="${d.url}" target="_blank" rel="noopener">打开 / 保存 PDF ↗</a>
            </div>
          </div>
        `
        ).join('')}
      </div>
      
    `;
    reader.querySelectorAll('.pdf-preview-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedPdfUrl = btn.dataset.url;
        document.getElementById('pdfFrame').src = selectedPdfUrl;
      });
    });
    return;
  }

  // Regular Note (Business or Economics)
  const note = ALL_NOTES.find(n => n.id === selectedLibId) || BUSINESS_NOTES[0];
  const isRead = state.readDocs.includes(note.id);
  const relatedQs = QUESTION_BANK.filter(q => q.relatedNoteId === note.id);

  reader.innerHTML = `
    <div class="reader-header">
      <span class="badge ${note.subject === 'business' ? 'badge-bus' : 'badge-econ'}">
        ${note.subject === 'business' ? 'Business Studies (0450)' : 'Economics (0455 · 2027 新考纲)'} · ${note.section}
      </span>
      <h2>${note.titleCn}</h2>
      <p class="reader-en">${note.titleEn}</p>
      <p class="reader-meta">覆盖章节：${note.chapters}</p>
    </div>

    <div class="summary-box">
      <strong>💡 中文核心导读：</strong>${note.summaryCn}
    </div>

    <div class="section-heading">
      <h3>🔤 核心英文术语与标准定义（Define 题必背）</h3>
      <button class="btn btn-secondary" id="toggleBlurBtn" style="padding:6px 12px;font-size:12.5px;">
        ${hideTermDefs ? '👁️ 显示英文定义' : '🙈 遮挡英文定义自测'}
      </button>
    </div>
    <div class="terms-grid">
      ${note.keyTerms
        .map(
          t => `
        <div class="term-card">
          <div class="term-title">
            <span class="term-en">${t.en}</span>
            <span class="term-cn">${t.cn}</span>
          </div>
          <div class="term-def ${hideTermDefs ? 'blurred' : ''}" title="点击切换显示">${t.defEn}</div>
          <div class="term-note">📌 ${t.noteCn}</div>
        </div>
      `
        )
        .join('')}
    </div>

    <div class="section-heading">
      <h3>🧠 中文重难点精讲</h3>
    </div>
    ${note.coreConceptsCn
      .map(
        c => `
      <div class="concept-block">
        <h4>${c.heading}</h4>
        <ul>${c.points.map(p => `<li>${p}</li>`).join('')}</ul>
      </div>
    `
      )
      .join('')}

    ${
      note.formulas?.length
        ? `
      <div class="formula-box">
        <strong>🧮 必背公式 / 口诀：</strong>
        ${note.formulas.map(f => `<code>${f}</code>`).join('')}
      </div>
    `
        : ''
    }

    <div class="model-box">
      <div class="model-q">✍️ 英文作答满分示范：${note.modelAnswer.question}</div>
      <div class="model-en">${note.modelAnswer.answerEn}</div>
      <div class="model-cn"><strong>🎯 中文得分拆解：</strong>${note.modelAnswer.explainCn}</div>
    </div>

    <div class="reader-actions">
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn ${isRead ? 'btn-emerald' : 'btn-secondary'}" id="toggleReadBtn">
          ${isRead ? '✅ 已标记读完' : '☑️ 标记本节已读'}
        </button>
        <button class="btn btn-secondary" id="printNoteBtn">🖨️ 打印 / 存为 PDF</button>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        ${
          relatedQs.length
            ? `<button class="btn btn-primary" id="practiceRelatedBtn">✍️ 立刻做本节配套考题（${relatedQs.length} 题）→</button>`
            : `<button class="btn btn-primary" id="practiceAllBtn">✍️ 去互动问答区练习 →</button>`
        }
      </div>
    </div>
  `;

  document.getElementById('toggleBlurBtn').onclick = () => {
    hideTermDefs = !hideTermDefs;
    renderLibraryReader();
  };
  reader.querySelectorAll('.term-def').forEach(el => {
    el.addEventListener('click', () => el.classList.toggle('blurred'));
  });
  document.getElementById('toggleReadBtn').onclick = () => toggleRead(note.id);
  document.getElementById('printNoteBtn').onclick = () => window.print();
  const relBtn = document.getElementById('practiceRelatedBtn');
  if (relBtn) {
    relBtn.onclick = () => {
      if (!state.readDocs.includes(note.id)) {
        state.readDocs.push(note.id);
        saveState();
      }
      quizFilter = 'all';
      currentQuestionId = relatedQs[0].id;
      switchTab('quiz');
    };
  }
  const allBtn = document.getElementById('practiceAllBtn');
  if (allBtn) {
    allBtn.onclick = () => switchTab('quiz');
  }
}

function toggleRead(docId) {
  if (state.readDocs.includes(docId)) {
    state.readDocs = state.readDocs.filter(id => id !== docId);
  } else {
    state.readDocs.push(docId);
  }
  saveState();
  renderLibrary();
}

// ---------------------------------------------------------------------------
// TAB 2: MASTERY QUIZ ("弄懂为止" 问答引擎)
// ---------------------------------------------------------------------------
document.getElementById('quizFilters').addEventListener('click', e => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  quizFilter = pill.dataset.qfilter;
  document.querySelectorAll('#quizFilters .pill').forEach(p => p.classList.toggle('active', p === pill));
  const list = getFilteredQuestions();
  if (list.length && !list.some(q => q.id === currentQuestionId)) {
    currentQuestionId = list[0].id;
  }
  renderQuiz();
});

document.getElementById('prevQuestionBtn').addEventListener('click', () => stepQuestion(-1));
document.getElementById('nextQuestionBtn').addEventListener('click', () => stepQuestion(1));
const togglePickerBtn = document.getElementById('togglePickerBtn');
if (togglePickerBtn) {
  togglePickerBtn.addEventListener('click', () => {
    document.getElementById('questionPicker')?.classList.toggle('mobile-open');
  });
}

function getFilteredQuestions() {
  return QUESTION_BANK.filter(q => {
    const qs = getQState(q.id);
    if (quizFilter === 'all') return true;
    if (quizFilter === 'unmastered') return !qs.mastered || q.id === justMasteredId;
    if (quizFilter === 'mistakes') return qs.wrongAttempts > 0;
    if (quizFilter === 'economics') return q.subject === 'economics';
    if (quizFilter === 'business-extra') return q.subject === 'business' && q.category !== 'past2024';
    return q.category === quizFilter;
  });
}

function stepQuestion(delta) {
  justMasteredId = null;
  const list = getFilteredQuestions();
  if (!list.length) return;
  const idx = list.findIndex(q => q.id === currentQuestionId);
  const nextIdx = (idx + delta + list.length) % list.length;
  currentQuestionId = list[nextIdx].id;
  renderQuiz();
}

// ===========================================================================
// 升级版“弄懂为止”评分引擎与状态机（由 Codex 设计并经回归测试验证）
// ===========================================================================
const forms = new Map();
for (const row of [
  'grow grows grew grown growing expand expands expanded expanding expansion',
  'rise rises rose risen rising increase increases increased increasing climb climbs',
  'fall falls fell fallen falling decrease decreases decreased decreasing decline declines drop drops',
  'cost costs',
  'price prices pricing',
  'salary salaries salar',
  'communicat communicate communicates communication communicating',
  'loyal loyalty',
  'productiv productive productivity',
  'motivat motivate motivated motivation',
  'consisten consistent consistency consistently',
  'train trained training',
  'technolog technology technological',
  'efficien efficiency efficient',
  'sav save saves saving savings',
  'innovate innovat innovation innovative',
  'subsid subsidy subsidies subsidise subsidize',
  'packag packaging package',
  'promot promote promotion',
  'depreciat depreciation depreciate depreciates',
  'standard standardised standardized',
  'factory factories',
  'decision decisions',
  'report reports reporting',
  'subordinate subordinates',
  'direct directly',
  'consult consulting consults',
  'make makes making',
  'reinvest reinvests reinvested reinvesting',
  'advert advertises advertising advertisements',
  'employee employees staff',
  'worker workers',
  'manager managers supervisor supervisors superior superiors leader leaders',
  'revenue revenues',
  'order orders',
  'meet meets meeting met',
  'loan loans',
  'borrow borrowing',
  'programmer programmers',
  'boat boats',
  'shop shops',
  'export exports',
  'import imports',
  'market markets',
  'labour labor',
  'stock inventory inventories',
  'unemploy unemployed unemployment',
  'redundanc redundancy redundancies',
  'negotiat negotiate negotiates negotiating negotiation',
  'reallocat reallocate reallocates reallocation',
  'priorit prioritise prioritize priority',
  'opportunit opportunity opportunities',
  'repatriat repatriate repatriates repatriation',
  'differentiat differentiate differentiates differentiation',
  'specialis specialise specialize specialisation specialization',
  'rate rates',
  'wage wages',
  'business businesses',
  'brand brands',
  'competitor competitors',
  'tax taxes'
]) {
  const keys = row.split(' ');
  keys.forEach(k => forms.set(k, keys[0]));
}

const tokens = s =>
  String(s || '')
    .normalize('NFKC')
    .toLowerCase()
    .match(/[a-z]+|\d+(?:\.\d+)?/g) || [];

const phrase = s =>
  tokens(s).map(w => forms.get(w) || w).join(' ');

const lists = {
  'p24-q1b': [
    2,
    'price|selling price;break even|breakeven;profit;budget|budgeting;location|site;stop production|continue production|stop producing|shut down;reduce cost|cut cost;choose suppliers'
  ],
  'p24-q1c': [
    4,
    'rent|lease|mortgage;salary;insurance;interest;advert;heating;lighting;business rates;security;depreciation'
  ],
  'p24-q2c': [
    2,
    'communicat;loyal|committed|commitment|lower turnover;train;consistent service|consistent customer service;familiar;skill|skills'
  ],
  'p24-q3e': [
    2,
    'lower cost|lower production cost|cheaper labour|lower labour cost|cheap labour|cheaper raw materials;market|markets|new customers;tariff|tariffs|quota|quotas|trade barriers;tax|taxes|grant|grants;spread risk|diversify risk;economies of scale'
  ],
  'p24-q4b': [
    2,
    'advert|misleading|false claims|adverts;safe|safety|fit for purpose;label|labels|labelled|labelling|weight|weights;fine|fines;compliance cost|higher cost|cost may rise;refund|refunds;ban|banned'
  ]
};

function numbers(id, a, t) {
  const s = a.normalize('NFKC')
    .toLowerCase()
    .replace(/[−–—]/g, '-')
    .replace(/÷/g, '/')
    .replace(/×/g, '*')
    .replace(/\busd\s*/g, '$')
    .replace(/(\d)[, ](?=\d{3}\b)/g, '$1')
    .replace(/(\d)\.0+\b/g, '$1')
    .replace(/\s+/g, ' ')
    .replace(/\s*([=/])\s*/g, '$1')
    .replace(/ *%/g, '%')
    .replace(/\$ +/g, '$');

  switch (id) {
    case 'p24-q3b':
      return [
        /\bcurrent assets\s*-\s*current liabilities\b|\b420(?:m| million)?\s*-\s*\$?280(?:m| million)?\b(?!\.\d)/.test(s),
        /(?:^|=|\bis |: ?)(?:\$(?:140 ?(?:m|million)|140000000)|140 million (?:dollars|usd))\b(?![.,]\d| *(?:%|kg|billion|million))/.test(s)
      ];
    case 'econ-q3':
      return [
        /(?:^|[= :])[-+]?10%\/\+?20%(?!\d)|% ?change in quantity(?: demanded)?\/% ?change in price/.test(s),
        /(?:^|=|\bis |: ?)[+-]?0?\.50*(?=$|[,;.)\s])(?![0-9%])/.test(s),
        /\b((?:revenue|tr) (?:\w+ ){0,3}(?:rise|go up|goes up)|higher (?:total )?revenue|rise in (?:total )?revenue)\b/.test(t) &&
          !/\b(?:revenue|tr) (?:\w+ ){0,3}(fall|not|unchanged)\b/.test(t)
      ];
    case 'bus-extra-1':
      return [
        /(?:\b25\s*-\s*\$?10|contribution(?: per (?:unit|cake))?)\s*(?:=|is |: ?)\$15\b(?![.,]\d| *%)/.test(s),
        /(?:\b12000\/\$?15|break[ -]?even(?: output)?)\s*(?:=|is |: ?)800 (?:cakes|units)\b/.test(s),
        /(?:\b1000\s*-\s*800|margin of safety|safety margin)\s*(?:=|is |: ?)200 (?:cakes|units)\b/.test(s)
      ];
    case 'bus-extra-3':
      return [
        /(?:^|=|\bis |: ?)\$3\.20*\b(?![.,]\d| *(?:%|kg|million|m\b))/.test(s),
        (/\b(brand|branding|packag|quality|service|atmosphere|design)\b/.test(t) &&
          /\b(raise|charge|higher|rise)\b/.test(t) &&
          /\bprice\b/.test(t)) ||
          (/\b(bulk|cheaper supplier|cheaper suppliers)\b/.test(t) &&
            /\b(lower|reduce|cut|fall|cheaper)\b/.test(t) &&
            /\b(cost|materials|beans)\b/.test(t))
      ];
    case 'bus-extra-7':
      return [
        /\bgross\b[^.]{0,60}\b200000\b[^.]{0,40}\b40%|\bgross profit margin\b[^.]{0,40}\b40%/.test(s),
        /\bnet\b[^.]{0,60}\b80000\b[^.]{0,40}\b16%|\bnet profit margin\b[^.]{0,40}\b16%/.test(s)
      ];
  }
  return null;
}

function evidence(q, a) {
  const t = ' ' + phrase(a) + ' ';
  const has = s => !!phrase(s) && t.includes(' ' + phrase(s) + ' ');
  const hits = q.rubric.map(r => r.keywords.some(k => has(k === 'factor' ? 'factory' : k)));
  const labels = q.rubric.map(r => r.label);
  const list = lists[q.id];

  if (list) {
    const [n, spec] = list;
    const count = spec.split(';').filter(group => group.split('|').some(has)).length;
    for (let i = 0; i < n; i++) {
      hits[i] = count > i;
      labels[i] = '不同要点 ' + (i + 1) + ' / ' + n;
    }
  }

  if (q.id === 'p24-q1a') {
    const x = t.replace(/\b(average cost|unit cost|cost per unit)\b/g, 'avgcost');
    hits[0] =
      /\b(avgcost (?:\w+ ){0,2}(?:rise|higher|go up|goes up)|(?:higher|rise in|rise in the) avgcost)\b/.test(x) &&
      !/\bavgcost (?:will |may |can |do |does )?(?:fall|lower|not|never)\b/.test(x) &&
      !/\b(?:fall|lower|not|never) (?:\w+ ){0,2}avgcost\b/.test(x);
    hits[1] = /\b(grow|larger|bigger|too big|too large|size|output rise|scale of production rises?)\b/.test(t);
  }
  if (q.id === 'p24-q2a') {
    hits[0] = /\b(number of|how many|count of)\b/.test(t) && /\b(subordinate|worker|employee|people)\b/.test(t);
    hits[1] = has('manager') && /\b(direct|report|under|control|responsible)\b/.test(t);
  }
  if (q.id === 'p24-q1d') {
    hits[0] =
      hits[0] ||
      /\bmeet (?:\w+ ){0,4}(demand|order)\b/.test(t) ||
      ['avoid stopping production', 'prevent shortages', 'avoid production delays'].some(has);
  }
  if (q.id === 'econ-q2') {
    hits[0] = /\b(outward|outwards|right|rightward)\b/.test(t) && !/\b(inward|left)\b/.test(t);
  }

  const numeric = numbers(q.id, a, t);
  if (numeric) {
    numeric.forEach((v, i) => {
      hits[i] = v;
    });
  }

  return hits.map((autoHit, idx) => ({ idx, label: labels[idx], autoHit, hit: autoHit }));
}

function copied(a, b) {
  const x = tokens(a);
  const y = tokens(b);
  if (!y.length) return false;
  if (x.join(' ') === y.join(' ')) return true;
  if (Math.min(x.length, y.length) < 12 || x.filter(w => /^[a-z]/.test(w)).length < 8) return false;
  const grams = v => v.slice(3).map((_, i) => v.slice(i, i + 4).join(' '));
  const ref = new Set(grams(y));
  const sample = new Set(grams(x));
  let n = 0;
  sample.forEach(g => {
    if (ref.has(g)) n++;
  });
  return n >= 0.8 * Math.min(ref.size, sample.size);
}

function evaluateAnswer(q, a) {
  const words = tokens(a);
  const wordCount = words.length;
  const rubricResults = evidence(q, a);
  const totalRubric = rubricResults.length;
  const required = lists[q.id] ? totalRubric : q.minMatches || totalRubric;
  const hitCount = rubricResults.filter(r => r.hit).length;

  const minWords =
    { Identify: 1, Calculate: 1, Define: 3, Outline: 5 }[q.commandWord] || (q.marks >= 6 ? 14 : 7);
  const tooShort = wordCount < minWords;

  const hint2Clean = (q.hint2En || '').split(/Starter:/i)[0];
  const isCopied = [q.questionEn, q.context, hint2Clean, q.modelAnswerEn].some(v => v && copied(a, v));
  const isSpam = wordCount >= 3 && new Set(words).size <= wordCount * 0.35;

  const reason = !wordCount
    ? '请输入英文答案'
    : isCopied
      ? '与题干、提示或范文高度重复，请用自己的英文独立组织作答'
      : isSpam
        ? '请避免反复堆叠相同词语'
        : tooShort
          ? `英文作答偏短（当前 ${wordCount} 词，建议至少 ${minWords} 词），请补充关键解释`
          : hitCount < required
            ? '仍有核心得分点未命中，请对照下方提示完善答案'
            : '';

  const nonSubstantive = !wordCount || isCopied || isSpam || tooShort;
  const passed = !reason;
  const estMarks = passed ? q.marks : Math.min(q.marks - 1, Math.round((q.marks * hitCount) / totalRubric));

  return {
    passed,
    reason,
    nonSubstantive,
    hitCount,
    totalRubric,
    required,
    estMarks,
    tooShort,
    minWords,
    wordCount,
    rubricResults
  };
}

const viewing = s => !s.mastered && s.hintLevel >= 3 && !s.mustRestate;

function act(q, s, event, a = '') {
  if (event === 'hint' && s.wrongAttempts && !s.mastered && s.hintLevel < 3) {
    s.hintLevel++;
  } else if (event === 'restate' && viewing(s)) {
    s.mustRestate = true;
    s.lastAnswer = '';
    s.lastEval = null;
    s.manualOverrides = {};
  } else if (event === 'reopen' && s.mustRestate && !s.mastered) {
    s.mustRestate = false;
    s.hintLevel = 3;
    s.lastEval = null;
  } else if (event === 'submit' && !viewing(s) && a.trim()) {
    s.attempts++;
    s.manualOverrides = {};
    s.lastAnswer = a;
    s.lastEval = evaluateAnswer(q, a);
    if (s.lastEval.passed) {
      s.mastered = true;
      s.mustRestate = false;
      justMasteredId = q.id;
    } else if (!s.lastEval.nonSubstantive) {
      s.wrongAttempts++;
      if (!s.mastered) {
        s.hintLevel = Math.min(3, s.hintLevel + 1);
      }
    }
  } else {
    return false;
  }
  return true;
}

function renderQuiz() {
  const list = getFilteredQuestions();
  const picker = document.getElementById('questionPicker');
  const stage = document.getElementById('quizStage');
  const counter = document.getElementById('questionCounter');

  const filterCounts = {
    all: QUESTION_BANK.length,
    past2024: QUESTION_BANK.filter(q => q.category === 'past2024').length,
    economics: QUESTION_BANK.filter(q => q.subject === 'economics').length,
    'business-extra': QUESTION_BANK.filter(q => q.subject === 'business' && q.category !== 'past2024').length,
    unmastered: QUESTION_BANK.filter(q => !getQState(q.id).mastered).length,
    mistakes: QUESTION_BANK.filter(q => getQState(q.id).wrongAttempts > 0).length
  };
  const filterLabels = {
    all: '全部题目',
    past2024: '2024 June 真题',
    economics: 'Economics 2027',
    'business-extra': 'Business 拓展',
    unmastered: '🔥 仅看未弄懂',
    mistakes: '⚠️ 错题强化'
  };
  document.querySelectorAll('#quizFilters .pill').forEach(p => {
    const fk = p.dataset.qfilter;
    p.classList.toggle('active', fk === quizFilter);
    if (filterLabels[fk]) p.textContent = `${filterLabels[fk]} (${filterCounts[fk]})`;
  });

  if (!list.length) {
    counter.textContent = '0 / 0';
    picker.innerHTML = `<p style="font-size:13px;color:var(--muted);padding:8px;">当前筛选下暂无题目 🎉</p>`;
    stage.innerHTML = `<div style="text-align:center;padding:40px 20px;">
      <h3>太棒了！当前分类下的题目已全部清空 ✅</h3>
      <button class="btn btn-primary" id="resetFilterBtn">查看全部题目</button>
    </div>`;
    document.getElementById('resetFilterBtn').onclick = () => {
      quizFilter = 'all';
      currentQuestionId = QUESTION_BANK[0].id;
      renderQuiz();
    };
    return;
  }

  let idx = list.findIndex(q => q.id === currentQuestionId);
  if (idx === -1) {
    idx = 0;
    currentQuestionId = list[0].id;
  }
  counter.textContent = `${idx + 1} / ${list.length}`;

  picker.innerHTML = list
    .map(q => {
      const qs = getQState(q.id);
      const statusIcon = qs.mastered ? '✅' : qs.wrongAttempts > 0 ? '🔁' : '○';
      return `
        <button class="q-pick-item ${q.id === currentQuestionId ? 'active' : ''} ${qs.mastered ? 'mastered' : qs.wrongAttempts > 0 ? 'has-mistake' : ''}" data-qid="${q.id}">
          <span>${q.paperTag}</span>
          <span>${statusIcon} [${q.marks}m]</span>
        </button>
      `;
    })
    .join('');

  picker.querySelectorAll('.q-pick-item').forEach(btn => {
    btn.addEventListener('click', () => {
      currentQuestionId = btn.dataset.qid;
      renderQuiz();
    });
  });

  const q = list[idx];
  const qs = getQState(q.id);
  const relatedNote = ALL_NOTES.find(n => n.id === q.relatedNoteId);

  // Determine banner state
  let bannerClass = 'fresh';
  let bannerText = '🆕 第 1 次尝试 · 考场无提示模式（先不看提示词，直接用英文作答）';
  if (qs.mastered) {
    bannerClass = 'mastered';
    bannerText = `✅ 已彻底弄懂（Mastered）！共尝试 ${qs.attempts} 次。你仍可随时重新作答巩固。`;
  } else if (viewing(qs)) {
    bannerClass = 'retry';
    bannerText = '📖 正在查看范文与中文精讲：请先彻底看懂，再点击下方按钮收起范文并独立重述通关。';
  } else if (qs.mustRestate) {
    bannerClass = 'restate';
    bannerText = '🔁 弄懂确认关：现在范文与提示已全部收起，请用你自己的英文独立重新作答以通关！';
  } else if (qs.hintLevel === 1) {
    bannerClass = 'retry';
    bannerText = '💡 第 1 次作答未拿满得分点 → 已为你解锁【中文思路提示】，请修改后重新英文作答！';
  } else if (qs.hintLevel >= 2) {
    bannerClass = 'retry';
    bannerText = '🔑 仍有缺失得分点 → 已解锁【英文关键词与句型提示】，请再次组织英文作答！';
  }

  stage.innerHTML = `
    <div class="stage-top">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <span class="badge ${q.subject === 'business' ? 'badge-bus' : 'badge-econ'}">${q.paperTag}</span>
        <span class="badge badge-exam">${q.commandWord} · ${q.marks} 分</span>
        ${qs.mastered ? '<span class="badge badge-done">已弄懂</span>' : ''}
      </div>
      ${
        relatedNote
          ? `<button class="btn btn-ghost" id="gotoNoteBtn" style="padding:5px 10px;font-size:12.5px;">📖 先去资料库温习：${relatedNote.section} →</button>`
          : ''
      }
    </div>

    <div class="attempt-banner ${bannerClass}">
      <span>${bannerText}</span>
    </div>

    ${q.context ? `<div class="context-card"><strong>📋 案例情境 / 数据：</strong>\n${q.context}</div>` : ''}

    <h3 class="question-en">${q.questionEn} [${q.marks}]</h3>
    <p class="question-cn">中文题意：${q.questionCn}</p>

    <textarea id="answerInput" class="answer-textarea" placeholder="Please write your answer in English here... (请用英文作答，⌘/Ctrl+Enter 快速提交)"></textarea>
    <div class="word-counter-row">
      <span id="liveWordCount">当前词数：0 词</span>
      <span>快捷键：⌘ / Ctrl + Enter 提交</span>
    </div>

    <div class="submit-row">
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary" id="submitAnswerBtn">
          ${qs.mustRestate ? '🔁 提交重述验证（通关）' : qs.attempts === 0 ? '🚀 提交第 1 次英文作答' : '🔄 提交重新作答'}
        </button>
        ${
          qs.wrongAttempts >= 1 && qs.hintLevel < 3 && !qs.mastered
            ? `<button class="btn btn-amber" id="unlockMoreHintBtn">
                ${qs.hintLevel === 1 ? '🔑 还是不会？解锁英文关键词提示' : '📖 还是卡壳？看满分示范 + 中文精讲'}
               </button>`
            : ''
        }
        <button class="btn btn-secondary" id="clearAnswerBtn">清空重写</button>
      </div>
      <span style="font-size:12.5px;color:var(--muted);">已尝试 ${qs.attempts} 次 · 提示等级 Lv.${qs.hintLevel}</span>
    </div>

    ${renderHintsHtml(q, qs)}
    ${renderFeedbackHtml(q, qs)}
  `;

  if (relatedNote) {
    document.getElementById('gotoNoteBtn').onclick = () => {
      selectedLibId = relatedNote.id;
      libraryFilter = 'all';
      switchTab('library');
    };
  }

  document.getElementById('clearAnswerBtn').onclick = () => {
    document.getElementById('answerInput').value = '';
    document.getElementById('answerInput').focus();
  };

  const input = document.getElementById('answerInput');
  input.value = qs.lastAnswer || '';
  input.disabled = viewing(qs);

  const wcEl = document.getElementById('liveWordCount');
  const minW = { Identify: 1, Calculate: 1, Define: 3, Outline: 5 }[q.commandWord] || (q.marks >= 6 ? 14 : 7);
  const updateWc = () => {
    if (wcEl) wcEl.textContent = `当前词数：${tokens(input.value).length} 词（建议 ≥ ${minW} 词）`;
  };
  updateWc();
  input.addEventListener('input', updateWc);
  input.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !viewing(qs)) {
      e.preventDefault();
      if (input.value.trim()) dispatch('submit');
    }
  });

  const submit = document.getElementById('submitAnswerBtn');
  submit.disabled = viewing(qs);

  function dispatch(type) {
    if (!act(q, qs, type, input.value)) return;
    saveState();
    renderQuiz();
    if (type === 'restate') {
      document.getElementById('answerInput')?.focus();
    }
  }

  submit.onclick = () => (input.value.trim() ? dispatch('submit') : alert('请先输入你的英文答案再提交！'));

  const unlockBtn = document.getElementById('unlockMoreHintBtn');
  if (unlockBtn) {
    unlockBtn.onclick = () => dispatch('hint');
  }

  const startRestateBtn = document.getElementById('startRestateBtn');
  if (startRestateBtn) {
    startRestateBtn.onclick = () => dispatch('restate');
  }

  const reopenModelBtn = document.getElementById('reopenModelBtn');
  if (reopenModelBtn) {
    reopenModelBtn.onclick = () => dispatch('reopen');
  }

  const nextAfterMasterBtn = document.getElementById('nextAfterMasterBtn');
  if (nextAfterMasterBtn) {
    nextAfterMasterBtn.onclick = () => stepQuestion(1);
  }
}

function renderHintsHtml(q, qs) {
  // First attempt or active restate verification: strictly NO hints!
  if ((qs.hintLevel === 0 && !qs.mastered) || qs.mustRestate) return '';

  // During restate verification, hide Level 3 model answer so user writes from understanding!
  let html = '';

  if (qs.hintLevel >= 1 && !qs.mastered) {
    html += `
      <div class="hint-card hint-l1">
        <strong>💡 Level 1 中文思路提示：</strong>\n${q.hint1Cn}
      </div>
    `;
  }
  if (qs.hintLevel >= 2 && !qs.mastered) {
    html += `
      <div class="hint-card hint-l2">
        <strong>🔑 Level 2 英文关键词与句型骨架：</strong>\n${q.hint2En}
      </div>
    `;
  }
  if ((qs.hintLevel >= 3 && !qs.mustRestate) || qs.mastered) {
    html += `
      <div class="hint-card hint-l3">
        <strong>📖 满分英文作答示范（Model Answer）：</strong>
        <div class="model-en" style="margin:8px 0;">${q.modelAnswerEn}</div>
        <strong>🧠 中文逐点精讲：</strong>${q.explanationCn}
        ${
          !qs.mastered
            ? `<div style="margin-top:12px;">
                 <button class="btn btn-emerald" id="startRestateBtn">✅ 我看懂了！隐藏范文，用自己的英文重新作答通关 →</button>
               </div>`
            : ''
        }
      </div>
    `;
  }
  return html;
}

function renderFeedbackHtml(q, qs) {
  if (!qs.lastEval || viewing(qs)) return '';
  const ev = qs.lastEval;
  if (qs.mustRestate && !ev.passed) {
    return `
      <div class="feedback-panel">
        <strong>🔁 本次独立重述尚未通关：${ev.reason || '请补充完整要点'}（命中 ${ev.hitCount}/${ev.totalRubric}）</strong>
        <p style="font-size:13px;color:var(--muted);margin:6px 0 10px;">为确保真正弄懂，重述阶段不直接展示答案。如果忘了细节，可以先再看一次范文再回来重述：</p>
        <button class="btn btn-secondary" id="reopenModelBtn">📖 再看一次范文与中文精讲</button>
      </div>
    `;
  }
  return `
    <div class="feedback-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <strong>
          ${
            ev.passed
              ? `🎉 恭喜通关！本题已标记为「已弄懂」 · 预估得分 ${ev.estMarks} / ${q.marks} 分`
              : `🧐 本次未通过 · ${ev.reason || '请复核答案'} · 预估 ${ev.estMarks} / ${q.marks} 分（命中 ${ev.hitCount}/${ev.totalRubric}）`
          }
        </strong>
        ${ev.passed ? `<button class="btn btn-emerald" id="nextAfterMasterBtn">继续下一题 →</button>` : ''}
      </div>
      <ul class="rubric-list">
        ${ev.rubricResults
          .map(
            r => `
          <li class="rubric-item ${r.hit ? 'hit' : 'miss'}">
            <span>${r.hit ? '✅' : '❌'} ${r.label}</span>
          </li>
        `
          )
          .join('')}
      </ul>
      ${
        !ev.passed
          ? `<p style="font-size:13px;color:var(--muted);margin:6px 0 0;">📌 请根据上方红色 ❌ 缺失项和刚解锁的提示词，在输入框中完善你的英文作答并重新提交，直到全部掌握！</p>`
          : ''
      }
    </div>
  `;
}

// ---------------------------------------------------------------------------
// TAB 3: MOCK EXAM HALL (6 套完整 80 分模拟卷 + 90 分钟倒计时)
// ---------------------------------------------------------------------------
function formatTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderPaper2024() {
  const hall = document.getElementById('mockExamHall');
  if (!hall) return;
  const papers = MOCK_PAPERS.length ? MOCK_PAPERS : [];
  const activePaper = papers.find(p => p.id === selectedMockId) || papers[0];
  if (!activePaper) return;

  const timerCls = timerSeconds <= 300 ? 'danger' : timerSeconds <= 900 ? 'warn' : '';

  hall.innerHTML = `
    <div class="paper-banner">
      <div>
        <h2>📝 IGCSE 全考纲模拟考场（6 套 × 80 分 = 100% 考纲覆盖）</h2>
        <p>包含 2024 June 0450/11 原卷 + 3 套商科仿真卷（覆盖 Business 全部 29 章）+ 2 套 2027 新考纲经济模拟卷（覆盖 Economics 全部 36 章）。</p>
      </div>
    </div>

    <div class="mock-grid">
      ${papers
        .map(p => {
          const qs = QUESTION_BANK.filter(q => q.category === p.id);
          const done = qs.filter(q => getQState(q.id).mastered).length;
          return `
            <button class="mock-card ${p.type === 'official' ? 'mock-card--official' : 'mock-card--sim'} ${p.id === activePaper.id ? 'active' : ''}" data-mock="${p.id}">
              <span class="mock-card__no">${p.code}</span>
              <span class="mock-card__title">${p.title}</span>
              <div class="mock-card__meta">
                <span>${qs.length} 题 · 80 分</span>
                <span>已弄懂 ${done}/${qs.length}</span>
              </div>
              <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${qs.length ? Math.round((done / qs.length) * 100) : 0}%"></div></div>
            </button>
          `;
        })
        .join('')}
    </div>

    <div class="exam-timer-bar">
      <div>
        <strong>${activePaper.title}</strong>
        <div style="font-size:12.5px;color:var(--muted);margin-top:2px;">🎯 ${activePaper.coverageText}</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <span class="timer-readout ${timerCls}" id="mockTimerDisplay">${formatTimer(timerSeconds)}</span>
        <button class="btn btn-primary" id="toggleTimerBtn" style="padding:7px 14px;font-size:13px;">${timerInterval ? '⏸ 暂停计时' : '▶ 开始 90 分钟计时'}</button>
        <button class="btn btn-secondary" id="resetTimerBtn" style="padding:7px 12px;font-size:13px;">↺ 重置</button>
      </div>
    </div>

    <div class="paper-groups" id="mockPaperGroups">
      ${activePaper.groups
        .map(g => {
          const qs = QUESTION_BANK.filter(q => q.category === activePaper.id && q.id.startsWith(g.prefix));
          const done = qs.filter(q => getQState(q.id).mastered).length;
          return `
            <div class="paper-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <h3>${g.title}</h3>
                <span class="badge ${done === qs.length && qs.length ? 'badge-done' : 'badge-exam'}">${done}/${qs.length} 已弄懂</span>
              </div>
              <p style="font-size:13px;color:var(--muted);margin:0 0 10px;">${g.desc}</p>
              ${qs
                .map(q => {
                  const st = getQState(q.id);
                  const subLabel = q.paperTag.includes('·') ? q.paperTag.split('·').pop().trim() : q.id;
                  return `
                    <div class="paper-q-row">
                      <div>
                        <strong>${subLabel}</strong>
                        <span class="badge ${q.subject === 'business' ? 'badge-bus' : 'badge-econ'}" style="margin-left:4px;">${q.commandWord} [${q.marks}]</span>
                        <div style="color:var(--muted);font-size:12.5px;margin-top:2px;">${q.questionEn}</div>
                      </div>
                      <button class="btn ${st.mastered ? 'btn-emerald' : 'btn-primary'} jump-q-btn" data-cat="${activePaper.id}" data-qid="${q.id}" style="padding:6px 12px;font-size:12.5px;white-space:nowrap;">
                        ${st.mastered ? '✅ 复盘' : '去作答 →'}
                      </button>
                    </div>
                  `;
                })
                .join('')}
            </div>
          `;
        })
        .join('')}
    </div>
  `;

  hall.querySelectorAll('.mock-card').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedMockId = btn.dataset.mock;
      renderPaper2024();
    });
  });

  document.getElementById('toggleTimerBtn').onclick = () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    } else {
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) timerSeconds--;
        const el = document.getElementById('mockTimerDisplay');
        if (el) {
          el.textContent = formatTimer(timerSeconds);
          el.className = 'timer-readout ' + (timerSeconds <= 300 ? 'danger' : timerSeconds <= 900 ? 'warn' : '');
        }
        if (timerSeconds === 0) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
      }, 1000);
    }
    renderPaper2024();
  };

  document.getElementById('resetTimerBtn').onclick = () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerSeconds = 90 * 60;
    renderPaper2024();
  };

  hall.querySelectorAll('.jump-q-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      quizFilter = btn.dataset.cat;
      currentQuestionId = btn.dataset.qid;
      switchTab('quiz');
    });
  });
}

// ---------------------------------------------------------------------------
// TAB 4: PROGRESS & MISTAKE BOOK
// ---------------------------------------------------------------------------
function renderProgress() {
  const dash = document.getElementById('progressDashboard');
  const totalQ = QUESTION_BANK.length;
  const masteredQ = QUESTION_BANK.filter(q => getQState(q.id).mastered).length;
  const past24Total = QUESTION_BANK.filter(q => q.category === 'past2024').length;
  const past24Done = QUESTION_BANK.filter(q => q.category === 'past2024' && getQState(q.id).mastered).length;
  const econTotal = QUESTION_BANK.filter(q => q.subject === 'economics').length;
  const econDone = QUESTION_BANK.filter(q => q.subject === 'economics' && getQState(q.id).mastered).length;
  const totalDocs = ALL_NOTES.length + 1;
  const readDocs = state.readDocs.length;

  const mistakes = QUESTION_BANK.filter(q => getQState(q.id).wrongAttempts > 0);

  dash.innerHTML = `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="label">📚 温习资料库阅读进度</div>
        <div class="value">${readDocs} / ${totalDocs}</div>
        <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${Math.round((readDocs / totalDocs) * 100)}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="label">✅ 总题库“已弄懂”掌握率</div>
        <div class="value">${masteredQ} / ${totalQ}</div>
        <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${Math.round((masteredQ / totalQ) * 100)}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="label">📝 2024 June Paper 11 真题</div>
        <div class="value">${past24Done} / ${past24Total}</div>
        <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${Math.round((past24Done / past24Total) * 100)}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="label">📈 Economics (2027新考纲)</div>
        <div class="value">${econDone} / ${econTotal}</div>
        <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${Math.round((econDone / econTotal) * 100)}%"></div></div>
      </div>
    </div>

    <div class="mistake-card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <h3 style="margin:0;">⚠️ 错题强化本（曾经答错过的题目：${mistakes.length} 题）</h3>
        <button class="btn btn-ghost" id="resetAllBtn" style="font-size:12.5px;">🗑️ 重置全部学习记录</button>
      </div>
      ${
        mistakes.length
          ? mistakes
              .map(q => {
                const st = getQState(q.id);
                return `
                  <div class="paper-q-row">
                    <div>
                      <strong>${q.paperTag}</strong>
                      <span class="badge ${st.mastered ? 'badge-done' : 'badge-warn'}" style="margin-left:6px;">
                        ${st.mastered ? '已攻克' : '待攻克'} · 错 ${st.wrongAttempts} 次
                      </span>
                      <div style="font-size:13px;color:var(--muted);margin-top:2px;">${q.questionEn}</div>
                    </div>
                    <button class="btn btn-primary retry-mistake-btn" data-qid="${q.id}" style="padding:6px 12px;font-size:12.5px;">再练一遍 →</button>
                  </div>
                `;
              })
              .join('')
          : `<p style="color:var(--muted);font-size:14px;">目前还没有错题记录！快去「✍️ 互动问答」挑战 2024 真题或经济学考题吧。</p>`
      }
    </div>
  `;

  dash.querySelectorAll('.retry-mistake-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      quizFilter = 'mistakes';
      currentQuestionId = btn.dataset.qid;
      switchTab('quiz');
    });
  });

  document.getElementById('resetAllBtn').onclick = () => {
    if (confirm('确定要清空所有阅读记录、答题次数和已掌握进度吗？')) {
      localStorage.removeItem(STORAGE_KEY);
      state = loadState();
      saveState();
      renderProgress();
    }
  };
}

// Init
renderHeaderStats();
renderLibrary();
})();
