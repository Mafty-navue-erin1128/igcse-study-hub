// 互动题库：2024 June 0450/11 全套 20 题 + Business 核心拓展 + Economics (2027新考纲) 核心题
// 每道题设计渐进式提示（第 1 次作答完全隐藏提示；答错后依次解锁 Hint 1 中文思路 -> Hint 2 英文关键词骨架 -> 完整示范与中文精讲）

window.IGCSE_DATA = window.IGCSE_DATA || {};
window.IGCSE_DATA.QUESTION_BANK = [
  // =========================================================================
  // 2024 JUNE 0450/11 PAPER 1 - QUESTION 1 (FBM Boat Building)
  // =========================================================================
  {
    id: 'p24-q1a',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s4',
    paperTag: '2024 June 0450/11 · Q1(a)',
    commandWord: 'Define',
    marks: 2,
    context: 'FBM is a boat building business. It has 100 skilled employees. The Operations Director is concerned that FBM holds a high level of inventory. She is also concerned that the business is starting to experience diseconomies of scale.',
    questionEn: "Define 'diseconomies of scale'.",
    questionCn: '定义“规模不经济（diseconomies of scale）”。（纯英文作答，2分）',
    rubric: [
      { label: '指出“平均成本上升”（average/unit costs rise）', keywords: ['average cost', 'unit cost', 'costs increase', 'costs rise', 'higher average'] },
      { label: '指出“随着企业规模扩大”（as a business grows / becomes too large）', keywords: ['grows', 'larger', 'expands', 'size', 'too big', 'output increases'] }
    ],
    hint1Cn: '想想它和“规模经济（economies of scale）”正好相反：当一家公司扩张得**太大**时，它的**平均单位成本**会发生什么变化？',
    hint2En: 'Keywords: factors · average costs / unit costs · increase / rise · as a business grows too large.\nStarter: "Diseconomies of scale are the factors that lead to an increase in..."',
    modelAnswerEn: 'Diseconomies of scale are the factors that lead to an increase in average costs as a business grows beyond a certain size.',
    explanationCn: '2 分拆解：① 导致平均成本（average/unit costs）上升（1分）；② 发生在企业规模扩张过大时（as a business grows too large）（1分）。常见原因包括沟通不畅、员工士气低落、协调变慢。'
  },
  {
    id: 'p24-q1b',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s4',
    paperTag: '2024 June 0450/11 · Q1(b)',
    commandWord: 'Identify',
    marks: 2,
    context: 'Table 1.1 Extract from FBM\'s cost and output data: Variable costs per unit = $5000; Fixed costs per year = $600 000; Number of boats made each year = 300.',
    questionEn: 'Identify two ways a business can use cost data to help make decisions.',
    questionCn: '列出企业利用成本数据（cost data）辅助决策的两种方式。（2分）',
    rubric: [
      { label: '决策用途 1（如定价/算盈亏平衡/判断是否停产/选址/控制成本）', keywords: ['price', 'pricing', 'break-even', 'break even', 'profit', 'stop', 'continue', 'location', 'budget', 'reduce cost', 'compare'] },
      { label: '给出至少两个不同角度的用途', keywords: ['1', '2', 'first', 'second', 'and', 'also', 'price', 'break-even', 'profit', 'location', 'budget', 'output', 'suppliers'] }
    ],
    minMatches: 2,
    hint1Cn: '拿到固定成本、可变成本和产量数据后，老板最常用来决定什么？（例如：产品该卖多少钱？卖多少才能回本？要不要换工厂地址或停产某产品？）',
    hint2En: 'Keywords: setting prices · calculating break-even output · deciding whether to stop production · deciding on location · calculating profit.\nStarter: "Way 1: To help set the selling price. Way 2: To calculate..."',
    modelAnswerEn: 'Way 1: To help set an appropriate selling price (e.g. cost-plus pricing) to ensure costs are covered.\nWay 2: To calculate break-even output (or decide whether to continue/stop producing a product or compare locations).',
    explanationCn: 'Identify 题只需简洁准确写出 2 个点即可拿满 2 分：定价（set prices）、算盈亏平衡点（break-even）、算利润/预算、决定是否停产、对比不同选址成本，任选其二都满分。'
  },
  {
    id: 'p24-q1c',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s4',
    paperTag: '2024 June 0450/11 · Q1(c)',
    commandWord: 'Identify',
    marks: 4,
    context: 'FBM is a boat building business with annual fixed costs of $600 000.',
    questionEn: 'Identify four fixed costs a business might have.',
    questionCn: '列出企业可能有的四种固定成本（fixed costs）。（4分）',
    rubric: [
      { label: '固定成本项（房租 rent）', keywords: ['rent', 'mortgage', 'lease'] },
      { label: '固定成本项（管理/固定薪水 salaries）', keywords: ['salar', 'management'] },
      { label: '固定成本项（保险/银行利息/折旧/广告/固定水电费）', keywords: ['insurance', 'interest', 'loan', 'advertising', 'heating', 'lighting', 'rates', 'security', 'depreciation'] },
      { label: '共写出 4 个不随产量变化的成本项', keywords: ['rent', 'salar', 'insurance', 'interest', 'advertising', 'heating', 'lighting', 'lease', 'rates', 'security'] }
    ],
    minMatches: 4,
    hint1Cn: '固定成本 = 就算本月 1 艘船都没造，也必须照常支付的钱！想想厂房、全职经理、保险、银行贷款等。注意：不要写 raw materials（原材料是可变成本）或 wages（容易被当成计件可变工资，写 salaries 更稳）！',
    hint2En: 'Keywords: rent · salaries (management salaries) · insurance · loan interest · advertising / heating & lighting / business rates.',
    modelAnswerEn: 'Fixed cost 1: Rent (of factory/premises)\nFixed cost 2: Management salaries\nFixed cost 3: Insurance\nFixed cost 4: Bank loan interest (or advertising / business rates).',
    explanationCn: '4 分题每对 1 个拿 1 分。高分避坑：写 salaries 而非 wages；绝对不要写原材料（raw materials）或包装（packaging），它们是 Variable costs！'
  },
  {
    id: 'p24-q1d',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s4',
    paperTag: '2024 June 0450/11 · Q1(d)',
    commandWord: 'Explain',
    marks: 6,
    context: 'FBM is a boat building business. It has 100 skilled employees and makes 300 boats each year. Variable costs per unit are $5000. The Operations Director is concerned that FBM holds a high level of inventory.',
    questionEn: 'Explain one advantage and one disadvantage to FBM of holding a high level of inventory.',
    questionCn: '结合 FBM 造船厂的案例，解释持有高库存（high level of inventory）的一个优点和一个缺点。（6分 = 2K + 2App + 2An）',
    rubric: [
      { label: '优点 [K]：避免缺料停产 / 快速满足客户订单 / 享受批量采购折扣', keywords: ['meet demand', 'not run out', 'continuous', 'no delay', 'bulk', 'discount', 'orders'] },
      { label: '缺点 [K]：仓储成本高 / 占用现金流（机会成本）/ 损坏过时风险', keywords: ['storage cost', 'warehouse', 'cash flow', 'tied up', 'damage', 'obsolete', 'insurance', 'security'] },
      { label: '案例结合 [App]：提到 FBM / 造船 boats / 100 skilled employees / $5000', keywords: ['fbm', 'boat', '300', '100', 'skilled', '5000'] },
      { label: '因果推导 [An]：用因果词推导出对成本、效率或利润的影响', keywords: ['because', 'so ', 'therefore', 'leads to', 'which means', 'resulting in', 'reducing', 'increasing'] }
    ],
    hint1Cn: '6 分题必须“优点 + 缺点”各写完整一套【知识点 + 结合 FBM 造船 + 结果推导】！\n优点角度：随时有造船材料，不会让 100 名熟练工人停工，能按时交船；或者大宗买材料拿折扣。\n缺点角度：船用部件体积大，仓储和保险费极高，或者大量现金被锁在库存里导致现金流紧张。',
    hint2En: 'Keywords: meet unexpected orders · avoid production delays · bulk-buying discounts · high storage/warehouse costs · cash tied up (opportunity cost) · damage/obsolescence.\nApplication words: FBM, boats, 300 boats, 100 skilled employees.',
    modelAnswerEn:
      'Advantage: FBM can meet unexpected increases in demand and avoid stopping production [K]. Because FBM builds 300 boats a year using 100 skilled employees [App], having plenty of materials means workers are never idle waiting for parts, ensuring boats are delivered on time and keeping customers satisfied [An].\n\nDisadvantage: Holding high inventory increases storage and security costs (and ties up cash) [K]. Since boat-building materials and parts are large and expensive ($5000 variable cost per boat) [App], FBM must pay for large warehouse space and insurance, which increases fixed costs and reduces cash flow available for other uses [An].',
    explanationCn: '完美 6 分结构：优点（不缺料不断产 → 100名技工不闲置 → 按时交船保口碑）；缺点（仓储与资金占用 → 造船物料大且单船可变成本高达 $5000 → 推高固定成本并挤压现金流）。'
  },
  {
    id: 'p24-q1e',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s1',
    paperTag: '2024 June 0450/11 · Q1(e)',
    commandWord: 'Justify',
    marks: 6,
    context: 'General business evaluation question in Q1 (does not require FBM context, though examples help).',
    questionEn: 'Do you think customers have a more important role in the success of a business than its employees? Justify your answer.',
    questionCn: '你认为在企业成功中，顾客（customers）的作用比员工（employees）更重要吗？请论证你的观点。（6分 = 双面分析 + 明确结论）',
    rubric: [
      { label: '分析顾客的重要性（带来收入、利润、口碑、决定生存）', keywords: ['revenue', 'sales', 'buy', 'profit', 'loyal', 'survive', 'demand'] },
      { label: '分析员工的重要性（生产高质量产品、提供服务、创新效率）', keywords: ['employee', 'worker', 'produce', 'quality', 'service', 'motivat', 'skill', 'productiv'] },
      { label: '双面转折结构（On the other hand / However）', keywords: ['however', 'on the other hand', 'although', 'whereas', 'but'] },
      { label: '明确结论与判断理由（Overall / Therefore / I think... because）', keywords: ['overall', 'therefore', 'conclusion', 'more important', 'equally', 'because'] }
    ],
    hint1Cn: '6 分 Justify 一定要两边都写，最后明确站队！\n1）为什么顾客关键？没有顾客买单就没有销售收入（revenue），企业连生存都难。\n2）为什么员工同样/更关键？没有熟练且有动力的员工，就做不出高质量产品或好服务，顾客根本不会来买。\n3）最后明确表态（选 Customers 或 Employees 都可以，只要理由有说服力！）。',
    hint2En: 'Keywords: generate revenue/sales · repeat purchases · skilled/motivated employees · high quality · customer service · interdependent.\nStarter: "Customers are vital because... However, employees are also crucial because... Overall, I think [customers/employees] are more important because..."',
    modelAnswerEn:
      'Customers are essential to business success because they buy the goods and services, generating sales revenue and profit [K]. Without loyal customers, the business cannot cover its costs and will fail to survive, regardless of how good its staff are [An].\n\nHowever, employees are responsible for producing high-quality goods and delivering good customer service [K]. Well-motivated and skilled employees increase productivity and build a strong brand reputation, which is what attracts and retains customers in the first place [An].\n\nOverall, I think customers have a slightly more important role because without customer demand there is no reason for the business to exist or funds to pay employees—even though skilled employees are needed to keep those customers satisfied [Eval].',
    explanationCn: '这类开放式 Justify 题没有“唯一站队答案”，选 Customers 更重要或 Employees 更重要都能拿满分！核心评分标准是：两边都有因果链分析（An）+ 结尾有清晰比较和决定性理由（Eval）。'
  },

  // =========================================================================
  // 2024 JUNE 0450/11 PAPER 1 - QUESTION 2 (ADN Food Retailer)
  // =========================================================================
  {
    id: 'p24-q2a',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s2',
    paperTag: '2024 June 0450/11 · Q2(a)',
    commandWord: 'Define',
    marks: 2,
    context: 'ADN is a food retailer with 5 shops and 300 full-time employees. ADN has a tall hierarchical structure and a narrow span of control.',
    questionEn: "Define 'span of control'.",
    questionCn: '定义“管理幅度（span of control）”。（2分）',
    rubric: [
      { label: '指出“下属的数量”（number of subordinates/employees）', keywords: ['number of', 'subordinate', 'employee', 'worker'] },
      { label: '指出“直接受某位经理管理”（working directly under a manager）', keywords: ['directly', 'under', 'manager', 'report', 'responsible'] }
    ],
    hint1Cn: '记住最核心的两个词：有多少个**下属（subordinates）**是**直接向一位经理汇报（directly under a manager）**的。',
    hint2En: 'Keywords: number of subordinates · working directly under · a manager.\nStarter: "Span of control is the number of..."',
    modelAnswerEn: 'Span of control is the number of subordinates working directly under a manager.',
    explanationCn: '课本原句定义！背下这一句稳拿 2 分：the number of subordinates（1分）+ working directly under a manager（1分）。'
  },
  {
    id: 'p24-q2b',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s2',
    paperTag: '2024 June 0450/11 · Q2(b)',
    commandWord: 'Define',
    marks: 2,
    context: 'Managers at ADN all use an autocratic leadership style.',
    questionEn: "Define 'autocratic leadership style'.",
    questionCn: '定义“专制型领导风格（autocratic leadership style）”。（2分）',
    rubric: [
      { label: '经理独自做所有决定（manager makes all decisions）', keywords: ['manager', 'leader', 'all decisions', 'own', 'alone', 'tells'] },
      { label: '不征求下属意见 / 单向沟通（without consulting / one-way communication）', keywords: ['without', 'no input', 'one-way', 'not consult', 'expects', 'obey', 'follow'] }
    ],
    hint1Cn: '专制型领导的两个标志：① 谁做决定？② 下属有没有发言权、沟通是单向还是双向？',
    hint2En: 'Keywords: manager expects to be in charge · makes all decisions · without consulting employees · one-way communication.',
    modelAnswerEn: 'An autocratic leadership style is where the manager expects to be in charge of the business, makes all decisions alone without consulting employees, and uses one-way communication.',
    explanationCn: '2 分拿满要点：经理独断决策（makes all decisions）+ 不听取员工意见/单向指令（without employee input / one-way communication）。'
  },
  {
    id: 'p24-q2c',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s2',
    paperTag: '2024 June 0450/11 · Q2(c)',
    commandWord: 'Outline',
    marks: 4,
    context: 'ADN is a food retailer. It has 5 shops and 300 full-time employees.',
    questionEn: 'Outline two benefits to ADN of having full-time employees.',
    questionCn: '结合 ADN 食品零售店的案例，简述雇佣全职员工（full-time employees）的两个好处。（4分 = 2K + 2App）',
    rubric: [
      { label: '好处 1 [K]（如沟通更容易、更忠诚/离职率低、培训投入更值、更熟悉业务）', keywords: ['communicat', 'loyal', 'commit', 'train', 'turnover', 'consisten', 'skill', 'familiar', 'recruit'] },
      { label: '好处 2 [K]（第二个不同好处）', keywords: ['benefit 2', 'second', 'also', 'furthermore', 'another', 'loyal', 'train', 'communicat', 'consisten'] },
      { label: '结合案例 [App]（提到 ADN / food retailer / 5 shops / 300 employees）', keywords: ['adn', 'food', 'shop', '5 ', '300', 'retail'] }
    ],
    hint1Cn: 'Outline 4 分题 = 2 个好处，每个好处都要“1分知识点 + 1分结合 ADN（食品店、5家门店、300名员工）”！想想相比兼职，全职员工在沟通、培训性价比、忠诚度或顾客服务连贯性上有什么优势？',
    hint2En: 'Keywords: easier to communicate · more committed/loyal (lower turnover) · more worthwhile to train · consistent customer service.\nApplication: ADN, 5 food shops, 300 employees.',
    modelAnswerEn:
      'Benefit 1: Full-time employees are easier to communicate with and update [K], helping ADN share instructions consistently across its 5 food shops [App].\n\nBenefit 2: It is more cost-effective to train full-time employees as they are more committed and less likely to leave [K], ensuring ADN gets a better return from the off-the-job training it provides to its 300 workers [App].',
    explanationCn: '切记 Outline 题不结合案例最多拿 2 分！把 ADN、5 家食品店、300 名员工或脱产培训自然融进去，直接锁定 4 分满分。'
  },
  {
    id: 'p24-q2d',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s2',
    paperTag: '2024 June 0450/11 · Q2(d)',
    commandWord: 'Explain',
    marks: 6,
    context: 'ADN is a food retailer with 5 shops and 300 full-time employees. All ADN\'s employees receive off-the-job training.',
    questionEn: 'Explain one benefit and one limitation to ADN of using off-the-job training.',
    questionCn: '结合 ADN 的案例，解释使用脱产培训（off-the-job training）的一个好处和一个局限性。（6分）',
    rubric: [
      { label: '好处 [K]（专家授课学到专业新技能 / 不影响门店正常营业 / 提升员工动力）', keywords: ['specialist', 'expert', 'new skill', 'up-to-date', 'motivat', 'no disruption', 'mistakes', 'qualification'] },
      { label: '局限 [K]（费用昂贵 / 培训期间无产出 / 学成后可能跳槽）', keywords: ['expensive', 'high cost', 'no output', 'away from', 'leave', 'competitor', 'cover'] },
      { label: '案例结合 [App]（ADN / food retailer / 5 shops / 300 employees）', keywords: ['adn', 'food', 'shop', '300', '5 ', 'retail'] },
      { label: '因果分析 [An]（推导出对成本、效率、服务质量或利润的影响）', keywords: ['because', 'so ', 'therefore', 'leads to', 'which means', 'cost', 'sales', 'profit', 'service'] }
    ],
    hint1Cn: '脱产培训 = 员工离开门店，去外面由专业机构培训。\n好处想想：由专家教最新的食品安全/零售技能，不会在店里拿真顾客练手；\n局限想想：ADN 有 **300 名**全职员工，全送去外面培训费用有多贵？而且去培训时谁在 5 家店里接待顾客？',
    hint2En: 'Keywords: specialist trainers · broad/up-to-date skills · fewer mistakes with customers · very expensive (300 staff) · lost output / staff shortage in 5 shops · risk of leaving for rival retailers.',
    modelAnswerEn:
      'Benefit: Employees are taught by specialist trainers away from the workplace, gaining a broad range of up-to-date skills [K]. For ADN\'s food retail staff, this improves food hygiene and customer service without making mistakes in front of shoppers [App], leading to higher customer satisfaction and repeat sales [An].\n\nLimitation: Off-the-job training is very expensive and employees do not work while being trained [K]. Since ADN provides this to all 300 full-time employees across 5 shops [App], training fees are huge and ADN may have to pay extra staff to cover shifts, increasing total costs and reducing profit [An].',
    explanationCn: '这道题把 300 名员工和食品零售场景用活了：优点落脚到服务质量与复购，缺点落脚到 300 人的巨额培训费与门店缺人手推高成本。'
  },
  {
    id: 'p24-q2e',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s1',
    paperTag: '2024 June 0450/11 · Q2(e)',
    commandWord: 'Justify',
    marks: 6,
    context: 'ADN\'s directors are planning to expand the business and cannot decide whether it is better for a business to use internal growth or external growth.',
    questionEn: 'Do you think it is better for a business to use internal growth or external growth when planning to expand? Justify your answer.',
    questionCn: '你认为企业在计划扩张时，采用内部增长（internal growth）还是外部增长（external growth）更好？请论证。（6分）',
    rubric: [
      { label: '分析内部增长（低风险、保留控制权、用留存利润，但速度慢）', keywords: ['internal', 'organic', 'slow', 'less risk', 'control', 'retained profit', 'culture'] },
      { label: '分析外部增长（速度快、立刻获份额/规模经济，但成本高、文化冲突/管理难）', keywords: ['external', 'merger', 'takeover', 'quick', 'fast', 'market share', 'economies of scale', 'clash', 'expensive', 'diseconomies'] },
      { label: '对比转折词', keywords: ['however', 'on the other hand', 'whereas', 'although'] },
      { label: '明确判断结论（Overall / Therefore... better because）', keywords: ['overall', 'therefore', 'recommend', 'better', 'depends', 'because'] }
    ],
    hint1Cn: '对比两种扩张方式：\n• Internal (organic) growth（如自己开新店）：稳健、不丢控制权、无企业文化冲突，但**慢**。\n• External growth（兼并/收购其他公司）：**极快**扩大市场份额、立刻消灭竞争对手并获得规模经济，但买公司**极贵**、易发生文化冲突和规模不经济。\n最后结合风险/资金给出明确推荐！',
    hint2En: 'Keywords: internal (organic) growth · lower risk · keep control · slower · external growth (merger/takeover) · rapid expansion · instant market share · culture clash · high cost.',
    modelAnswerEn:
      'Internal growth (such as opening new outlets using retained profit) is lower risk and easier to manage [K]. Existing owners keep full control and avoid culture clashes, reducing the chance of communication breakdowns [An]. However, it is much slower, allowing competitors to capture market share first [An].\n\nExternal growth (through a merger or takeover) allows a business to expand rapidly and immediately gain market share and economies of scale [K], reducing average costs quickly [An]. However, it requires huge finance and can lead to culture clashes and diseconomies of scale [An].\n\nOverall, internal growth is better for most businesses with limited finance because it avoids heavy debt and integration problems, making expansion more sustainable in the long run [Eval].',
    explanationCn: '双面对比 + 明确结论：选 Internal（稳健低债）或选 External（快速抢份额）均可拿满 6 分，只要给出具体权衡理由。'
  },

  // =========================================================================
  // 2024 JUNE 0450/11 PAPER 1 - QUESTION 3 (IDT Clothes Manufacturer MNC)
  // =========================================================================
  {
    id: 'p24-q3a',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s3',
    paperTag: '2024 June 0450/11 · Q3(a)',
    commandWord: 'Define',
    marks: 2,
    context: 'IDT manufactures clothes for the mass market.',
    questionEn: "Define 'mass market'.",
    questionCn: '定义“大众市场（mass market）”。（2分）',
    rubric: [
      { label: '大量销售给整个市场（large number of sales / whole market）', keywords: ['large', 'whole market', 'many consumers', 'wide', 'high volume'] },
      { label: '标准化/无细分差异的产品（standardised / same product）', keywords: ['standard', 'same product', 'similar', 'not segmented', 'everyone'] }
    ],
    hint1Cn: '和“利基市场（niche market）”相反：面向**整个市场大量消费者**，销售**相同的/标准化**产品。',
    hint2En: 'Keywords: large number of sales · whole market · standardised / same product.',
    modelAnswerEn: 'A mass market is where there is a very large number of sales of a standardised product aimed at the whole market.',
    explanationCn: '2 分要点：庞大的销量/面向整个市场（1分）+ 标准化/同一种产品（1分）。'
  },
  {
    id: 'p24-q3b',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s5',
    paperTag: '2024 June 0450/11 · Q3(b)',
    commandWord: 'Calculate',
    marks: 2,
    context: 'Table 3.1 Extract from IDT\'s statement of financial position ($ million):\n• Current assets: 2022 = 380 | 2023 = 420\n• Current liabilities: 2022 = 250 | 2023 = 280\n• Non-current liabilities: 2022 = 300 | 2023 = 400',
    questionEn: "Calculate IDT's working capital in 2023. Show your working.",
    questionCn: '计算 IDT 在 2023 年的营运资金（working capital），并写出计算过程。（2分）',
    rubric: [
      { label: '正确公式或代入（420 − 280）', keywords: ['420', '280', 'current assets', 'current liabilities'] },
      { label: '正确答案与单位（$140 million 或 $140m）', keywords: ['140'] }
    ],
    hint1Cn: '营运资金公式：Working capital = Current assets（流动资产） − Current liabilities（流动负债）。注意看清年份是 **2023**，而且表格单位是 **$ million**！不要把 Non-current liabilities 算进去。',
    hint2En: 'Formula: Working capital = Current assets − Current liabilities\nNumbers for 2023: 420 − 280 = ? (Include $ million!)',
    modelAnswerEn: 'Working capital = Current assets − Current liabilities\n= $420m − $280m = $140 million.',
    explanationCn: '超稳拿 2 分的计算题！公式/代入 1 分，最终结果 $140 million（或 $140m）1 分。千万别漏单位 $ million！'
  },
  {
    id: 'p24-q3c',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s5',
    paperTag: '2024 June 0450/11 · Q3(c)',
    commandWord: 'Outline',
    marks: 4,
    context: 'IDT manufactures clothes for the mass market. It is a multinational company with factories in 4 countries. IDT has short-term and long-term financial needs.',
    questionEn: 'Outline one reason why IDT might need: (1) Short-term finance, and (2) Long-term finance.',
    questionCn: '结合 IDT 跨国服装制造厂的案例，分别简述它需要“短期融资”和“长期融资”的一个原因。（4分 = 2K + 2App）',
    rubric: [
      { label: '短期融资原因 [K]（支付日常营运开支：工资、原材料、水电、解现金流短缺）', keywords: ['day-to-day', 'working capital', 'raw material', 'fabric', 'wages', 'inventory', 'cash flow', 'short-term'] },
      { label: '长期融资原因 [K]（购买固定资产/机器/扩建新工厂/扩张进入新国家）', keywords: ['non-current', 'machinery', 'equipment', 'factory', 'expand', 'new country', 'long-term'] },
      { label: '案例结合 [App]（提到 IDT / clothes / fabric / 4 countries / factories）', keywords: ['idt', 'cloth', 'fabric', 'garment', '4 countries', 'factor', 'mass market'] }
    ],
    hint1Cn: '记住黄金区分：\n• Short-term finance（<1年）：付**日常开销**（例如给服装厂工人发工资、买布料原料 fabric/cloth）。\n• Long-term finance（>1年）：买**大件长期资产/扩张**（例如买新缝纫机器、在第 5 个国家建新厂房）。记得写上 IDT 和服装/工厂！',
    hint2En: 'Keywords: Short-term → day-to-day expenses, buying fabric/raw materials, paying factory wages. Long-term → buying new sewing machinery, building a new factory in another country.',
    modelAnswerEn:
      'Short-term finance: To pay for day-to-day running expenses (working capital) [K], such as buying cloth/raw materials or paying wages to workers in IDT\'s clothes factories [App].\n\nLong-term finance: To buy expensive non-current assets or fund expansion [K], such as purchasing new automated sewing machinery or building a 5th factory in another country [App].',
    explanationCn: '短期 = 营运日常（买布料/发工资）；长期 = 资本支出与扩张（买机器/建第 5 座厂）。每项 1 分概念 + 1 分 IDT 案例 = 4 分！'
  },
  {
    id: 'p24-q3d',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s5',
    paperTag: '2024 June 0450/11 · Q3(d)',
    commandWord: 'Explain',
    marks: 6,
    context: 'Table 3.1 shows IDT\'s non-current liabilities increased from $300 million in 2022 to $400 million in 2023. IDT is a multinational clothes manufacturer with factories in 4 countries.',
    questionEn: 'Explain two ways an increase in non-current liabilities might affect IDT.',
    questionCn: '结合数据（非流动负债从 $300m 增至 $400m），解释非流动负债增加可能影响 IDT 的两种方式。（6分）',
    rubric: [
      { label: '影响 1 [K]（如利息成本增加导致利润下降 / 风险升高难再贷款）', keywords: ['interest', 'repay', 'risk', 'gearing', 'higher cost', 'cash outflow', 'loan'] },
      { label: '影响 2 [K]（如可用于购买新机器或扩张新工厂提升产能与长期收入 / 抵押风险）', keywords: ['expand', 'machinery', 'factory', 'output', 'collateral', 'security', 'borrow', 'profit', 'dividend'] },
      { label: '案例数据结合 [App]（提到 $300m → $400m / 增加 $100m / IDT / clothes / 4 countries）', keywords: ['300', '400', '100', 'idt', 'cloth', 'factor', '4'] },
      { label: '因果链 [An]（推导出对成本、利润、现金流或竞争力的影响）', keywords: ['because', 'so ', 'therefore', 'leads to', 'reducing', 'increasing', 'profit', 'cash'] }
    ],
    hint1Cn: 'Non-current liabilities（长期负债，如长期银行贷款）从 $300m 暴涨了 **$100m（+33.3%）**到 $400m！\n可以写一弊一利，或两弊：\n1）负面：利息支出大幅上升，增加固定成本与现金流出，压低利润；或者负债过高让银行觉得风险大，未来更难借钱。\n2）正面：借来的 $100m 可以投资新服装机器/建厂，提高大众市场产量和长期利润！',
    hint2En: 'Keywords: higher interest repayments · increased fixed costs / cash outflows · higher risk (harder to get future loans) · funds for expansion / new machinery · $100m increase ($300m to $400m).',
    modelAnswerEn:
      'Way 1: Higher interest payments will increase IDT\'s costs [K]. Since non-current liabilities rose by $100m (from $300m to $400m) [App], IDT must pay significantly more interest each year, increasing expenses and reducing profit (and cash flow) [An].\n\nWay 2: IDT has more long-term finance available to invest in expansion [K]. It can use the extra $100m to buy modern machinery or open a new clothes factory [App], which could boost mass-market output and increase long-term revenue [An].\n(Alternative Way 2: Higher risk/gearing makes banks less willing to lend more in future.)',
    explanationCn: '看到表格数据变化（300→400，涨了 $100m）一定要在答案里点出来，这是极佳的 Application 得分点！'
  },
  {
    id: 'p24-q3e',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s6',
    paperTag: '2024 June 0450/11 · Q3(e)',
    commandWord: 'Justify',
    marks: 6,
    context: 'IDT is a multinational company with factories in 4 countries.',
    questionEn: 'Explain two advantages to a business of being a multinational company. Which advantage do you think is likely to be the most important? Justify your answer.',
    questionCn: '解释企业成为跨国公司（MNC）的两个优势，并论证哪一个优势最重要。（6分）',
    rubric: [
      { label: '优势 1（如降低人工/原料成本、接近新市场扩大销量、避开关税/配额、分散风险、享政府补贴）', keywords: ['lower cost', 'cheap', 'labour', 'new market', 'sales', 'tariff', 'quota', 'tax', 'grant', 'spread risk', 'raw material'] },
      { label: '优势 2（第二个不同的 MNC 优势 + 因果分析）', keywords: ['second', 'another', 'also', 'market', 'cost', 'tariff', 'tax', 'risk', 'economies'] },
      { label: '分析推导 [An]（对成本、收入或利润的影响）', keywords: ['leads to', 'so ', 'therefore', 'reducing', 'increasing', 'profit', 'revenue', 'competitive'] },
      { label: '明确评出“最重要”的一个并解释为何胜过另一个 [Eval]', keywords: ['most important', 'overall', 'therefore', 'more important than', 'because'] }
    ],
    hint1Cn: '先清晰写出跨国公司（MNC）的 2 个优势（带因果链）：\n① 降低生产成本（如在低工资国家建厂→降低单位成本→更有价格竞争力/更高利润）；\n② 进入庞大新市场或绕过进口关税（tariffs）→大幅提升销量和收入；\n最后必须明确回答：**哪一个最重要，且为什么比另一个更关键！**',
    hint2En: 'Keywords: lower labour/production costs · access to new markets · avoid import tariffs/quotas · lower corporation tax · spread risk.\nEvaluation: "I think [Advantage 1] is the most important because..."',
    modelAnswerEn:
      'Advantage 1: Lower production costs [K]. Operating factories in countries with cheaper labour and raw materials lowers average unit costs, allowing the business to charge competitive prices or earn higher profit margins [An].\n\nAdvantage 2: Access to larger/new international markets and avoiding trade barriers [K]. Producing inside foreign countries helps avoid import tariffs and reach millions of new customers, significantly increasing sales revenue [An].\n\nEvaluation: I think access to new markets is the most important advantage because even if costs are low, a business cannot grow or survive without strong demand; higher global sales also enable further economies of scale in the long run [Eval].',
    explanationCn: '注意审题！题目问的是“先解释两个优势，再选出最重要的一个并论证”。一定要对比为什么你选的那个比另一个更根本！'
  },

  // =========================================================================
  // 2024 JUNE 0450/11 PAPER 1 - QUESTION 4 (CFG Social Enterprise Chocolate)
  // =========================================================================
  {
    id: 'p24-q4a',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s1',
    paperTag: '2024 June 0450/11 · Q4(a)',
    commandWord: 'Define',
    marks: 2,
    context: 'CFG is a social enterprise that buys cocoa beans from local farmers to make chocolate.',
    questionEn: "Define 'social enterprise'.",
    questionCn: '定义“社会企业（social enterprise）”。（2分）',
    rubric: [
      { label: '以社会目标为主（social objectives rather than just profit）', keywords: ['social', 'community', 'environmental', 'not just profit', 'society'] },
      { label: '利润再投入回企业/社会事业（profits reinvested back into the business/social cause）', keywords: ['reinvest', 'profit', 'surplus', 'back into', 'help'] }
    ],
    hint1Cn: '社会企业和普通私企的最大区别：① 它的首要目标不只是赚钱，而是实现**社会/社区目标**；② 它赚到的利润不会全分给股东，而是**再投入（reinvested）**到企业或社会公益中！',
    hint2En: 'Keywords: social objectives · as well as making a profit · profits are reinvested back into the business / community.',
    modelAnswerEn: 'A social enterprise is a business with social objectives as well as an aim to make a profit, which is reinvested back into the business or used to benefit the community.',
    explanationCn: '2 分要点：① 具有社会目标（social objectives）（1分）；② 利润用于再投资/回馈社会而非单纯分红（profits reinvested）（1分）。'
  },
  {
    id: 'p24-q4b',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s3',
    paperTag: '2024 June 0450/11 · Q4(b)',
    commandWord: 'Identify',
    marks: 2,
    context: 'CFG\'s Marketing Manager knows there are many legal controls over marketing that might affect a business.',
    questionEn: 'Identify two ways legal controls over marketing might affect a business.',
    questionCn: '列出市场营销法律监管（legal controls over marketing）可能影响企业的两种方式。（2分）',
    rubric: [
      { label: '方式 1（如不得虚假宣传/确保产品安全达标/标签计量准确/合规成本上升/违规罚款）', keywords: ['mislead', 'false', 'advert', 'safe', 'faulty', 'weight', 'label', 'fine', 'cost', 'refund', 'ban'] },
      { label: '给出两种不同影响', keywords: ['1', '2', 'way', 'first', 'second', 'and', 'also', 'cost', 'fine', 'advert', 'safe', 'label', 'refund'] }
    ],
    minMatches: 2,
    hint1Cn: '消费者保护法会怎么约束企业做营销？例如：① 广告不能虚假夸大（no misleading adverts）；② 产品必须安全无缺陷、重量/配料标签必须准确；③ 需要额外花钱检测/改包装（增加成本）；④ 违规会被罚款或强制退款。',
    hint2En: 'Keywords: cannot use misleading advertising · products must be safe / fit for purpose · accurate weights/labelling · higher compliance costs · fines if broken.',
    modelAnswerEn: 'Way 1: The business cannot make false or misleading claims in its advertisements (must change adverts to be truthful).\nWay 2: Costs may increase to ensure products are safe, properly labelled and fit for purpose (or risk fines/refunds if laws are broken).',
    explanationCn: '2 分 Identify 题，写出两条具体的法律限制或后果（如禁止虚假广告、产品须达安全/标签标准、推高合规成本、违规罚款）即可满分。'
  },
  {
    id: 'p24-q4c',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s3',
    paperTag: '2024 June 0450/11 · Q4(c)',
    commandWord: 'Outline',
    marks: 4,
    context: 'CFG is a social enterprise making chocolate from local farmers\' cocoa beans. It has developed a new chocolate bar and plans to use price skimming.',
    questionEn: 'Outline one advantage and one disadvantage to CFG of using skimming as its pricing method.',
    questionCn: '结合 CFG 推出新巧克力棒的案例，简述使用撇脂定价（price skimming）的一个优点和一个缺点。（4分 = 2K + 2App）',
    rubric: [
      { label: '优点 [K]（树立高端优质形象 / 快速收回研发成本 / 初期高利润率）', keywords: ['high quality', 'brand image', 'luxury', 'recover', 'research', 'development', 'high profit', 'revenue'] },
      { label: '缺点 [K]（高价吓跑价格敏感顾客 / 销量低 / 吸引竞争对手降价抢客）', keywords: ['put off', 'discourage', 'low sales', 'too expensive', 'competitor', 'cheaper', 'afford'] },
      { label: '案例结合 [App]（CFG / new chocolate bar / ethical / cocoa beans / social enterprise）', keywords: ['cfg', 'chocolate', 'cocoa', 'ethical', 'social'] }
    ],
    hint1Cn: 'Price skimming（撇脂定价）= 新品上市先定**高价**！\n• 对 CFG 新巧克力棒的好处：快速收回新口味研发成本，或塑造“高端环保道德巧克力”的优质形象。\n• 坏处：普通买巧克力的人价格敏感，市场上便宜巧克力很多，定太高可能卖不动！',
    hint2En: 'Keywords: high-quality image · recover development costs quickly · may put off price-sensitive buyers · competitors sell cheaper chocolate bars.\nApplication: CFG, new chocolate bar, ethical/social enterprise.',
    modelAnswerEn:
      'Advantage: Helps establish a high-quality, exclusive image (or quickly recover development costs) [K] for CFG\'s new ethical chocolate bar [App].\n\nDisadvantage: The high initial price may discourage price-sensitive consumers from buying [K], especially as there are many cheaper competing chocolate bars on the market [App].',
    explanationCn: '4 分 Outline：一优一劣，每点 1 分知识点 + 1 分扣住 CFG 的“新巧克力棒 / 道德品牌”情境！'
  },
  {
    id: 'p24-q4d',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s3',
    paperTag: '2024 June 0450/11 · Q4(d)',
    commandWord: 'Explain',
    marks: 6,
    context: 'CFG makes chocolate bars and plans to use retailers as its distribution channel for the new chocolate bar.',
    questionEn: 'Explain one advantage and one disadvantage to CFG of using retailers as its distribution channel for the new product.',
    questionCn: '结合 CFG 新巧克力棒的案例，解释使用零售商（retailers）作为分销渠道的一个优点和一个缺点。（6分）',
    rubric: [
      { label: '优点 [K]（触达更多顾客 / 零售商负责陈列促销与仓储 / 降低自身配送成本）', keywords: ['reach', 'convenient', 'display', 'promot', 'storage', 'shelf', 'more customer', 'sales'] },
      { label: '缺点 [K]（零售商抽成降利润率 / 失去定价与陈列控制权 / 货架上直面竞品）', keywords: ['profit margin', 'mark-up', 'commission', 'less control', 'competitor', 'lower price', 'share profit'] },
      { label: '案例结合 [App]（CFG / chocolate bar / new product / ethical）', keywords: ['cfg', 'chocolate', 'cocoa', 'ethical', 'new'] },
      { label: '因果分析 [An]（对销量、利润率、品牌形象或成本的影响）', keywords: ['because', 'so ', 'therefore', 'leads to', 'increasing', 'reducing', 'profit', 'sales'] }
    ],
    hint1Cn: '把新巧克力棒放到超市/便利店（retailers）卖：\n• 优点：覆盖面广、顾客买日用品时顺手就能买到（冲动消费），而且零售商帮忙做货架陈列和存储 → 提高销量！\n• 缺点：零售商要赚差价（profit margin），CFG 只能低价批给零售商 → 单条利润变薄；或者零售商把竞品巧克力摆在旁边且 CFG 无法控制展示方式。',
    hint2En: 'Keywords: wider customer reach / convenience · impulse buying · retailer handles display & storage · retailer takes a profit margin · loss of control over display/pricing · sold next to rival chocolate brands.',
    modelAnswerEn:
      'Advantage: Retailers provide convenient access to a much larger number of customers and handle product display [K]. Shoppers can easily pick up CFG\'s new chocolate bar during regular shopping trips [App], increasing brand awareness and total sales volume [An].\n\nDisadvantage: Retailers add their own mark-up and demand a lower wholesale price from the producer [K]. This means CFG receives less revenue per chocolate bar sold [App], reducing its profit margin and leaving less surplus to reinvest in its social objectives [An].',
    explanationCn: '点睛之笔：缺点里顺带联系 CFG 是社会企业（利润率变薄导致能回馈社区/农民的盈余减少），考官看了直接给满分！'
  },
  {
    id: 'p24-q4e',
    category: 'past2024',
    subject: 'business',
    relatedNoteId: 'bus-s6',
    paperTag: '2024 June 0450/11 · Q4(e)',
    commandWord: 'Justify',
    marks: 6,
    context: 'Being ethical is important to CFG (e.g. buying cocoa beans fairly from local farmers).',
    questionEn: 'Do you think being ethical will always lead to lower profit for a business? Justify your answer.',
    questionCn: '你认为坚持商业伦理（being ethical）一定会让企业利润更低吗？请论证。（6分）',
    rubric: [
      { label: '为什么可能导致利润变低（公平收购/高工资/环保材料推高成本）', keywords: ['higher cost', 'expensive', 'fair wage', 'materials', 'reduce profit', 'short term'] },
      { label: '为什么未必导致利润变低（好口碑吸引道德消费者、可定溢价、员工更忠诚、免受抵制/罚款）', keywords: ['brand image', 'reputation', 'loyal', 'higher price', 'sales', 'motivat', 'boycott', 'usp'] },
      { label: '双面转折', keywords: ['however', 'on the other hand', 'although', 'whereas'] },
      { label: '明确判断结论（No, not always... because）', keywords: ['not always', 'no', 'overall', 'therefore', 'long run', 'depends', 'because'] }
    ],
    hint1Cn: '看到题目里有 **"always"**（总是/一定），99% 情况下结论都是 **"No, not always"（不一定）**！\n• 短期看：付公平工资、用环保材料确实推高成本，可能压低利润。\n• 长期看：良好的道德声誉成为卖点（USP），吸引愿意付高价的忠实顾客，避免压力团体抵制（boycott），销量和利润反而可能**更高**！',
    hint2En: 'Keywords: higher costs (fair wages / sustainable materials) · short-term profit falls · strong brand image / USP · attracts ethical customers · willing to pay higher prices · avoids boycotts.\nConclusion: "No, being ethical will not always lead to lower profit because..."',
    modelAnswerEn:
      'In the short term, being ethical can increase business costs [K]. Paying fair prices to suppliers or using environmentally friendly materials raises variable costs per unit, which may reduce profit margins if the business cannot raise its selling price [An].\n\nHowever, being ethical can create a strong brand image and act as a unique selling point (USP) [K]. This attracts socially conscious customers who are willing to pay premium prices and remain loyal, while also avoiding consumer boycotts from pressure groups, leading to higher sales revenue [An].\n\nOverall, no—being ethical will not always lead to lower profit. While costs may rise initially, increased customer loyalty and higher sales often result in equal or higher profits in the long run [Eval].',
    explanationCn: '商业伦理 6 分压轴题满分范文：先承认短期成本压力，再翻转到长期品牌溢价与销量增长，最后清晰否定 "always"！'
  },

  // =========================================================================
  // ECONOMICS (0455 / 2027 NEW SYLLABUS) CORE QUESTIONS (Sections 1 - 6)
  // =========================================================================
  {
    id: 'econ-q1',
    category: 'economics',
    subject: 'economics',
    relatedNoteId: 'econ-s1',
    paperTag: 'Economics Sec 1 · Basic Economic Problem',
    commandWord: 'Define',
    marks: 2,
    context: 'A government decides to spend $500m on building new hospitals instead of building a new highway.',
    questionEn: "Define 'opportunity cost' and identify the opportunity cost in this scenario.",
    questionCn: '定义“机会成本（opportunity cost）”，并指出上述情境中的机会成本是什么。（2分）',
    rubric: [
      { label: '精准定义（next best alternative forgone/given up）', keywords: ['next best', 'alternative', 'forgone', 'given up'] },
      { label: '指出情境中的机会成本（building a new highway）', keywords: ['highway', 'road'] }
    ],
    hint1Cn: '先写出标准经济学定义（被放弃的**次优选择**），再直接点出政府建医院而放弃的那个项目。',
    hint2En: 'Keywords: next best alternative forgone · building a new highway.',
    modelAnswerEn: 'Opportunity cost is the next best alternative forgone when making an economic decision. In this scenario, the opportunity cost of building new hospitals is the new highway that could have been built instead.',
    explanationCn: '记住经济学高频词 "forgone"（放弃），不要写成“所有被放弃的选择”，必须是 "next best"（次优的那一个）。'
  },
  {
    id: 'econ-q2',
    category: 'economics',
    subject: 'economics',
    relatedNoteId: 'econ-s1',
    paperTag: 'Economics Sec 1 · PPC',
    commandWord: 'Explain',
    marks: 4,
    context: 'A country invests heavily in university education and modern automated factories.',
    questionEn: 'Explain how these investments would affect the country\'s Production Possibility Curve (PPC).',
    questionCn: '解释投资高等教育与现代化自动化工厂将如何影响该国的生产可能性曲线（PPC）。（4分）',
    rubric: [
      { label: '指出 PPC 向外移动（shifts outwards / to the right）', keywords: ['shift', 'outward', 'right'] },
      { label: '解释教育提升劳动力质量/生产率（quality of labour / productivity）', keywords: ['labour', 'skill', 'quality', 'productiv'] },
      { label: '解释自动化工厂增加资本品/技术（capital / technology）', keywords: ['capital', 'technolog', 'machinery', 'efficien'] },
      { label: '结论：潜在产出/生产能力提高（productive capacity / potential growth）', keywords: ['capacity', 'potential', 'maximum output', 'economic growth'] }
    ],
    hint1Cn: '投资教育 = 提升 Labour 质量；投资自动化工厂 = 增加 Capital 与技术。两者都会让经济体的**最大生产能力（productive capacity）**扩大，PPC 曲线会向哪个方向移动？',
    hint2En: 'Keywords: PPC shifts outwards · higher quality of labour · increased productivity · more capital goods/technology · higher productive capacity / potential economic growth.',
    modelAnswerEn:
      'These investments will cause the country\'s PPC to shift outwards (to the right), showing an increase in productive capacity [K].\n\nFirst, university education improves the skills and quality of labour, increasing labour productivity so workers can produce more output [An]. Second, modern automated factories increase the quantity and technological quality of capital goods, enabling faster and more efficient production of both consumer and capital goods [An].',
    explanationCn: '答 PPC 题一定要区分“线上移动”（资源重分配）和“整体外移”（生产能力扩大/潜在经济增长）。'
  },
  {
    id: 'econ-q3',
    category: 'economics',
    subject: 'economics',
    relatedNoteId: 'econ-s2',
    paperTag: 'Economics Sec 2 · PED Calculation & Pricing',
    commandWord: 'Calculate',
    marks: 4,
    context: 'A cinema raises its ticket price from $10 to $12 (a 20% increase). As a result, ticket sales fall by 10%.',
    questionEn: 'Calculate the Price Elasticity of Demand (PED) for cinema tickets and state what happens to the cinema\'s total revenue.',
    questionCn: '计算电影票的需求价格弹性（PED），并说明电影院的总收入（total revenue）会如何变化。（4分）',
    rubric: [
      { label: '正确写出公式或代入（-10% / 20%）', keywords: ['10', '20', '% change', 'quantity', 'price'] },
      { label: '算出正确答案（-0.5 或 0.5，price inelastic）', keywords: ['0.5', 'inelastic'] },
      { label: '正确判断总收入上升（total revenue increases/rises）', keywords: ['increase', 'rise', 'higher', 'more revenue'] }
    ],
    hint1Cn: '公式：PED = %ΔQd / %ΔP = (−10%) / (+20%) = ?\n算出来绝对值小于 1 还是大于 1？如果缺乏弹性（inelastic），涨价带来的单价收益大于销量损失，总收入会涨还是跌？',
    hint2En: 'Formula: PED = % change in quantity demanded / % change in price = -10% / 20% = -0.5.\nSince |PED| < 1 (price inelastic), raising price causes total revenue to...',
    modelAnswerEn:
      'PED = % change in quantity demanded / % change in price = −10% / +20% = −0.5 (or 0.5).\n\nBecause the value is less than 1 (ignoring the minus sign), demand is price inelastic. Therefore, raising the ticket price will cause the cinema\'s total revenue to increase, as the percentage fall in quantity demanded (10%) is smaller than the percentage rise in price (20%).',
    explanationCn: '必背弹性与收入规律：|PED| < 1（缺乏弹性）→ 提价增收；|PED| > 1（富有弹性）→ 降价增收！'
  },
  {
    id: 'econ-q4',
    category: 'economics',
    subject: 'economics',
    relatedNoteId: 'econ-s2',
    paperTag: 'Economics Sec 2 · Market Failure',
    commandWord: 'Analyse',
    marks: 6,
    context: 'A government introduces a high indirect tax on sugary drinks to tackle obesity.',
    questionEn: 'Analyse how an indirect tax on sugary drinks can reduce market failure.',
    questionCn: '分析对含糖饮料征收高额间接税（indirect tax）如何减少市场失灵。（6分）',
    rubric: [
      { label: '点出市场失灵原因（demerit good / negative externalities / social cost > private cost）', keywords: ['demerit', 'external', 'social cost', 'private cost', 'over-consum', 'health'] },
      { label: '税收推高成本，供给曲线左移（higher cost of production / supply shifts left）', keywords: ['cost', 'supply', 'left', 'decreases'] },
      { label: '导致价格上升、需求量收缩（higher price / quantity demanded falls）', keywords: ['price', 'rise', 'higher', 'quantity', 'fall', 'less', 'contract'] },
      { label: '后续积极效应（降低肥胖/医疗外部成本 + 税收可用于补贴健康教育）', keywords: ['obesity', 'healthcare', 'tax revenue', 'subsid', 'socially optimal'] }
    ],
    hint1Cn: '用 4 步经济学因果链回答：\n1）含糖饮料属于什么商品（Demerit good）？为什么造成市场失灵？\n2）征税后，企业的供给曲线往哪边移？\n3）价格和消费量怎么变？\n4）最终对社会医疗成本和政府税收有什么好处？',
    hint2En: 'Keywords: demerit good · negative externalities (healthcare costs) · supply curve shifts left · higher equilibrium price · contraction in demand · tax revenue to fund healthcare/education.',
    modelAnswerEn:
      'Sugary drinks are demerit goods whose over-consumption creates negative externalities, such as higher public healthcare costs from obesity, meaning social costs exceed private costs [K].\n\nImposing an indirect tax increases producers\' costs of supply, shifting the supply curve to the left [An]. This raises the equilibrium price and causes a contraction in quantity demanded [An]. As consumers drink fewer sugary beverages, obesity-related health problems decline and consumption moves closer to the socially optimal level [An]. Additionally, the government can use the tax revenue to subsidise healthy food or fund health education [An].',
    explanationCn: '微观 Analyse 题满分模板：市场失灵定义 → 成本升 → 供给左移 → 价升量跌 → 外部成本降 + 税收再投入！'
  },
  {
    id: 'econ-q5',
    category: 'economics',
    subject: 'economics',
    relatedNoteId: 'econ-s3',
    paperTag: 'Economics Sec 3 · Ch 21 Types of Markets',
    commandWord: 'Discuss',
    marks: 8,
    context: 'A single railway company operates all train services in a country as a monopoly.',
    questionEn: 'Discuss whether or not a monopoly is always bad for consumers.',
    questionCn: '讨论垄断（monopoly）是否总是对消费者有害。（8分，必须双面深度分析！）',
    rubric: [
      { label: '有害面 1（缺乏竞争、价格制定者、提价限产降低消费者福利）', keywords: ['price maker', 'higher price', 'restrict', 'no competition', 'exploit', 'less choice'] },
      { label: '有害面 2（缺乏创新动力/服务质量差/低效率）', keywords: ['quality', 'inefficien', 'complacent', 'poor service'] },
      { label: '有益面 1（巨大规模经济降低平均成本，可能反哺更低价格）', keywords: ['economies of scale', 'lower average cost', 'lower price', 'bulk', 'technical'] },
      { label: '有益面 2（超额利润支持 R&D 研发创新，带来更好产品/服务）', keywords: ['research', 'r&d', 'innovat', 'invest', 'supernormal', 'profit', 'new'] }
    ],
    hint1Cn: '8 分 Discuss 题单边写得再好最多只给 5 分！必须写**两面**：\n• 为什么有害？没有竞争（price maker）→ 提价、选择少、可能怠慢服务质量。\n• 为什么可能有益？① 规模经济（Economies of scale）大幅降低单位成本（比如铁路网避免重复建设）；② 高利润可以投入研发（R&D）升级更安全更快的新列车！',
    hint2En: 'Keywords: price maker · higher prices · lack of choice · complacency · HOWEVER · economies of scale · lower average costs · supernormal profits · research and development (R&D) · innovation · government regulation.',
    modelAnswerEn:
      'A monopoly can be bad for consumers because it has no direct rivals and acts as a price maker [K]. It may restrict output and charge excessively high fares, reducing consumers\' disposable income and living standards [An]. Without competitive pressure, the monopoly may also become inefficient and provide poor-quality services and limited choice [An].\n\nHowever, a monopoly can benefit consumers through significant economies of scale [K]. Especially in industries like railways with huge fixed costs, one large firm avoids wasteful duplication and lowers average costs, which can lead to lower prices than several small firms could offer [An]. Moreover, high profits enable heavy investment in research and development (R&D), leading to faster, safer and more innovative services [An].\n\nTherefore, a monopoly is not always harmful; its impact depends on whether cost savings are passed on to consumers and whether government regulators prevent price abuse.',
    explanationCn: '2027 新考纲 Ch 21 Types of markets 核心必考 8 分题！牢记垄断两大利器反驳点：Economies of scale + R&D investment。'
  },
  {
    id: 'econ-q6',
    category: 'economics',
    subject: 'economics',
    relatedNoteId: 'econ-s4',
    paperTag: 'Economics Sec 4 · 2027 Syllabus Macro Aims',
    commandWord: 'Explain',
    marks: 4,
    context: 'The 2027 IGCSE Economics syllabus includes six government macroeconomic aims, including environmental sustainability.',
    questionEn: 'Explain one possible conflict between economic growth and environmental sustainability.',
    questionCn: '解释“经济增长（economic growth）”与“环境可持续性（environmental sustainability）”之间可能存在的一个冲突。（4分，2027新考纲重点！）',
    rubric: [
      { label: '经济增长需要更多生产/能源/工厂建设', keywords: ['production', 'output', 'factories', 'energy', 'fossil', 'gdp', 'industrial'] },
      { label: '导致碳排放、污染或资源枯竭（损害环境可持续性）', keywords: ['pollution', 'carbon', 'emission', 'deforest', 'deplet', 'climate', 'waste', 'non-renewable'] },
      { label: '或者反过来：严厉环保税/法规推高企业成本，放缓短期经济增长', keywords: ['tax', 'regulation', 'cost', 'slow', 'conflict', 'trade-off'] }
    ],
    hint1Cn: '2027 新考纲把 Environmental sustainability 正式列为第六大宏观目标！想想：当一个国家拼命提升 GDP 和工业产出时，对化石能源、土地和碳排放会造成什么后果？或者政府为了环保强征碳税，短期内对产出有什么影响？',
    hint2En: 'Keywords: higher GDP / industrial output · burning fossil fuels · carbon emissions / air pollution · depletion of non-renewable resources · strict environmental taxes increase business costs and slow growth.',
    modelAnswerEn:
      'Rapid economic growth requires higher levels of industrial production, transport and energy consumption [K]. If this relies on burning fossil fuels and extracting non-renewable resources, it increases carbon emissions, pollution and environmental degradation, harming environmental sustainability [An].\n\nConversely, if the government imposes strict environmental regulations or carbon taxes to protect the environment, firms face higher production costs, which may reduce investment and slow short-term economic growth [An].',
    explanationCn: '2027 新考纲高频新增角度！既从“增长破坏环境”讲，又补一句“严环保短期拖慢增长”，逻辑无懈可击。'
  },
  {
    id: 'econ-q7',
    category: 'economics',
    subject: 'economics',
    relatedNoteId: 'econ-s4',
    paperTag: 'Economics Sec 4 · Monetary Policy',
    commandWord: 'Analyse',
    marks: 6,
    context: 'Inflation in Country X has risen to 9%, driven mainly by strong consumer spending.',
    questionEn: 'Analyse how an increase in interest rates by the central bank can reduce inflation.',
    questionCn: '分析央行加息（increase in interest rates）如何降低通货膨胀。（6分）',
    rubric: [
      { label: '点出紧缩性货币政策（contractionary monetary policy）', keywords: ['monetary', 'contractionary', 'central bank'] },
      { label: '借贷变贵 → 减少消费和企业投资（borrowing expensive / lower investment）', keywords: ['borrow', 'loan', 'mortgage', 'invest', 'expensive'] },
      { label: '储蓄回报提高 → 家庭多存钱少花钱（saving more attractive）', keywords: ['sav', 'reward', 'disposable income'] },
      { label: '总需求下降 → 缓解需求拉动型通胀（aggregate/total demand falls / demand-pull inflation）', keywords: ['aggregate demand', 'total demand', 'demand falls', 'demand-pull', 'price level', 'inflation'] }
    ],
    hint1Cn: '画出加息传导链：利率上升 → ① 借钱（房贷/车贷/企业贷款）更贵；② 存钱利息更高更有吸引力 → 消费和投资怎么变？→ 总需求（Aggregate demand）怎么变？→ 价格上涨压力怎么变？',
    hint2En: 'Keywords: contractionary monetary policy · cost of borrowing rises · higher reward for saving · lower consumer spending & business investment · aggregate demand falls · reduces demand-pull inflation.',
    modelAnswerEn:
      'Raising interest rates is a contractionary monetary policy measure [K]. First, borrowing becomes more expensive, discouraging households from taking loans for big purchases and discouraging firms from borrowing to invest [An]. Second, higher interest rates increase the return on savings, encouraging households to save more rather than spend [An]. Third, existing variable-rate mortgage holders pay more interest, reducing their disposable income [An]. As a result, aggregate (total) demand falls, easing upward pressure on prices and reducing demand-pull inflation [An].',
    explanationCn: '宏观经济必背黄金链条！三条渠道（借贷成本、储蓄意愿、存量房贷）汇聚到 Aggregate demand falls，直接拉满 6 分！'
  },
  {
    id: 'econ-q8',
    category: 'economics',
    subject: 'economics',
    relatedNoteId: 'econ-s4',
    paperTag: 'Economics Sec 4 · Fiscal & Supply-side Policy',
    commandWord: 'Explain',
    marks: 4,
    context: 'A government cuts income tax rates and increases spending on vocational training.',
    questionEn: 'Explain how these two policies can help reduce unemployment.',
    questionCn: '解释降低个人所得税和增加职业培训支出如何帮助降低失业率。（4分）',
    rubric: [
      { label: '降所得税：提高可支配收入→增加消费→总需求升→企业扩招（减少周期性失业）或激励工作', keywords: ['income tax', 'disposable income', 'spend', 'demand', 'incentive', 'cyclical'] },
      { label: '职业培训：提升工人技能与职业流动性→减少结构性失业（supply-side / structural）', keywords: ['training', 'skill', 'occupational mobility', 'structural', 'productiv', 'employable'] }
    ],
    hint1Cn: '拆成两条政策分别讲：\n1）降个人所得税（Expansionary fiscal policy）：大家到手收入变多→多花钱→企业增产招人（同时工作更划算，激励失业者找工作）；\n2）职业培训（Supply-side policy）：提升工人技能和职业流动性（occupational mobility），解决**结构性失业（structural unemployment）**！',
    hint2En: 'Keywords: lower income tax · higher disposable income · higher aggregate demand · incentive to work · vocational training · supply-side policy · occupational mobility · reduces structural unemployment.',
    modelAnswerEn:
      'Cutting income tax increases households\' disposable income, boosting consumer spending and aggregate demand; firms then hire more workers to meet higher output, reducing cyclical unemployment (and it also increases the financial incentive to work) [2].\n\nIncreasing spending on vocational training is a supply-side policy that improves workers\' skills and occupational mobility, making it easier for unemployed workers to fill vacant jobs and reducing structural unemployment [2].',
    explanationCn: '能准确叫出 Cyclical unemployment（周期性）和 Structural unemployment（结构性）两个术语，在 Economics 阅卷里极其加分！'
  },
  {
    id: 'econ-q9',
    category: 'economics',
    subject: 'economics',
    relatedNoteId: 'econ-s5',
    paperTag: 'Economics Sec 5 · Living Standards & HDI',
    commandWord: 'Explain',
    marks: 4,
    context: 'Country A has a higher real GDP per head than Country B, yet Country B has a higher Human Development Index (HDI).',
    questionEn: 'Explain two reasons why HDI is often considered a better indicator of living standards than real GDP per head.',
    questionCn: '解释为什么人类发展指数（HDI）通常被认为比人均实际 GDP 更能衡量生活水平。（4分）',
    rubric: [
      { label: '指出 HDI 包含健康/预期寿命（life expectancy / healthcare）', keywords: ['life expectancy', 'health', 'healthcare'] },
      { label: '指出 HDI 包含教育/受教育年限（education / schooling）', keywords: ['education', 'schooling', 'literacy'] },
      { label: '指出 GDP per head 只衡量平均收入，忽视非货币福祉', keywords: ['income', 'average', 'only', 'monetary', 'welfare', 'quality of life'] }
    ],
    hint1Cn: '背出 HDI 的三大维度：① 人均国民总收入（GNI per capita）；② 出生预期寿命（Life expectancy，反映医疗健康）；③ 平均/预期受教育年限（Years of schooling，反映教育）。而 GDP per head 只看钱！',
    hint2En: 'Keywords: composite indicator · life expectancy (healthcare) · years of schooling (education) · GNI per capita · real GDP per head only measures average income.',
    modelAnswerEn:
      'First, HDI includes life expectancy at birth, which reflects the quality of healthcare, nutrition and sanitation in a country, whereas real GDP per head only measures average monetary output/income [2].\n\nSecond, HDI includes mean and expected years of schooling, showing access to education and future earning potential, giving a broader picture of human wellbeing than income alone [2].',
    explanationCn: '记住 HDI 三要素（Income + Life expectancy + Schooling），再点出 GDP 只看平均钱数，4 分轻松到手。'
  },
  {
    id: 'econ-q10',
    category: 'economics',
    subject: 'economics',
    relatedNoteId: 'econ-s6',
    paperTag: 'Economics Sec 6 · Exchange Rates',
    commandWord: 'Analyse',
    marks: 6,
    context: 'The value of Country Y\'s currency depreciates sharply against major foreign currencies.',
    questionEn: 'Analyse how a depreciation of the exchange rate could improve Country Y\'s current account of the balance of payments.',
    questionCn: '分析汇率贬值（depreciation）如何改善 Y 国的国际收支经常账户（current account）。（6分）',
    rubric: [
      { label: '定义贬值：本币价值下降，能换更少外币', keywords: ['fall in the value', 'weaker', 'less foreign currency', 'depreciat'] },
      { label: '出口在海外变便宜 → 出口量与出口收入增加', keywords: ['export', 'cheaper', 'competitive', 'demand for exports', 'rise'] },
      { label: '进口在国内变贵 → 进口量与进口支出减少', keywords: ['import', 'expensive', 'dearer', 'fall', 'less'] },
      { label: '结果：净出口改善，经常账户逆差缩小或顺差扩大（前提：弹性足够）', keywords: ['current account', 'deficit', 'surplus', 'elastic', 'balance'] }
    ],
    hint1Cn: '反用 **SPICED** 口诀！本币贬值（Weak currency）→ **Imports Dearer（进口更贵）, Exports Cheaper（出口更便宜）**！把出口增、进口减两条链条写完，最后补一句“假设进出口需求具有价格弹性（price elastic）”直接封神！',
    hint2En: 'Keywords: currency falls in value · exports become cheaper abroad · higher export demand · imports become more expensive domestically · fewer imports bought · improves trade in goods/services & current account (if PED is elastic).',
    modelAnswerEn:
      'A depreciation means the value of Country Y\'s currency falls relative to other currencies [K]. Consequently, Country Y\'s exports become cheaper for foreign buyers, increasing international price competitiveness and boosting demand for exports [An].\n\nAt the same time, imported goods and services become more expensive for domestic consumers and firms, encouraging them to switch to domestic substitutes and reducing import volume [An]. Assuming demand for exports and imports is price elastic, export revenue rises while import expenditure falls, reducing a current account deficit (or increasing a surplus) [An].',
    explanationCn: 'SPICED 口诀 + 弹性前提（assuming demand is price elastic），这就是 A* 级别的标准 Economics 答案！'
  },

  // =========================================================================
  // BUSINESS STUDIES EXTRA HIGH-FREQUENCY QUESTIONS (Covering gaps outside 2024 paper)
  // =========================================================================
  {
    id: 'bus-extra-1',
    category: 'business-extra',
    subject: 'business',
    relatedNoteId: 'bus-s4',
    paperTag: 'Business Sec 4 · Break-even Calculation',
    commandWord: 'Calculate',
    marks: 4,
    context: 'A bakery has Fixed Costs of $12,000 per month. Each cake sells for $25 and has a Variable Cost of $10. Current monthly sales are 1,000 cakes.',
    questionEn: 'Calculate (a) the break-even output per month, and (b) the margin of safety.',
    questionCn: '计算该面包店每月的：(a) 盈亏平衡产量（break-even output），以及 (b) 安全边际（margin of safety）。（4分）',
    rubric: [
      { label: '算出单位边际贡献（$25 − $10 = $15）', keywords: ['15', '25', '10', 'contribution'] },
      { label: '算出盈亏平衡产量（12000 / 15 = 800 cakes/units）', keywords: ['800'] },
      { label: '算出安全边际（1000 − 800 = 200 cakes/units）', keywords: ['200'] }
    ],
    hint1Cn: '三步公式：\n1）Contribution per unit = Selling Price − Variable Cost = 25 − 10 = ?\n2）Break-even output = Fixed Costs ÷ Contribution per unit = 12,000 ÷ ?\n3）Margin of safety = 实际销量 (1,000) − 盈亏平衡产量 = ?',
    hint2En: 'Contribution = $25 − $10 = $15\nBreak-even = $12,000 / $15 = ? cakes\nMargin of safety = 1,000 − Break-even = ? cakes',
    modelAnswerEn:
      '(a) Contribution per unit = $25 − $10 = $15\nBreak-even output = $12,000 / $15 = 800 cakes per month.\n\n(b) Margin of safety = Actual output − Break-even output = 1,000 − 800 = 200 cakes.',
    explanationCn: '盈亏平衡计算是 Business Paper 1 最高频送分题！记住安全边际 = 实际销量减去盈亏平衡销量，别忘写单位 cakes/units。'
  },
  {
    id: 'bus-extra-2',
    category: 'business-extra',
    subject: 'business',
    relatedNoteId: 'bus-s5',
    paperTag: 'Business Sec 5 · Cash Flow vs Profit',
    commandWord: 'Explain',
    marks: 4,
    context: 'KLM Ltd made a profit of $80,000 last year, yet it cannot pay its suppliers this month because its bank account is empty.',
    questionEn: 'Explain two reasons why a profitable business like KLM Ltd might experience cash flow problems.',
    questionCn: '解释为什么像 KLM Ltd 这样盈利的企业仍可能遇到现金流问题。（4分）',
    rubric: [
      { label: '原因 1：给客户过长赊账期（trade credit to customers），收入已确认但现金未到账', keywords: ['credit', 'debtor', 'receivable', 'pay later', 'not received'] },
      { label: '原因 2：大额现金用于买固定资产/囤积过多库存/偿还大额贷款', keywords: ['inventory', 'stock', 'non-current', 'machinery', 'equipment', 'overtrading', 'outflow'] }
    ],
    hint1Cn: '记住核心铁律：**Profit ≠ Cash**！想想哪些事情会让企业“账面上赚了钱，但口袋里没现金”？（提示：① 客户赊账买货；② 花大钱买机器或囤了一仓库货）。',
    hint2En: 'Keywords: allowing customers too much trade credit · cash not yet received · buying expensive non-current assets for cash · holding too much inventory.',
    modelAnswerEn:
      'First, KLM Ltd may allow customers a long period of trade credit [K]. Sales are recorded immediately as revenue and profit, but cash does not flow into the bank account until months later [An].\n\nSecond, KLM Ltd may have spent large amounts of cash on buying new machinery (non-current assets) or holding too much inventory [K], creating immediate cash outflows even though these are not fully recorded as expenses in one year [An].',
    explanationCn: '财务板块第一高频概念题！背下“客户赊账（Trade credit）”和“大额购置资产/囤货（Non-current assets / Inventory）”两条，百战百胜。'
  },
  {
    id: 'bus-extra-3',
    category: 'business-extra',
    subject: 'business',
    relatedNoteId: 'bus-s1',
    paperTag: 'Business Sec 1 · Added Value',
    commandWord: 'Explain',
    marks: 4,
    context: 'A coffee shop buys coffee beans, milk and cups for $0.80 per drink and sells each coffee for $4.00.',
    questionEn: 'Calculate the added value per cup and explain one way the coffee shop could increase its added value.',
    questionCn: '计算每杯咖啡的附加值（added value），并解释咖啡店提高附加值的一种方法。（4分）',
    rubric: [
      { label: '正确计算附加值（$4.00 − $0.80 = $3.20）', keywords: ['3.20', '3.2'] },
      { label: '提出提高方法（提价靠品牌/包装/环境服务，或降低原料成本）并解释机制', keywords: ['brand', 'packag', 'quality', 'price', 'cheaper supplier', 'bulk', 'cost', 'unique', 'service'] }
    ],
    hint1Cn: '公式：Added value = Selling price − Cost of bought-in materials（$4.00 − $0.80 = ?）。\n提高附加值只有两条路：① **提高售价**（靠什么让顾客愿意多付钱？品牌、设计、舒适环境、特色口味）；② **降低外购原料成本**（批量采购或换更便宜供应商，同时尽量不降品质）。',
    hint2En: 'Added value = $4.00 − $0.80 = $3.20.\nWays to increase: create a strong brand image / better packaging / better café atmosphere to charge a higher price; OR buy beans in bulk to lower material cost.',
    modelAnswerEn:
      'Added value per cup = $4.00 − $0.80 = $3.20.\n\nOne way to increase added value is to improve branding, packaging and customer service (e.g. offering free Wi-Fi and a stylish seating area) [K]. This makes the coffee shop more appealing so it can raise the selling price above $4.00 without increasing material costs [An].',
    explanationCn: '千万别说“裁员降工资能提高 Added value”！工资不是 bought-in materials，降工资提高的是 Profit 而不是 Added value！'
  },
  {
    id: 'bus-extra-4',
    category: 'business-extra',
    subject: 'business',
    relatedNoteId: 'bus-s2',
    paperTag: 'Business Sec 2 · Motivation Methods',
    commandWord: 'Explain',
    marks: 6,
    context: 'A software firm has high labour turnover and low motivation among its 40 skilled programmers.',
    questionEn: 'Explain one financial and one non-financial method of motivation suitable for these programmers.',
    questionCn: '结合软件公司 40 名高技能程序员的案例，分别解释一种适合他们的财务激励和非财务激励方法。（6分）',
    rubric: [
      { label: '财务激励 [K]（如利润分享 Profit sharing / 奖金 Bonus / 高薪 Salary，注意避免对程序员用计件工资！）', keywords: ['bonus', 'profit sharing', 'salary', 'share', 'performance'] },
      { label: '非财务激励 [K]（如工作丰富化 Job enrichment / 晋升 / 团队合作 / 认可 / 弹性工作）', keywords: ['enrichment', 'delegation', 'promotion', 'team', 'recognition', 'training', 'autonomy', 'flexible'] },
      { label: '案例结合 [App]（software / programmers / 40 skilled / turnover）', keywords: ['software', 'programmer', '40', 'skilled', 'turnover'] },
      { label: '因果推导 [An]（提升动力→降低离职率/提高代码质量或效率）', keywords: ['motivat', 'turnover', 'productiv', 'loyal', 'quality', 'stay', 'harder'] }
    ],
    hint1Cn: '高技能程序员适合什么激励？\n• 财务：Profit sharing（利润分享）或 Bonus（项目奖金）——千万别写 Piece rate（计件工资），代码不能按行数计件！\n• 非财务：Job enrichment（给有挑战性的完整模块，满足 Herzberg 激励因素）或 Promotion/Training（晋升与培训机会）。',
    hint2En: 'Keywords: profit sharing / performance bonus · job enrichment (Herzberg motivator) · delegation · training · reduces labour turnover · 40 skilled programmers.',
    modelAnswerEn:
      'Financial method: Profit sharing [K]. Giving the 40 skilled programmers a share of the software firm\'s annual profits [App] encourages them to work harder and stay with the company to see projects succeed, reducing labour turnover [An].\n\nNon-financial method: Job enrichment [K]. Giving programmers greater responsibility and challenging coding projects [App] satisfies higher-level needs (Herzberg\'s motivators), making work more interesting and boosting productivity and loyalty [An].',
    explanationCn: '选对激励方式极其重要：知识型/高技能员工选 Profit sharing / Bonus + Job enrichment，避开计件工资（Piece rate）陷阱！'
  },
  // =========================================================================
  // OPENCODE EXPANSION (DeepSeek-V4.1-Flash · Economics 2027 & Business Extra)
  // =========================================================================
  {
    "id": "econ-q11",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s1",
    "paperTag": "Economics Sec 1 · Capital vs Consumer Goods (2027)",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "Country Z is a developing economy with a rapidly growing population. The government is deciding whether to use a large increase in tax revenue to build new factories and roads, or to produce more food, housing and clothing for households.",
    "questionEn": "Discuss whether Country Z should allocate more of its resources to capital goods rather than consumer goods.",
    "questionCn": "讨论 Z 国是否应把更多资源分配给资本品（capital goods）而不是消费品（consumer goods）。（8分）",
    "rubric": [
      {
        "label": "资本品提升未来生产能力与经济增长 [K]",
        "keywords": [
          "capital goods",
          "productive capacity",
          "future output",
          "economic growth",
          "infrastructure"
        ]
      },
      {
        "label": "机会成本：当前消费品减少、生活水平下降 [An]",
        "keywords": [
          "opportunity cost",
          "consumer goods",
          "current living standards",
          "fewer consumer",
          "immediate"
        ]
      },
      {
        "label": "资本品见效慢、存在折旧或过时风险 [An]",
        "keywords": [
          "time lag",
          "long run",
          "depreciat",
          "obsolete",
          "take time"
        ]
      },
      {
        "label": "消费品满足当前健康、营养与福利需求 [An]",
        "keywords": [
          "food",
          "housing",
          "health",
          "nutrition",
          "welfare",
          "motivat"
        ]
      },
      {
        "label": "结论：取决于发展阶段与当前需求，需平衡 [Eval]",
        "keywords": [
          "overall",
          "depends",
          "balance",
          "priorit",
          "developing country"
        ]
      }
    ],
    "hint1Cn": "8 分 Discuss 题必须两边都写。先想资本品（工厂、机器、道路）如何扩大未来的生产能力；再想它的机会成本：现在少生产 food、housing、clothing，当前生活水平会怎样？还要考虑资本品需要时间建成、会折旧或过时。最后结合 Z 国是发展中国家、人口增长快，判断应先满足基本消费还是优先投资。",
    "hint2En": "Keywords: capital goods / infrastructure · future productive capacity / economic growth · opportunity cost / fewer consumer goods now · current living standards · time lag / depreciation / obsolescence · food, housing, healthcare · Overall, it depends on the country's stage of development and immediate needs.\nStarter: \"Capital goods can raise future productive capacity because... However, there is an opportunity cost because... Overall, it depends on...\"",
    "modelAnswerEn": "Capital goods, such as new factories, machinery and roads, increase the economy's future productive capacity [K]. By investing in capital goods, Country Z can produce more output in the future, supporting economic growth and higher incomes [An]. This is particularly important for a developing country that needs to raise productivity [An].\n\nHowever, using resources for capital goods has an opportunity cost: fewer consumer goods such as food, housing and clothing can be produced now [K]. This may reduce current living standards and could harm the health and motivation of workers, especially in a country with a rapidly growing population [An]. In addition, capital goods take time to build, so the benefits may only appear in the long run, and machinery can become obsolete or depreciate [An].\n\nOverall, the right balance depends on Country Z's immediate needs [Eval]. If many people lack basic consumer goods, the government should prioritise food, housing and healthcare first; however, some investment in capital goods is still essential for long-term growth [Eval].",
    "explanationCn": "评分点：资本品带来未来产能与增长（1–2 分）；机会成本与当前消费下降（1–2 分）；时间滞后/折旧（1 分）；消费品对健康与劳动积极性的作用（1 分）；结论必须明确“取决于发展阶段”，不能只说一边。常见失分：把 capital goods 说成“钱”或“资本”，或忘记写机会成本。"
  },
  {
    "id": "econ-q12",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s2",
    "paperTag": "Economics Sec 2 · Price Mechanism",
    "commandWord": "Explain",
    "marks": 6,
    "context": "In a free market, the price of coffee beans rises sharply after a poor harvest. Farmers increase production, while some consumers switch to tea.",
    "questionEn": "Explain how the price mechanism allocates scarce resources in a free market.",
    "questionCn": "解释价格机制（price mechanism）如何在自由市场中配置稀缺资源。（6分）",
    "rubric": [
      {
        "label": "价格作为信号反映稀缺与需求 [K]",
        "keywords": [
          "signal",
          "scarce",
          "price mechanism",
          "information"
        ]
      },
      {
        "label": "价格作为激励：利润上升促使企业增产、资源流入 [An]",
        "keywords": [
          "incentive",
          "profit",
          "produce more",
          "supply more",
          "reward"
        ]
      },
      {
        "label": "价格作为配给机制：只有愿意且有能力支付者获得，需求收缩 [An]",
        "keywords": [
          "ration",
          "willing and able",
          "demand falls",
          "reduce consumption",
          "contract"
        ]
      },
      {
        "label": "资源重新配置与消费者主权 [An]",
        "keywords": [
          "reallocat",
          "resources move",
          "consumer sovereignty",
          "allocate",
          "switch"
        ]
      }
    ],
    "hint1Cn": "价格机制有三大功能：信号（signal）、激励（incentive）、配给（rationing）。用咖啡豆歉收涨价的例子：价格告诉消费者少买、告诉农民多生产；高价带来更高利润，吸引资源流入；同时把有限的咖啡豆配给愿意且有能力支付的人。最后点出资源重新配置（reallocation）和消费者主权（consumer sovereignty）。",
    "hint2En": "Keywords: price mechanism · signal / scarce · incentive / profit / produce more · ration / willing and able to pay · contraction in demand · reallocation of resources / consumer sovereignty.\nStarter: \"When a good becomes scarce, its price rises, which signals... This also creates an incentive for...\"",
    "modelAnswerEn": "The price mechanism allocates scarce resources through the signals, incentives and rationing effects of prices [K]. When a good becomes scarce, its price rises, signalling to consumers that they should reduce consumption and to producers that the good is more profitable [An]. The higher price acts as an incentive for firms to produce more, because they can earn higher revenue and profit, so resources such as labour and raw materials move into that market [An]. At the same time, the price increase rations the limited supply among consumers who are willing and able to pay, causing a contraction in demand [An]. As a result, resources are reallocated from less profitable uses to the market where prices and demand are higher, and consumer sovereignty determines which goods are produced [An].",
    "explanationCn": "6 分题建议写 3 条功能 + 1 条结果。每条都要有因果链：价格上涨 → 信号/激励/配给 → 生产者与消费者行为改变 → 资源重新配置。常见错误：只写“价格由供求决定”，没有写价格如何改变行为。"
  },
  {
    "id": "econ-q13",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s3",
    "paperTag": "Economics Sec 3 · Trade Unions & Wages",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "In Country A, a large trade union represents workers in the steel industry. It is negotiating a 12% pay increase, well above the rate of inflation, and is also demanding shorter working hours and safer conditions.",
    "questionEn": "Discuss whether trade unions always benefit workers.",
    "questionCn": "讨论工会（trade unions）是否总是对工人有利。（8分）",
    "rubric": [
      {
        "label": "集体谈判提高工资 [K]",
        "keywords": [
          "collective bargaining",
          "higher wage",
          "pay increase",
          "negotiat"
        ]
      },
      {
        "label": "改善工作条件、职业安全与培训 [An]",
        "keywords": [
          "working conditions",
          "job security",
          "training",
          "safe",
          "protection"
        ]
      },
      {
        "label": "工资高于均衡导致失业/机器替代劳动 [An]",
        "keywords": [
          "unemploy",
          "demand for labour",
          "substitute",
          "redundanc",
          "job losses"
        ]
      },
      {
        "label": "罢工与成本上升损害企业竞争力/非会员利益 [An]",
        "keywords": [
          "strike",
          "lost output",
          "non-member",
          "cost",
          "competitiveness",
          "free rider"
        ]
      },
      {
        "label": "结论：取决于工会议价力与劳动需求弹性 [Eval]",
        "keywords": [
          "depends",
          "overall",
          "elasticity",
          "bargaining power",
          "economic conditions"
        ]
      }
    ],
    "hint1Cn": "先写工会的谈判优势：集体谈判（collective bargaining）能提高工资、改善工作条件、增加培训与职业保障。再写反方：如果工资被推到均衡水平以上，企业可能减少雇佣或用机器替代劳动，造成失业/裁员；罢工还会造成停产、推高成本、削弱企业竞争力，并可能牺牲非会员利益。最后判断：是否受益取决于工会议价力、劳动需求弹性和经济环境。",
    "hint2En": "Keywords: collective bargaining · higher wages · working conditions / job security / training · wage above equilibrium · unemployment / redundancies · strikes / lost output / competitiveness · non-members · Overall, it depends on bargaining power and the elasticity of demand for labour.\nStarter: \"Trade unions can benefit workers because... However, they may not always benefit all workers because... Overall, it depends on...\"",
    "modelAnswerEn": "Trade unions can benefit workers by using collective bargaining to negotiate higher wages and better working conditions [K]. Because a union represents many employees, it has greater bargaining power than an individual worker, so it may secure a pay increase above inflation, safer workplaces and improved job security [An]. It can also provide training and legal protection, raising morale and reducing exploitation [An].\n\nHowever, trade unions do not always benefit all workers [K]. If a union negotiates a wage well above the equilibrium, firms may employ fewer workers or substitute machinery for labour, causing unemployment or redundancies [An]. Strikes can disrupt production, causing lost output and higher costs, and damage the firm's competitiveness, which may threaten jobs in the long run [An]. Unions may also focus on the interests of their members, leaving non-members or temporary workers worse off [An].\n\nOverall, whether workers benefit depends on the union's bargaining power, the elasticity of demand for labour and general economic conditions [Eval]. In a competitive industry with elastic labour demand, a large pay claim may cause job losses; in a strong industry, unions can secure real improvements for their members [Eval].",
    "explanationCn": "8 分 Discuss 结构：工会的收益（工资、条件、培训、保障）+ 代价（失业、机器替代、罢工、竞争力、非会员）+ 条件性结论。高分词：collective bargaining, wage above equilibrium, redundancies, elasticity of demand for labour。常见失分：只写工会好处，或把“工会会员受益”等同于“所有工人受益”。"
  },
  {
    "id": "econ-q14",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s4",
    "paperTag": "Economics Sec 4 · Imported Oil & Cost-Push Inflation",
    "commandWord": "Analyse",
    "marks": 6,
    "context": "Country B imports most of its oil. The world price of oil rises by 40% in one year, increasing transport and energy costs across the economy.",
    "questionEn": "Analyse how a sharp rise in the price of imported oil could affect inflation and the economy of Country B.",
    "questionCn": "分析进口石油价格大幅上涨可能如何影响 B 国的通货膨胀与经济。（6分）",
    "rubric": [
      {
        "label": "成本推动型通胀：能源/运输成本上升，短期总供给左移 [K]",
        "keywords": [
          "cost-push",
          "costs of production",
          "supply",
          "left",
          "energy",
          "raw material"
        ]
      },
      {
        "label": "实际收入与购买力下降，消费、产出与就业受挫 [An]",
        "keywords": [
          "real income",
          "purchasing power",
          "demand",
          "output",
          "unemploy",
          "living standards"
        ]
      },
      {
        "label": "进口支出增加，经常账户恶化，汇率承压 [An]",
        "keywords": [
          "import",
          "current account",
          "deficit",
          "trade balance",
          "exchange rate"
        ]
      },
      {
        "label": "二轮效应或政策应对：工资螺旋、加息、补贴新能源 [Eval]",
        "keywords": [
          "wage",
          "spiral",
          "interest rate",
          "monetary policy",
          "subsid",
          "renewable"
        ]
      }
    ],
    "hint1Cn": "从成本推动型通胀入手：石油是能源和运输的关键投入 → 企业生产成本上升 → 短期总供给曲线左移 → 物价上升、产出受压。再写宏观后果：实际收入与购买力下降、消费和产出减少、失业上升；由于 B 国大量进口石油，进口支出增加还会恶化经常账户。最后补一句二轮效应或政策应对（工资螺旋、加息、投资新能源）。",
    "hint2En": "Keywords: cost-push inflation · higher costs of production · short-run aggregate supply shifts left · real incomes / purchasing power fall · output and employment fall · import bill / current account deficit · wage-price spiral · higher interest rates / renewable energy.\nStarter: \"A rise in imported oil prices causes cost-push inflation because... This may also...\"",
    "modelAnswerEn": "A sharp rise in imported oil prices causes cost-push inflation [K]. Oil is a key energy and transport input, so firms face higher costs of production, shifting the short-run aggregate supply curve to the left [An]. This raises the general price level and reduces the quantity of output firms are willing to supply [An]. Because Country B imports most of its oil, the price rise is also a form of imported inflation, as the higher import bill is passed on to domestic consumers [An].\n\nHigher inflation reduces households' real incomes and purchasing power, so consumer spending and aggregate demand may fall, lowering living standards [An]. Firms may cut output and employment, causing slower economic growth or higher unemployment [An]. The current account may also worsen, because import expenditure rises while export competitiveness may decline, widening the current account deficit and putting downward pressure on the exchange rate [An].\n\nWorkers may demand higher wages to protect their real incomes, risking a wage-price spiral [Eval]. The central bank could raise interest rates to reduce inflation, while the government could invest in renewable energy and public transport to reduce dependence on imported oil [Eval].",
    "explanationCn": "6 分 Analyse 结构：成本推动链条（油价 → 生产成本 → SRAS 左移 → 物价升）+ 宏观后果（实际收入、产出、就业、经常账户）+ 二轮效应/政策。高分词：cost-push inflation, SRAS shifts left, imported inflation, wage-price spiral, current account deficit。常见失分：只写“油价涨所以东西贵”，缺少供给曲线和生产成本机制。"
  },
  {
    "id": "econ-q15",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s5",
    "paperTag": "Economics Sec 5 · Ageing Population",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "Country C has a falling birth rate and rising life expectancy. By 2035, one in three of its citizens will be over 65, while the working-age population is shrinking.",
    "questionEn": "Discuss the economic effects of an ageing population on Country C.",
    "questionCn": "讨论人口老龄化（ageing population）对 C 国经济的影响。（8分）",
    "rubric": [
      {
        "label": "抚养比上升，养老金、医疗与社会照护支出增加 [K]",
        "keywords": [
          "dependency ratio",
          "pension",
          "healthcare",
          "public spending",
          "social care",
          "tax"
        ]
      },
      {
        "label": "劳动年龄人口萎缩，劳动力短缺与生产能力下降 [An]",
        "keywords": [
          "labour force",
          "shortage",
          "productive capacity",
          "working-age",
          "economic growth"
        ]
      },
      {
        "label": "税负加重或挤占教育/基础设施支出，代际负担 [An]",
        "keywords": [
          "tax",
          "burden",
          "young",
          "education",
          "crowd out"
        ]
      },
      {
        "label": "银发经济、延迟退休、移民与自动化带来机遇 [An]",
        "keywords": [
          "silver economy",
          "retirement",
          "immigration",
          "automation",
          "opportunit"
        ]
      },
      {
        "label": "结论：取决于老龄化速度与政策/生产率应对 [Eval]",
        "keywords": [
          "depends",
          "policy",
          "productivity",
          "overall",
          "ageing speed"
        ]
      }
    ],
    "hint1Cn": "先写成本：抚养比（dependency ratio）上升 → 养老金、医疗、社会照护支出增加 → 政府可能加税或挤占教育/基础设施；劳动力萎缩 → 劳动力短缺、生产能力下降、增长放缓。再写机遇：银发经济（silver economy）、延迟退休、移民、自动化。结论要判断：净效应取决于老龄化速度和政策/生产率应对。",
    "hint2En": "Keywords: dependency ratio · pensions / healthcare / social care · public spending / higher taxes · shrinking working-age population / labour shortages · lower productive capacity · silver economy · raise the retirement age / immigration / automation · Overall, it depends on policy and productivity.\nStarter: \"An ageing population can raise the dependency ratio, which means... However, it may also create opportunities such as... Overall, the effects depend on...\"",
    "modelAnswerEn": "An ageing population raises the dependency ratio, because there are more retired people relative to working-age people [K]. This increases public spending on pensions, healthcare and social care, which may require higher taxes or force the government to cut spending in other areas such as education [An]. The burden may fall on younger workers, reducing their disposable income and possibly causing intergenerational tension [An].\n\nA shrinking working-age population and labour force can also create labour shortages and reduce the economy's productive capacity [K]. With fewer workers, firms may struggle to fill vacancies, upward pressure on wages may raise costs, and economic growth may slow [An]. However, an ageing population also creates opportunities [K]. The 'silver economy' can generate demand for healthcare, leisure and specialist products, while policies such as raising the retirement age, encouraging immigration and investing in automation can offset labour shortages [An].\n\nOverall, the effects depend on how quickly the population ages and how effectively the government responds [Eval]. With productivity growth, later retirement and immigration, Country C can manage the costs; without such policies, ageing may slow growth and strain public finances [Eval].",
    "explanationCn": "8 分 Discuss：成本（财政压力、劳动力短缺、税负与代际负担）与机遇（银发经济、延迟退休、移民、自动化）+ 条件性结论。高分词：dependency ratio, pension burden, labour shortage, productive capacity, silver economy, raise the retirement age。常见失分：只写“老人多、政府花钱多”，没有写劳动力供给与生产能力。"
  },
  {
    "id": "econ-q16",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s6",
    "paperTag": "Economics Sec 6 · Globalisation & MNCs",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "A developing country, Country D, has attracted several multinational companies (MNCs) that have built factories and created jobs. At the same time, local small businesses face intense competition, and some critics argue that the MNCs pay low wages and damage the environment.",
    "questionEn": "Discuss the advantages and disadvantages of globalisation for Country D.",
    "questionCn": "讨论全球化（globalisation）对 D 国的利与弊。（8分）",
    "rubric": [
      {
        "label": "外资流入、就业、收入与税收增加 [K]",
        "keywords": [
          "foreign direct investment",
          "fdi",
          "jobs",
          "employment",
          "income",
          "tax revenue"
        ]
      },
      {
        "label": "技术转移、技能提升、进入国际市场与规模经济 [An]",
        "keywords": [
          "technology",
          "skills",
          "export",
          "international market",
          "economies of scale",
          "knowledge"
        ]
      },
      {
        "label": "本土企业面临竞争、倒闭与对外资的依赖 [An]",
        "keywords": [
          "local business",
          "competition",
          "close",
          "depend",
          "MNC"
        ]
      },
      {
        "label": "低工资剥削、环境污染、利润汇回与人才外流 [An]",
        "keywords": [
          "low wage",
          "exploit",
          "environment",
          "pollution",
          "repatriat",
          "brain drain"
        ]
      },
      {
        "label": "结论：取决于监管与政府政策 [Eval]",
        "keywords": [
          "depends",
          "regulation",
          "government policy",
          "overall"
        ]
      }
    ],
    "hint1Cn": "全球化对发展中国家的双刃剑：利——FDI 带来工厂、就业、收入与税收，MNC 带来技术、管理技能、国际市场和规模经济；弊——本土小企业被竞争挤垮、对外资依赖、低工资剥削、污染、利润汇回母国、人才外流（brain drain）。结论要写：净效应取决于政府监管与政策（最低工资、环保标准、扶持本土供应商）。",
    "hint2En": "Keywords: foreign direct investment (FDI) · jobs / incomes / tax revenue · technology transfer / skills · access to international markets / economies of scale · competition for local businesses · low wages / exploitation · environmental damage / pollution · profit repatriation / brain drain · Overall, it depends on regulation and government policy.\nStarter: \"Globalisation can benefit Country D because... However, it can also harm Country D because... Overall, whether it is beneficial depends on...\"",
    "modelAnswerEn": "Globalisation can benefit Country D through inward foreign direct investment (FDI) [K]. When MNCs build factories, they create jobs, raise household incomes and generate tax revenue for the government [An]. They may also transfer technology and management skills to local workers and suppliers, and give Country D access to international markets, helping local firms export and benefit from economies of scale [An].\n\nHowever, globalisation can harm Country D [K]. Increased competition from MNCs may force local businesses to close, increasing dependence on foreign firms [An]. Some MNCs may pay low wages, exploit weak labour laws, damage the environment through pollution, or repatriate profits to their home country rather than reinvest locally [An]. Globalisation can also cause a brain drain if skilled workers emigrate in search of higher pay [An].\n\nOverall, whether globalisation benefits Country D depends on government policy and regulation [Eval]. If the government enforces minimum wages, environmental standards and support for local suppliers, the gains are more likely to be shared; without regulation, the costs may outweigh the benefits [Eval].",
    "explanationCn": "8 分 Discuss：利（FDI、就业、收入、税收、技术、出口、规模经济）与弊（本土企业竞争、低工资剥削、污染、利润汇回、人才外流）+ 监管条件结论。高分词：FDI, technology transfer, economies of scale, local businesses, profit repatriation, brain drain。常见失分：把 globalisation 只写成“国际贸易”，忽略 MNC 与 FDI。"
  },
  {
    "id": "bus-extra-5",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s3",
    "paperTag": "Business Sec 3 · Price Skimming vs Penetration Pricing",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "TechNova is launching a new smartwatch with advanced health-monitoring features. It has spent $5 million on research and development. The market for smartwatches is growing quickly, but several established brands already sell similar products.",
    "questionEn": "Discuss whether TechNova should use price skimming or penetration pricing for its new smartwatch.",
    "questionCn": "讨论 TechNova 在推出新款智能手表时应采用撇脂定价（price skimming）还是渗透定价（penetration pricing）。（8分）",
    "rubric": [
      {
        "label": "撇脂定价：高价、早鸟客群、回收研发、塑造高端形象 [K]",
        "keywords": [
          "skimming",
          "high initial price",
          "early adopt",
          "innovator",
          "r&d",
          "research and development",
          "premium"
        ]
      },
      {
        "label": "撇脂定价缺点：销量与份额受限、吸引竞争者、吓退价格敏感者 [An]",
        "keywords": [
          "low sales",
          "limit sales",
          "market share",
          "competitor",
          "price-sensitive",
          "attract"
        ]
      },
      {
        "label": "渗透定价：低价、快速抢占份额、鼓励试用、规模经济、威慑进入者 [An]",
        "keywords": [
          "penetration",
          "low price",
          "market share",
          "trial",
          "economies of scale",
          "deter"
        ]
      },
      {
        "label": "渗透定价缺点：利润率低、损害高端形象、日后难提价、难回收研发 [An]",
        "keywords": [
          "profit margin",
          "premium image",
          "raise price",
          "recoup",
          "low revenue"
        ]
      },
      {
        "label": "结论：结合竞争、弹性、品牌与产品生命周期做推荐 [Eval]",
        "keywords": [
          "depends",
          "overall",
          "recommend",
          "elastic",
          "brand image",
          "competition"
        ]
      }
    ],
    "hint1Cn": "先分别定义两种定价法。撇脂（skimming）：新品高价，瞄准 early adopters/innovators，快速回收 $5m 研发费，塑造高端形象；缺点是销量和份额受限、高利润吸引竞争者、价格敏感顾客被吓退。渗透（penetration）：低价快速抢份额、鼓励试用、随产量扩大享受规模经济、威慑新进入者；缺点是利润率低、可能损害高端形象、日后难提价、研发回收慢。最后结合智能手表市场增长快、已有强势品牌、产品创新性强，明确推荐一种。",
    "hint2En": "Keywords: price skimming / high initial price · early adopters · recoup R&D · premium image · penetration pricing / low price · build market share / encourage trial · economies of scale · profit margin · price-sensitive · Overall, it depends on... / I recommend...\nStarter: \"Price skimming means... It could benefit TechNova because... However... Penetration pricing means... Overall, I recommend...\"",
    "modelAnswerEn": "Price skimming involves setting a high initial price for the smartwatch [K]. Because the product is innovative and TechNova has spent $5 million on R&D, a high price allows it to recoup development costs quickly and target early adopters who are willing to pay for new technology [An]. It also creates a premium brand image, which suits a high-tech health-monitoring watch [An]. However, a high price may limit sales volume and market share, and it could attract competitors who see high profits [An].\n\nPenetration pricing sets a low price to enter the market quickly [K]. This can encourage trial, build market share rapidly and help TechNova benefit from economies of scale as production expands [An]. A low price may also deter new competitors [An]. However, penetration pricing gives a low profit margin, may damage the premium image of a health-monitoring device, and makes it difficult to raise the price later; with $5 million of R&D to recover, this is a serious risk [An].\n\nOverall, the right choice depends on the brand image and the price elasticity of demand, but I recommend price skimming [Eval]. The product is innovative, the market is growing and early adopters are likely to be price inelastic, so a high price can recover R&D and build a premium image before gradually lowering the price [Eval]. Penetration pricing would be more suitable if the watch were a simple product in a highly competitive, price-sensitive market [Eval].",
    "explanationCn": "8 分 Discuss/Justify：Skimming 优缺点 + Penetration 优缺点 + 明确推荐。关键结合 R&D $5m、early adopters、premium image、已有强势品牌。高分词：recoup R&D, early adopters, premium image, market share, economies of scale, price elasticity。常见失分：只写一种定价法，或结论没有结合产品/市场特征。"
  },
  {
    "id": "bus-extra-6",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s3",
    "paperTag": "Business Sec 3 · E-commerce & Distribution",
    "commandWord": "Analyse",
    "marks": 6,
    "context": "StyleMart is a small chain of clothing shops in a city centre. It is considering selling its clothes through its own website and social media channels as well as in its physical stores.",
    "questionEn": "Analyse the benefits and drawbacks to StyleMart of expanding into e-commerce.",
    "questionCn": "分析 StyleMart 拓展电子商务（e-commerce）的利与弊。（6分）",
    "rubric": [
      {
        "label": "更广的市场与全天候销售，接触更多顾客 [K]",
        "keywords": [
          "wider market",
          "reach",
          "24/7",
          "online",
          "customers",
          "no need"
        ]
      },
      {
        "label": "降低租金等间接费用、增加销售与利润 [An]",
        "keywords": [
          "overhead",
          "rent",
          "cost",
          "revenue",
          "profit",
          "sales"
        ]
      },
      {
        "label": "线上竞争比价、配送退货与网站安全成本 [An]",
        "keywords": [
          "competition",
          "delivery",
          "return",
          "logistics",
          "security",
          "payment"
        ]
      },
      {
        "label": "失去试穿与个人服务、忠诚度与技术投资 [An]",
        "keywords": [
          "personal service",
          "try on",
          "loyalty",
          "digital skill",
          "investment",
          "brand"
        ]
      }
    ],
    "hint1Cn": "电商的好处：突破实体店地理限制，接触更广市场、24/7 全天候销售；减少店铺租金等间接费用；增加销售与收入。坏处：线上竞争激烈、顾客容易比价，利润被压缩；配送、包装、退货成本高；网站安全与支付系统需要投资；顾客无法试穿、缺少个人服务，可能削弱忠诚度与品牌形象。结合 StyleMart 是小型实体连锁的背景。",
    "hint2En": "Keywords: wider market / online customers · 24/7 selling · lower overheads / rent · delivery and returns · website security / payment systems · intense online competition · loss of personal service / try on · customer loyalty · investment in technology.\nStarter: \"E-commerce can benefit StyleMart because... However, it also creates drawbacks such as...\"",
    "modelAnswerEn": "Expanding into e-commerce gives StyleMart a wider market, because customers can shop online at any time rather than only during shop opening hours [K]. This can increase sales and revenue without the cost of opening more physical stores [An]. It may also reduce overheads such as rent and energy per sale, and allow StyleMart to compete with larger online retailers [An].\n\nHowever, e-commerce creates new drawbacks [K]. Online competition is intense and customers can compare prices easily, which may reduce StyleMart's profit margins [An]. Delivery, packaging and returns are expensive, and the business must invest in website security and a secure payment system to protect customers' data [An]. In addition, online shopping removes the personal service and the ability to try on clothes, which may weaken customer loyalty and brand image [An].",
    "explanationCn": "6 分 Analyse 要两边都写：好处（更广市场、全天候、低租金、增加销售）+ 坏处（线上比价、物流退货、网站安全、失去试穿与个人服务、技术投资）。结合 StyleMart 实体店背景。常见失分：只写“网上卖得多”，没有提退货、配送和竞争。"
  },
  {
    "id": "bus-extra-7",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s5",
    "paperTag": "Business Sec 5 · Profitability Ratios",
    "commandWord": "Analyse",
    "marks": 6,
    "context": "A retailer's income statement shows revenue of $500,000, cost of sales of $300,000 and expenses of $120,000. Last year its gross profit margin was 42% and its net profit margin was 15%.",
    "questionEn": "Calculate the retailer's gross profit margin and net profit margin, and analyse what they suggest about its performance compared with last year.",
    "questionCn": "计算该零售商的毛利率（gross profit margin）与净利率（net profit margin），并分析它们说明其与去年相比的经营表现如何。（6分）",
    "rubric": [
      {
        "label": "正确计算毛利 $200,000 与毛利率 40% [K]",
        "keywords": [
          "200,000",
          "200000",
          "40%",
          "40 %",
          "40 per cent",
          "gross profit margin",
          "0.4"
        ]
      },
      {
        "label": "正确计算净利 $80,000 与净利率 16% [K]",
        "keywords": [
          "80,000",
          "80000",
          "16%",
          "16 %",
          "16 per cent",
          "net profit margin",
          "0.16"
        ]
      },
      {
        "label": "毛利率由 42% 降至 40%：销售成本相对收入上升 [An]",
        "keywords": [
          "fell",
          "decrease",
          "cost of sales",
          "purchasing",
          "supplier",
          "pricing"
        ]
      },
      {
        "label": "净利率由 15% 升至 16%：费用/间接成本控制改善 [An]",
        "keywords": [
          "rose",
          "increase",
          "expenses",
          "overhead",
          "control"
        ]
      },
      {
        "label": "局限：需与竞争对手/往年比较，利润率不等于绝对利润或现金流 [Eval]",
        "keywords": [
          "compare",
          "competitor",
          "absolute",
          "cash flow",
          "limitation"
        ]
      }
    ],
    "hint1Cn": "先算：Gross profit = Revenue − Cost of sales = $500,000 − $300,000 = $200,000；Gross profit margin = 200,000 ÷ 500,000 × 100 = 40%。Net profit = Gross profit − Expenses = 200,000 − 120,000 = $80,000；Net profit margin = 80,000 ÷ 500,000 × 100 = 16%。再比较：毛利率 42% → 40%，说明销售成本相对收入上升（采购/供应商/售价问题）；净利率 15% → 16%，说明费用控制改善，抵消了毛利率下降。最后写局限：要与竞争对手和往年比较，且利润率不等于绝对利润或现金流。",
    "hint2En": "Gross profit = $500,000 − $300,000 = $200,000; gross profit margin = ($200,000 / $500,000) × 100 = 40%.\nNet profit = $200,000 − $120,000 = $80,000; net profit margin = ($80,000 / $500,000) × 100 = 16%.\nCompare: 42% → 40% (cost of sales rose relative to revenue); 15% → 16% (expenses controlled).",
    "modelAnswerEn": "Gross profit = Revenue − Cost of sales = $500,000 − $300,000 = $200,000, so the gross profit margin is ($200,000 / $500,000) × 100 = 40% [K]. Net profit = Gross profit − Expenses = $200,000 − $120,000 = $80,000, so the net profit margin is ($80,000 / $500,000) × 100 = 16% [K].\n\nCompared with last year, the gross profit margin fell from 42% to 40%, which suggests that cost of sales increased relative to revenue, perhaps because the retailer paid more to suppliers or reduced selling prices without cutting purchasing costs [An]. However, the net profit margin rose from 15% to 16%, showing that expenses and overheads were controlled well enough to more than offset the fall in gross margin [An]. This means the retailer became more efficient at managing operating costs, even though its core trading margin weakened [An].\n\nThe retailer should compare these margins with those of competitors and over several years, because a margin alone does not show the absolute profit or the cash flow position [Eval].",
    "explanationCn": "6 分题：计算各 2 分（毛利/毛利率、净利/净利率），分析各 1 分（毛利率下降说明成本或售价问题；净利率上升说明费用控制），最后加一句局限（需与竞争对手/往年比较，且利润率不等于现金流）。注意单位与百分号，净利率不要误写成毛利率。"
  },
  {
    "id": "bus-extra-8",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s6",
    "paperTag": "Business Sec 6 · Globalisation & Competition",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "Hillside Furniture is a small domestic manufacturer employing 60 workers. It sells most of its output in the local region. The government has signed new trade agreements that reduce barriers to imports, and several large foreign furniture brands are now entering the market.",
    "questionEn": "Discuss the impact of globalisation on Hillside Furniture.",
    "questionCn": "讨论全球化（globalisation）对 Hillside Furniture 的影响。（8分）",
    "rubric": [
      {
        "label": "进入更大国际市场、增加出口与销售 [K]",
        "keywords": [
          "export",
          "larger market",
          "larger international market",
          "international",
          "new customers",
          "sales"
        ]
      },
      {
        "label": "进口更便宜的原料/零部件与技术设备 [An]",
        "keywords": [
          "import",
          "raw material",
          "cheaper",
          "component",
          "technology",
          "machinery"
        ]
      },
      {
        "label": "外来品牌竞争加剧，价格与市场份额承压 [An]",
        "keywords": [
          "competition",
          "foreign brand",
          "foreign furniture brands",
          "price",
          "market share",
          "rival"
        ]
      },
      {
        "label": "削减成本/裁员/倒闭风险，或转向利基与差异化 [An]",
        "keywords": [
          "cost",
          "redundanc",
          "close",
          "niche",
          "quality",
          "differentiat",
          "specialis"
        ]
      },
      {
        "label": "结论：取决于战略、效率与政府支持 [Eval]",
        "keywords": [
          "depends",
          "overall",
          "differentiat",
          "efficien",
          "government support",
          "strategy"
        ]
      }
    ],
    "hint1Cn": "全球化对小型制造商的机遇：贸易壁垒下降 → 可出口到更大国际市场；可进口更便宜的原料、零部件和机器 → 降低成本、提升质量。威胁：大型外国品牌进入 → 价格、选择、营销更强 → Hillside 市场份额与利润受压；若无法竞争，可能削减成本、裁员甚至倒闭；60 人小厂缺乏规模经济。结论：取决于战略——走利基市场、强调质量/设计/本地工艺、用技术提效率，还是只拼价格。",
    "hint2En": "Keywords: access to international markets / exports · cheaper imported raw materials and components · technology / machinery · increased competition from foreign brands · pressure on prices and market share · cost cutting / redundancies / closure · niche market / quality / differentiation · Overall, it depends on strategy and efficiency.\nStarter: \"Globalisation can benefit Hillside Furniture because... However, it also threatens the business because... Overall, the impact depends on...\"",
    "modelAnswerEn": "Globalisation can benefit Hillside Furniture by giving it access to a larger international market [K]. If trade barriers fall, Hillside could export its furniture to customers abroad, increasing sales and spreading its fixed costs over a larger output [An]. It may also be able to import cheaper raw materials, components and modern machinery, which lowers production costs and improves quality [An].\n\nHowever, globalisation also increases competition [K]. Large foreign furniture brands entering the market may offer lower prices, greater choice and stronger marketing, threatening Hillside's market share and forcing it to reduce prices [An]. To survive, Hillside may need to cut costs, make workers redundant or even close if it cannot compete [An]. A small manufacturer with only 60 workers may lack the economies of scale of large global rivals [An].\n\nOverall, the impact depends on Hillside's strategy and efficiency [Eval]. If it focuses on a niche market, emphasises quality, design and local craftsmanship, and uses imported technology to raise productivity, it can benefit from globalisation; if it competes only on price, it may struggle [Eval].",
    "explanationCn": "8 分 Discuss：利（出口市场、廉价原料/技术、规模经济）与弊（外来品牌竞争、价格与份额压力、裁员/倒闭风险）+ 结论（靠差异化/利基/效率）。结合 60 人小厂缺乏规模经济。高分词：international markets, imported components, foreign brands, market share, redundancies, niche market, differentiation。常见失分：只写国家层面的利弊，没有结合 Hillside 这个小厂。"
  },
  // =========================================================================
  // OPENCODE BATCH 2 (DeepSeek-V4.1-Flash · Syllabus-Wide High-Frequency Topics)
  // =========================================================================
  {
    "id": "bus-extra-9",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s1",
    "paperTag": "Business Sec 1 · Sole Trader vs Private Limited Company (0450)",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "Amara runs a cake-making business as a sole trader. She needs $120,000 to open a second kitchen, and a customer has recently threatened to sue the business after becoming ill. Amara keeps all the profit and makes every decision herself.",
    "questionEn": "Discuss whether Amara should change her business from a sole trader into a private limited company (Ltd).",
    "questionCn": "讨论 Amara 是否应把她的独资企业（sole trader）改制为私人有限公司（Ltd）。（8分）",
    "rubric": [
      {
        "label": "有限公司带来有限责任，个人资产受保护 [K]",
        "keywords": [
          "limited liability",
          "personal assets",
          "separate legal identity"
        ]
      },
      {
        "label": "可向投资者售股融资，资本基础扩大、更易获得银行贷款 [An]",
        "keywords": [
          "sell shares",
          "raise capital",
          "bank loans"
        ]
      },
      {
        "label": "注册、年报与会计审计等合规成本上升 [An]",
        "keywords": [
          "legal requirements",
          "annual accounts",
          "accountants"
        ]
      },
      {
        "label": "售股导致控制权稀释、利润须与新股东分红 [An]",
        "keywords": [
          "dilute control",
          "share profits",
          "dividends"
        ]
      },
      {
        "label": "结论：取决于扩张规模与风险大小 [Eval]",
        "keywords": [
          "depends",
          "overall",
          "size of the expansion"
        ]
      }
    ],
    "hint1Cn": "8 分 Discuss 要两边都写。改制的最大好处：① 有限责任（limited liability）——公司有独立法人身份，顾客起诉时只赔投入公司的钱，Amara 的个人财产（房子、存款）受保护，这对卖食品的生意尤其重要；② 可以卖股份（sell shares）筹到 12 万美元，还能提高银行贷款的可信度，而且公司不会因老板身故而消失。缺点：① 注册、年报、请会计师审计，合规成本和行政负担上升；② 股权被稀释、利润要分红给新股东、决策还要董事会同意。结论要写“取决于扩张规模和风险”——她既要大额投资又卖食品，有限责任 + 融资通常值得；若只想小规模、要绝对控制权，独资更合适。",
    "hint2En": "Keywords: limited liability / separate legal identity / personal assets protected · sell shares / raise capital / bank loans easier · legal requirements / annual accounts / accountants · dilute control / share profits as dividends · Overall, it depends on the size of the expansion and the risk involved.\nStarter: A private limited company would give Amara limited liability, which means... However, forming an Ltd also means... Overall, ...",
    "modelAnswerEn": "Changing to a private limited company (Ltd) would give Amara limited liability [K]. The company would have a separate legal identity, so if a customer sues the business, only the money invested in the company is at risk and Amara's personal assets are protected [An]. This matters because a business selling cakes faces a genuine risk of legal claims from customers who become ill [App].\n\nAn Ltd can also raise capital more easily, because it can sell shares to family, friends or other investors [K]. Amara could obtain the $120,000 for the second kitchen without borrowing everything from a bank, and a larger capital base makes bank loans easier to obtain [An]. The company also continues to exist if Amara dies or sells her stake, which gives suppliers and lenders more confidence [An].\n\nHowever, forming an Ltd brings extra legal requirements and costs [K]. Amara must register the company, publish annual accounts and pay accountants and auditors, which reduces profit while the business is still small [An].\n\nShe would also have to share ownership: selling shares to investors can dilute control, and she must share profits as dividends with the new shareholders, while major decisions may need the agreement of other directors [An].\n\nOverall, whether the change is worthwhile depends on the size of the expansion and the level of risk [Eval]. Because Amara plans a large investment and sells food, limited liability and extra capital probably justify the higher administration costs, but if she wants total control and the expansion is modest, remaining a sole trader may be better [Eval].",
    "explanationCn": "8 分 Discuss 双面结构：利——有限责任（sole trader 承担无限责任，公司只以投入资本为限）、独立法人身份、可售股融资、永续经营；弊——合规与审计成本、控制权稀释、利润分红。结论必须落到“取决于扩张规模与风险”，并回扣 Amara 要借 12 万、且卖食品有被起诉风险这一背景。常见失分：只写“公司更正式”，没有出现 limited liability / personal assets / sell shares 等得分术语。"
  },
  {
    "id": "bus-extra-10",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s3",
    "paperTag": "Business Sec 3 · Primary vs Secondary Market Research (0450)",
    "commandWord": "Explain",
    "marks": 6,
    "context": "Bloom & Bean is a small drinks company with a limited marketing budget. It plans to launch a range of plant-based milkshakes in a city where it has never traded, and the launch must happen within six weeks.",
    "questionEn": "Explain two advantages of primary market research and two advantages of secondary market research for Bloom & Bean.",
    "questionCn": "解释一手市场调研（primary market research）与二手市场调研（secondary market research）各自对 Bloom & Bean 的两项优点。（6分）",
    "rubric": [
      {
        "label": "一手调研：数据为最新且针对自身产品 [K]",
        "keywords": [
          "primary market research",
          "up to date",
          "specific information"
        ]
      },
      {
        "label": "一手调研：降低新品在陌生市场失败的风险 [An]",
        "keywords": [
          "reduces the risk",
          "exact purpose",
          "fails"
        ]
      },
      {
        "label": "二手调研：取得更快、成本更低 [K]",
        "keywords": [
          "secondary market research",
          "cheaper",
          "quicker"
        ]
      },
      {
        "label": "二手调研：掌握行业趋势、竞争者价格与销量预测 [An]",
        "keywords": [
          "market trends",
          "rival brands",
          "sales forecasts"
        ]
      }
    ],
    "hint1Cn": "把两种调研各写两个“为什么有用”。一手调研（问卷、试喝、访谈）：① 数据是全新的、专门为自己收集，能问出“本地人喜不喜欢这款植物奶昔、愿意付多少钱”，这是任何报告都没有的；② 因为目的完全对口，能显著降低在新城市上市失败的风险。二手调研（政府统计、行业报告、对手官网）：① 更便宜、更快，正好适合预算小、只有 6 周的公司；② 能看出整体市场趋势（植物基饮料在增长）和对手定价，帮助做出合理的销量预测。别把“便宜”写成一手调研的优点！",
    "hint2En": "Keywords: primary market research / up to date and specific information · collected for the exact purpose · reduces the risk that the product fails · secondary market research / cheaper and quicker · market trends / rival brands / sales forecasts.\nStarter: Primary market research is useful because... It also reduces the risk... Secondary market research, on the other hand, is cheaper and quicker, and it shows...",
    "modelAnswerEn": "Primary market research collects new data directly from Bloom & Bean's own potential customers, for example through taste tests, surveys and interviews in the city [K]. This gives the business up to date and specific information about whether local consumers like the plant-based milkshakes and what price they would pay, which no existing report can provide [An]. Because the data is collected for the exact purpose of this launch, it reduces the risk that the product fails in a market where the company has never traded [An].\n\nSecondary market research uses data that already exists, such as government statistics, trade reports and competitor websites [K]. It is much cheaper and quicker to obtain than a full programme of primary research, which suits a small firm with a limited budget and only six weeks before launch [An]. It also reveals wider market trends, such as the growth in demand for plant-based drinks and the prices charged by rival brands, which helps Bloom & Bean to set realistic sales forecasts [An].",
    "explanationCn": "6 分题按“2 个一手优点 + 2 个二手优点”各 1.5 分给分。一手的关键词是 up to date / specific / exact purpose（针对性强、降低失败风险）；二手的关键词是 cheaper / quicker / market trends / competitor data。常见失分：把“样本可能有偏差（bias）”“二手数据可能过时”写成优点；或忘记结合“预算小、只有 6 周”的背景。"
  },
  {
    "id": "bus-extra-11",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s3",
    "paperTag": "Business Sec 3 · Market Segmentation & the Marketing Mix (0450)",
    "commandWord": "Explain",
    "marks": 6,
    "context": "PureFit makes one sports drink for everybody. Its managers now want to target three groups separately: gym-goers, office workers and teenage athletes. The marketing budget is small, so every advertisement must work hard.",
    "questionEn": "Explain how market segmentation can help PureFit to plan its marketing mix (the 4Ps).",
    "questionCn": "解释市场细分（market segmentation）如何帮助 PureFit 规划其营销组合（4Ps）。（6分）",
    "rubric": [
      {
        "label": "细分依据：年龄、收入、性别、生活方式 [K]",
        "keywords": [
          "age",
          "income",
          "lifestyle"
        ]
      },
      {
        "label": "产品与定价可按细分群体差异化 [An]",
        "keywords": [
          "product",
          "price",
          "premium price"
        ]
      },
      {
        "label": "渠道与促销须匹配各细分群体的触媒习惯 [An]",
        "keywords": [
          "place",
          "promotion",
          "social media"
        ]
      },
      {
        "label": "预算更有效，提升销量与品牌忠诚度 [An]",
        "keywords": [
          "marketing budget",
          "sales",
          "loyalty"
        ]
      }
    ],
    "hint1Cn": "先把 segmentation 定义写清（按 age / income / lifestyle 等把市场分成相似需求的群体），再逐一对照 4Ps 说“因此怎么做”：Product——给健身人群做高蛋白版、给白领做低糖低卡版；Price——健身高消费群可接受溢价（premium price），学生群体需更便宜；Place——健身房、便利店、校园；Promotion——健身博主 vs 社交媒体与校园赛事。最后收一句：因为信息对得上人，小额预算浪费更少，销量和品牌忠诚度上升，而“对所有人做同一个广告”等于对谁都不打动。",
    "hint2En": "Keywords: age / income / lifestyle · product and price designed for each segment / premium price · place and promotion / social media / gyms · marketing budget used efficiently · higher sales and brand loyalty.\nStarter: Market segmentation means dividing the market into groups with similar characteristics such as... This helps PureFit with product and price because... It also helps with place and promotion because...",
    "modelAnswerEn": "Market segmentation means dividing a market into groups of consumers with similar characteristics, such as age, income, gender and lifestyle [K]. PureFit's three groups are very different: gym-goers, office workers and teenage athletes [App].\n\nSegmentation guides product and price decisions [K]. PureFit can design a high-protein drink for gym-goers who are willing to pay a premium price, and a cheaper low-sugar bottle for office workers who check the calorie content, so each product suits the needs of its segment [An].\n\nIt also guides place and promotion [K]. Gym-goers can be reached through gyms and fitness influencers, while teenage athletes are better reached through social media and school sports clubs, so each channel matches where that segment actually buys [An].\n\nBecause the message fits the audience, the small marketing budget is used more efficiently, and sales and brand loyalty are likely to rise, whereas one mass campaign would appeal to nobody in particular [An].",
    "explanationCn": "本题考“细分 → 4Ps”的因果链，不是背 4P 定义。得分结构：定义 + 细分依据（1–2 分），Product/Price 差异化（1–2 分），Place/Promotion 匹配（1–2 分），预算效率与销量/忠诚（1 分）。高分词：segment, premium price, channel, brand loyalty。常见失分：只写 4P 名称而不解释“为什么这样设计”，或漏掉题干的“预算小”。"
  },
  {
    "id": "bus-extra-12",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s4",
    "paperTag": "Business Sec 4 · Batch vs Flow Production & Lean Production (0450)",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "FurniCraft makes wooden chairs in batches of 200. A large retailer has offered a long contract for one standard chair design, but the current system takes three weeks per batch, holds six weeks of raw materials and produces 5% faulty chairs.",
    "questionEn": "Discuss whether FurniCraft should change from batch production to flow production and introduce lean production, including just-in-time (JIT) stock control.",
    "questionCn": "讨论 FurniCraft 是否应从批量生产（batch production）改为流水线生产（flow production），并引入包括准时制（JIT）在内的精益生产（lean production）。（8分）",
    "rubric": [
      {
        "label": "流水线生产可提高产量、专业化并获规模经济、降低单位成本 [K]",
        "keywords": [
          "flow production",
          "economies of scale",
          "lower unit costs"
        ]
      },
      {
        "label": "流水线设备资本投入大，且柔性差、只适合标准化产品 [An]",
        "keywords": [
          "capital cost",
          "inflexible",
          "standardised"
        ]
      },
      {
        "label": "JIT 减少库存与仓储，释放现金、减少损坏与过时 [K]",
        "keywords": [
          "just in time",
          "stock",
          "warehouse"
        ]
      },
      {
        "label": "JIT 依赖可靠供应商，送货延误会导致停产与违约 [An]",
        "keywords": [
          "reliable suppliers",
          "production stops",
          "deadlines"
        ]
      },
      {
        "label": "结论：取决于订单量是否大而稳定、供应是否可靠 [Eval]",
        "keywords": [
          "depends",
          "overall",
          "variety"
        ]
      }
    ],
    "hint1Cn": "8 分 Discuss：先说 flow 的好处（大订单 + 单一标准款 → 连续生产、专业化、机器化 → economies of scale → 单位成本下降、品质一致，正好满足大零售商）；再写代价（设备与产线改造是巨额 capital cost，产线 inflexible，只适合 standardised 产品，将来接小批量定制单会很困难）。Lean/JIT 好处：按需进货，库存与仓储大减，现金释放、损坏和过时减少、次品可快速追溯；风险：极度依赖可靠供应商，一次迟到就 production stops，赶不上零售商 deadline 丢合同。结论：取决于订单量是否大且稳定、供应商是否可靠。",
    "hint2En": "Keywords: flow production / economies of scale / lower unit costs · capital cost / inflexible / standardised design · just in time / less stock / warehouse space / less waste · reliable suppliers / production stops / deadlines · Overall, it depends on whether demand is large and stable and on supplier reliability.\nStarter: Flow production could benefit FurniCraft because... However, it also has disadvantages such as... Lean production and JIT would... Overall, ...",
    "modelAnswerEn": "Flow production means producing continuously on a line, with each chair passing through the same sequence of operations [K]. For a standard chair ordered in large volumes by a retailer, this could raise output, allow specialisation and the use of machinery, and create economies of scale that give lower unit costs [An]. It would also produce consistent quality, which is exactly what a large retailer demands [An].\n\nHowever, flow production is expensive to set up, because it needs specialised machinery and a reorganisation of the factory layout, which is a large capital cost [K]. The line is also inflexible: it is efficient for one standardised design, so FurniCraft would struggle to switch to small orders or customised chairs later [An].\n\nLean production, including just in time (JIT), aims to reduce waste by buying materials only as they are needed, so FurniCraft would hold far less stock and free up cash and warehouse space [K]. Less inventory also means less damage and less risk of obsolete stock, and defects can be traced and corrected more quickly [An].\n\nThe danger of JIT is that it relies heavily on reliable suppliers [K]. If a delivery is late, production stops, and FurniCraft may miss the retailer's deadlines and lose the contract [An].\n\nOverall, the change depends on whether demand is large and stable enough to justify the investment, and on how reliable its suppliers are [Eval]. If the retailer contract guarantees high volume, flow production with JIT is likely to cut costs; if demand is uncertain or customers want variety, batch production may be safer [Eval].",
    "explanationCn": "运营板块最经典的 8 分题：flow 利（规模经济、单位成本降、品质一致）弊（资本投入、inflexible、只适合标准品）；JIT 利（库存与仓储降、现金释放、减少损坏/过时）弊（依赖供应商、停产风险）。结论必须写“取决于订单量是否大而稳定 + 供应商可靠性”。高分词：economies of scale, lower unit costs, inflexible, standardised, reliable suppliers, production stops。常见失分：只写 flow 的好处，忘记 JIT 的风险，或结论只说“我觉得应该改”。"
  },
  {
    "id": "bus-extra-13",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s5",
    "paperTag": "Business Sec 5 · Cash Flow Forecast & Correcting a Deficit (0450)",
    "commandWord": "Calculate",
    "marks": 6,
    "context": "Dee's Deli has an opening cash balance of $6,000 on 1 May. Forecasts for May show cash inflows of $42,000 and cash outflows of $51,000. In June, inflows are expected to be $52,000 and outflows $53,000, including $9,000 for a delivery van.",
    "questionEn": "Calculate the closing cash balance for May and the forecast closing balance for June, and explain two ways Dee could solve the forecast cash flow problem.",
    "questionCn": "计算 5 月的期末现金余额与 6 月的预测期末余额，并解释 Dee 可用来解决预测现金流问题的两种方法。（6分）",
    "rubric": [
      {
        "label": "正确列出 5 月计算：6000 + 42000 − 51000 [K]",
        "keywords": [
          "opening balance",
          "cash inflows",
          "cash outflows"
        ]
      },
      {
        "label": "5 月期末为负数（−$3,000），即出现赤字 [An]",
        "keywords": [
          "negative",
          "deficit",
          "closing balance"
        ]
      },
      {
        "label": "6 月预测期末进一步降至 −$4,000 [An]",
        "keywords": [
          "june",
          "forecast",
          "falls"
        ]
      },
      {
        "label": "解决赤字：银行透支、延长赊账期、推迟购车或注入资本 [Eval]",
        "keywords": [
          "bank overdraft",
          "trade credit",
          "delay"
        ]
      }
    ],
    "hint1Cn": "公式只有一条：期末余额 = 期初余额 + 流入 − 流出。5 月：6,000 + 42,000 − 51,000 = −3,000（负数 = 赤字 deficit！）。6 月：期初就是 −3,000，流入 52,000，流出 53,000（含 9,000 买车），−3,000 + 52,000 − 53,000 = −4,000。解决赤字四选二：① 银行透支（bank overdraft）；② 与供应商谈更长赊账期（trade credit）或催收应收账款；③ 推迟/租赁那辆货车（delay / lease）；④ 老板追加资本或贷款。写的时候一定要说清“为什么能补上 4,000 的缺口”。",
    "hint2En": "Formula: closing balance = opening balance + cash inflows − cash outflows.\nMay: 6,000 + 42,000 − 51,000 = −3,000 (a deficit).\nJune: −3,000 + 52,000 − 53,000 = −4,000.\nSolutions: bank overdraft · longer trade credit from suppliers · delay the van purchase (or lease it) · extra owner's capital.\nStarter: The May closing balance is... because... This creates a deficit, and in June the forecast... Two ways to solve it are...",
    "modelAnswerEn": "May: closing balance = opening balance of $6,000 + cash inflows of $42,000 − cash outflows of $51,000 = −$3,000. The May closing balance is negative, so the business has a deficit and could not pay all its bills without extra finance [An].\n\nJune: the opening balance is −$3,000, cash inflows are $52,000 and cash outflows are $53,000 (operating payments plus the $9,000 van), so the June forecast closing balance falls further to −$4,000 [An].\n\nTwo ways to solve the deficit. First, Dee could arrange a bank overdraft, which allows the business to spend more than its current account holds and covers the −$4,000 gap in the short term [K]. Second, she could negotiate longer trade credit from suppliers or delay the van purchase, so that cash outflows happen after the summer sales revenue arrives [An]. Injecting extra owner's capital or chasing debtors to collect cash sooner would also remove the deficit [Eval].",
    "explanationCn": "现金流计算是 Paper 1 高频送分题，但两极分化严重。三个易错点：① 6 月的期初是 5 月的期末（−3,000），不从 0 开始；② 买货车的 9,000 已包含在 53,000 里，不能重复扣；③ 负余额要明确写 deficit / negative closing balance。解决赤字必须给出具体可操作方案（bank overdraft、trade credit、delay purchase、owner's capital），并说明它如何填补 4,000 的缺口。"
  },
  {
    "id": "bus-extra-14",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s5",
    "paperTag": "Business Sec 5 · Internal vs External Sources of Finance (0450)",
    "commandWord": "Explain",
    "marks": 6,
    "context": "Ridge Cycles is a private limited company that needs $200,000 for a new assembly line. It has $70,000 of retained profit and an old machine worth about $25,000 that is no longer used. A bank has offered a nine-year loan at 9% interest. The owners do not want to lose control of the company.",
    "questionEn": "Explain two internal and two external sources of finance Ridge Cycles could use, and outline one drawback of each.",
    "questionCn": "解释 Ridge Cycles 可用的两种内部融资与两种外部融资来源，并分别指出每种的缺点。（6分）",
    "rubric": [
      {
        "label": "内部：留存利润，无利息、不稀释股权，但金额有限 [K]",
        "keywords": [
          "retained profit",
          "interest",
          "dilute ownership"
        ]
      },
      {
        "label": "内部：出售闲置旧机器换取现金，但可能贬值或削弱产能 [An]",
        "keywords": [
          "old machine",
          "cash",
          "capacity"
        ]
      },
      {
        "label": "外部：银行贷款提供固定金额与期限，但利息成为固定成本 [An]",
        "keywords": [
          "bank loan",
          "fixed",
          "interest"
        ]
      },
      {
        "label": "外部：发行股份无需偿还，但控制权与分红被稀释 [An]",
        "keywords": [
          "shares",
          "control",
          "dividends"
        ]
      }
    ],
    "hint1Cn": "先分类再举例：内部 = 来自企业自身（留存利润 retained profit、出售资产 sale of assets、减少库存/更严的赊账管理）；外部 = 来自企业之外（银行贷款、发行股份、租赁、透支、政府补助、风险投资）。每个来源必须配一个缺点：留存利润“不要利息但只有 7 万、留着应急的钱变少”；卖旧机器“换现金快但可能卖不到 2.5 万、且新线延期就没产能”；银行贷款“期限固定易预算，但 9% 利息是固定成本，淡季也要还”；发股“不用还，但会稀释控制权和分红”——注意题干说老板不想失去控制权，这正是发股的致命缺点。",
    "hint2En": "Keywords: internal sources / retained profit / no interest / does not dilute ownership · sale of an unused asset such as the old machine / cash / reduces capacity · external sources / bank loan / fixed sum / interest is a fixed cost · issue shares / no repayment / control and dividends are diluted.\nStarter: An internal source is retained profit, which... Its drawback is... An external source is a bank loan, which...",
    "modelAnswerEn": "Internal sources come from inside the business. Ridge Cycles could use retained profit: the $70,000 of profit kept in the business is available immediately, needs no interest and does not dilute ownership [K]. The drawback is that $70,000 covers only part of the $200,000 needed, and spending it leaves a smaller buffer for unexpected costs [An].\n\nIt could also sell the old machine for about $25,000, which turns an unused asset into cash with no repayment obligation [K]. However, the machine may raise less than expected, and selling it could reduce capacity if the new line is delayed [An].\n\nExternal sources come from outside. A bank loan of the remaining amount provides a fixed sum repayable over nine years, which makes budgeting easier [K]. The drawback is that interest at 9% becomes a fixed cost that must be paid even when sales fall, and the bank may demand security over the company's assets [An].\n\nThe company could also issue shares, which raises capital with no obligation to repay it [An]. However, new shareholders would share future dividends and could outvote the original owners, so control is diluted, which is a serious drawback because the owners want to keep control [Eval].",
    "explanationCn": "6 分题按“内部 2 个 + 外部 2 个，各带缺点”给分。内部：retained profit、sale of assets、更好的营运资金管理；外部：bank loan、share issue、leasing、overdraft、government grant。高分点在于把缺点与题干条件挂钩——只有 7 万留存利润（不够 20 万）、老板不愿失去控制（所以发股最不合适）。常见失分：把“利润”当外部融资，或只列来源不写 drawback。"
  },
  {
    "id": "bus-extra-15",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s4",
    "paperTag": "Business Sec 4 · Location Decisions (0450)",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "NordFresh makes frozen ready meals and wants to build a new factory. Site A is on an industrial estate near the city centre, close to supermarkets but with expensive land and heavy traffic. Site B is a rural site 60 km away, with cheap land and a government grant, but poor road access and few skilled workers nearby.",
    "questionEn": "Discuss which site NordFresh should choose for its new factory.",
    "questionCn": "讨论 NordFresh 应选择 A（市中心工业区）还是 B（60 公里外乡村地块）作为新工厂选址。（8分）",
    "rubric": [
      {
        "label": "靠近市场可降低运输成本、加快配送 [K]",
        "keywords": [
          "customers",
          "transport costs",
          "delivery"
        ]
      },
      {
        "label": "乡村地价低、有政府补助，降低初始资本成本 [An]",
        "keywords": [
          "cheap land",
          "government grant",
          "capital cost"
        ]
      },
      {
        "label": "劳动力供给与技能差异影响招聘与工资 [An]",
        "keywords": [
          "skilled workers",
          "recruit",
          "rural site"
        ]
      },
      {
        "label": "交通基础设施与冷冻食品变质风险 [An]",
        "keywords": [
          "motorway",
          "infrastructure",
          "spoilage"
        ]
      },
      {
        "label": "结论：取决于运输成本与土地/劳动力成本的权衡 [Eval]",
        "keywords": [
          "depends",
          "overall",
          "perishable"
        ]
      }
    ],
    "hint1Cn": "选址题永远围绕“成本 vs 收入”与“产品特性”。Site A 优点：贴近 customers，冷冻即食餐体积大、易化冻，短距离配送省 transport costs、响应超市订单快；缺点：地价贵、拥堵导致延误。Site B 优点：cheap land + government grant，降低 capital cost、改善现金流；缺点：缺 skilled workers（要更高工资或开班车）、road access 差（缺 motorway，fuel 与 spoilage 上升）。结论：因为产品是 bulky and perishable，靠近客户 + 可靠运输通常压过便宜地价，除非补助足够修路和班车。",
    "hint2En": "Keywords: close to customers / lower transport costs / quick delivery · cheap land / government grant / lower capital cost · skilled workers / difficult to recruit in a rural site · motorway access / infrastructure / spoilage of frozen food · Overall, it depends on the balance between transport costs and land and labour costs.\nStarter: Site A would be attractive because... However, ... Site B offers... Overall, I think... because...",
    "modelAnswerEn": "Location decisions balance costs against revenues and the needs of the product [K]. Site A is close to NordFresh's customers, which matters for a frozen food business because short delivery distances reduce transport costs and allow quick responses to supermarket orders [An].\n\nHowever, land on an industrial estate near the centre is expensive, and congestion can delay deliveries, which is a serious risk for frozen goods [An]. Site B offers cheap land and a government grant, which lowers the initial capital cost and improves cash flow during the building phase [K].\n\nLabour is the second key factor [K]. The city has a larger pool of skilled workers, so NordFresh can recruit maintenance engineers and production staff easily, whereas a rural site 60 km away may struggle to attract skilled workers and may need to pay higher wages or run a staff bus [An].\n\nInfrastructure also matters [K]. Site B needs good motorway access to bring in packaging and to distribute frozen meals before they thaw; if the roads are poor, fuel costs and spoilage rise and customers receive late deliveries [An].\n\nOverall, the choice depends on whether transport costs or land and labour costs are more important for this product [Eval]. Because frozen ready meals are bulky and perishable, being near customers and having reliable transport probably outweigh a cheap rural site, unless the grant is large enough to fund a new access road and staff transport [Eval].",
    "explanationCn": "选址 8 分题四类因素：市场（proximity to customers, transport costs）、成本（land, labour, energy）、劳动力（availability, skills, wage levels）、基础设施与政府（motorway, grant, planning rules）。本题的“题眼”是产品特性——冷冻即食餐 bulky + perishable，因此运输与时效权重更高。结论要明确站队并给条件（除非补助足够修路/班车）。常见失分：只罗列因素不比较，或忽略 spoilage 这一行业特定风险。"
  },
  {
    "id": "bus-extra-16",
    "category": "business-extra",
    "subject": "business",
    "relatedNoteId": "bus-s6",
    "paperTag": "Business Sec 6 · Exchange Rate Appreciation & Exporters (0450)",
    "commandWord": "Explain",
    "marks": 6,
    "context": "Kite Textiles is based in Country K and exports 70% of its output to the United States. All export contracts are priced in US dollars. Country K's currency has appreciated by 15% against the dollar.",
    "questionEn": "Explain how an appreciation of Country K's currency could affect Kite Textiles, an exporting business.",
    "questionCn": "解释本币升值（appreciation，SPICED）可能如何影响出口企业 Kite Textiles。（6分）",
    "rubric": [
      {
        "label": "定义升值：本币更值钱，可换更多外币 [K]",
        "keywords": [
          "appreciation",
          "rises in value",
          "buys more"
        ]
      },
      {
        "label": "出口报价变贵，价格竞争力下降、出口量减少 [An]",
        "keywords": [
          "more expensive",
          "price competitiveness",
          "exports"
        ]
      },
      {
        "label": "换回本币的收入与利润下降，或被迫裁员 [An]",
        "keywords": [
          "revenue",
          "profit",
          "redundancies"
        ]
      },
      {
        "label": "应对与前提：降成本、转内销、提升品质，取决于需求弹性 [Eval]",
        "keywords": [
          "reduce costs",
          "domestic market",
          "price elasticity"
        ]
      }
    ],
    "hint1Cn": "先写定义：appreciation = 本币升值，一单位本币能换更多美元。再用 SPICED 反推对出口商的影响：Strong currency → Imports Cheaper、Exports Dearer。所以 Kite 以美元报价的纺织品对外国买家变贵 → 价格竞争力下降 → 出口量减少；同时同样的美元收入换回本币变少 → revenue 与 profit 下降（70% 靠出口，冲击巨大）→ 可能削减成本甚至裁员。应对：压缩成本吸收涨价、提升设计品质让买家接受高价、转攻国内市场；严重程度取决于外国买家对价格的敏感度（price elasticity of demand）。",
    "hint2En": "Keywords: appreciation / currency rises in value / buys more foreign currency · exports become more expensive abroad / lower price competitiveness / export volume falls · dollar revenue converts into less home currency / revenue and profit fall / redundancies · reduce costs / target the domestic market / improve quality / depends on price elasticity of demand.\nStarter: An appreciation means... As a result, Kite Textiles' exports become... Its revenue and profit... To respond, the business could...",
    "modelAnswerEn": "An appreciation means Country K's currency rises in value, so one unit of Country K's money buys more dollars than before, while each dollar of export revenue converts into fewer units of the home currency [K].\n\nBecause Kite Textiles prices its contracts in dollars, its textiles become more expensive for American buyers unless it accepts a lower dollar price [An]. Higher prices reduce price competitiveness against local US producers and against rivals from countries whose currencies have not appreciated, so the volume of exports is likely to fall [An].\n\nThe firm's dollar revenue, converted back into the home currency, is also worth less, so revenue and profit fall even if the same quantity is sold; with 70% of output exported, the impact on profit is large and may force redundancies [An].\n\nTo respond, Kite Textiles could reduce costs to absorb the price rise, improve design and quality so buyers accept a higher price, or sell more in the domestic market [Eval]. The severity depends on the price elasticity of demand for its products: if foreign buyers are price sensitive, the fall in export sales will be large [Eval].",
    "explanationCn": "SPICED 是必背口诀：Strong currency → imports cheaper, exports dearer。对出口企业（本题 70% 外销、以美元计价）是双重打击：① 出口报价上升、竞争力下降；② 美元收入换算回本币缩水，利润直接受损。高分还要写应对策略（降成本、差异化、转内销）与前提条件（PED 是否富有弹性）。常见失分：把 appreciation 写成“出口变便宜”（那是 depreciation），或忘记“以美元报价”这个关键设定。"
  },
  {
    "id": "econ-q17",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s1",
    "paperTag": "Economics Sec 1 · Factors of Production (CELL) & Labour Mobility",
    "commandWord": "Explain",
    "marks": 6,
    "context": "Country E is building a new port. It has unemployed construction workers, foreign investment in cranes and machinery, newly cleared land beside the sea, and an entrepreneur who is organising the project.",
    "questionEn": "Explain the four factors of production and why the mobility of labour matters for a country such as Country E.",
    "questionCn": "解释四种生产要素（factors of production），并说明劳动力流动性（mobility of labour）对 E 国这样的国家为何重要。（6分）",
    "rubric": [
      {
        "label": "四大要素：土地、劳动力、资本、企业家才能 [K]",
        "keywords": [
          "land",
          "labour",
          "capital",
          "enterprise"
        ]
      },
      {
        "label": "各要素报酬：地租、工资、利息、利润 [An]",
        "keywords": [
          "rent",
          "wages",
          "interest",
          "profit"
        ]
      },
      {
        "label": "流动类型：职业流动与地理流动 [An]",
        "keywords": [
          "occupational mobility",
          "geographical mobility",
          "skills"
        ]
      },
      {
        "label": "流动重要：减少结构性失业、重新配置资源、提高生产率 [Eval]",
        "keywords": [
          "structural unemployment",
          "reallocate",
          "productivity"
        ]
      }
    ],
    "hint1Cn": "CELL 四要素一个都不能少：Land（一切自然资源，含海域与清理好的土地）、Labour（人力劳动）、Capital（人造的生产工具：起重机、厂房、机器）、Enterprise（承担风险、组织其他三要素的企业家）。报酬对应 rent / wages / interest / profit。流动性分两种：occupational mobility（跨职业，如建筑工人培训后操作港口机械）与 geographical mobility（跨地区，搬到有岗位的地方）。重要性：劳动力不能流动 → 岗位空缺与失业并存 = structural unemployment；能流动和再培训 → 资源 reallocate 到新港口、productivity 提升，外资才不浪费。",
    "hint2En": "Keywords: land / labour / capital / enterprise · rent / wages / interest / profit · occupational mobility / geographical mobility / retraining · structural unemployment / reallocate resources / productivity.\nStarter: The four factors of production are... Each factor earns a reward: land earns rent, ... Labour mobility is important because...",
    "modelAnswerEn": "The four factors of production are land, labour, capital and enterprise [K]. Land covers all natural resources, including the cleared site and the sea used by the port; labour is the human effort of the construction workers; capital means the cranes, machinery and buildings made to produce other goods; and enterprise is the entrepreneur who takes the risk and organises the other three factors [An].\n\nEach factor earns a reward: land earns rent, labour earns wages, capital earns interest and enterprise earns profit [An].\n\nLabour mobility is the ability of workers to move between jobs and places [K]. Occupational mobility means workers can acquire new skills, for example an unemployed construction worker retraining to operate port machinery; geographical mobility means workers can move to where the jobs are, near the new port [An].\n\nMobility matters because immobile labour causes structural unemployment while vacancies remain unfilled [An]. If workers can move and retrain, Country E can reallocate its labour to the new port, raise productivity and use the foreign investment efficiently instead of leaving workers idle [Eval].",
    "explanationCn": "CELL 四要素 + 四种报酬是 2 分保底点，务必写全且不混淆（capital 是“人造的生产工具”，不是钱！）。流动性分 occupational 与 geographical，两类都要举例。高分落点：不流动 → structural unemployment 与空缺并存；能流动 → reallocate resources、提高 productivity、让 FDI 真正发挥作用。常见失分：把 enterprise 写成“管理”，或把 money 当 capital。"
  },
  {
    "id": "econ-q18",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s2",
    "paperTag": "Economics Sec 2 · Supply & Demand Equilibrium Shifts",
    "commandWord": "Analyse",
    "marks": 6,
    "context": "In the market for electric cars, the government gives a subsidy to producers, battery prices fall, average household incomes rise, and a new tax is placed on petrol cars.",
    "questionEn": "Analyse the effect of these changes on the equilibrium price and quantity of electric cars.",
    "questionCn": "分析上述变化对电动汽车均衡价格（equilibrium price）与均衡数量（equilibrium quantity）的影响。（6分）",
    "rubric": [
      {
        "label": "补贴与电池降价降低成本，供给曲线右移 [K]",
        "keywords": [
          "subsidy",
          "cost of production",
          "supply curve shifts to the right"
        ]
      },
      {
        "label": "收入上升与汽油车变贵使需求右移 [An]",
        "keywords": [
          "incomes",
          "substitute",
          "shifts to the right"
        ]
      },
      {
        "label": "均衡数量必然上升，价格方向不确定 [An]",
        "keywords": [
          "equilibrium quantity",
          "rises",
          "ambiguous"
        ]
      },
      {
        "label": "短缺/过剩调整使市场出清，最终取决于移动幅度 [Eval]",
        "keywords": [
          "surplus",
          "shortage",
          "market clears"
        ]
      }
    ],
    "hint1Cn": "四个事件先分供需：补贴 + 电池降价 = 生产成本下降 → 供给曲线右移；收入上升（正常品）+ 汽油车被征税（替代品变贵）→ 需求曲线右移。两条都右移时：均衡数量一定上升；均衡价格方向 ambiguous（供给效应压低价格、需求效应推高价格），要看哪个移动幅度更大。再补机制：旧价格下出现 surplus 会压低价格，出现 shortage 会推高价格，最终 market clears。能写出“数量确定、价格不确定”就是本题的满分关键。",
    "hint2En": "Keywords: subsidy and cheaper batteries lower the cost of production / supply curve shifts to the right · higher incomes and a tax on a substitute shift the demand curve to the right · equilibrium quantity rises / the effect on price is ambiguous · surplus / shortage / the market clears.\nStarter: The subsidy and cheaper batteries mean that... so supply shifts... At the same time, higher incomes and the tax on petrol cars mean that demand shifts... Therefore the equilibrium quantity will... but the price...",
    "modelAnswerEn": "A subsidy to producers lowers their cost of production, and cheaper batteries do the same, so the supply curve shifts to the right [K]. At every price, firms are willing to supply more electric cars [An].\n\nHigher household incomes increase demand because electric cars are a normal good, and a tax on petrol cars makes a close substitute more expensive, so the demand curve also shifts to the right [An].\n\nThe effect on equilibrium quantity is clear: both shifts raise quantity, so the equilibrium quantity of electric cars rises [An]. The effect on price is ambiguous, because the supply shift pushes price down while the demand shift pushes it up, so the outcome depends on which shift is larger [An].\n\nIf supply rises more than demand, a surplus at the old price pushes the equilibrium price down; if demand rises more, a shortage pushes it up, and the market clears at a higher price but still with a larger quantity [Eval].",
    "explanationCn": "供需平移题的满分逻辑：先分别判断每条曲线方向（供给右移、需求右移），再分结果——数量 both increase → 一定上升；价格 one pushes down, one pushes up → ambiguous，取决于幅度。能主动写出 surplus/shortage 的调整过程是高分标志。常见失分：只说“价格上升”（漏掉供给右移的相反作用），或把补贴说成“需求增加”。"
  },
  {
    "id": "econ-q19",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s2",
    "paperTag": "Economics Sec 2 · Price Elasticity of Supply (PES)",
    "commandWord": "Calculate",
    "marks": 6,
    "context": "The price of a crate of oranges rises from $20 to $25, and farmers increase the quantity supplied from 400 to 500 crates per week. Orange trees take several years to grow, but farmers already hold some crates in storage.",
    "questionEn": "Calculate the price elasticity of supply (PES) of oranges and explain two factors that affect it.",
    "questionCn": "计算橙子的供给价格弹性（PES），并解释影响该弹性的两个因素。（6分）",
    "rubric": [
      {
        "label": "写出 PES 公式：供给量变动百分比 ÷ 价格变动百分比 [K]",
        "keywords": [
          "percentage change",
          "quantity supplied",
          "price"
        ]
      },
      {
        "label": "正确算出 PES = 1（单位弹性）[An]",
        "keywords": [
          "unit elastic",
          "quantity supplied rises",
          "same percentage"
        ]
      },
      {
        "label": "时间：短期无法扩种、供给缺乏弹性，长期更有弹性 [An]",
        "keywords": [
          "time",
          "inelastic",
          "short run"
        ]
      },
      {
        "label": "闲置产能与储存能力提高供给弹性 [Eval]",
        "keywords": [
          "spare capacity",
          "storage",
          "in the long run"
        ]
      }
    ],
    "hint1Cn": "PES 公式与 PED 一样，只是把“需求量”换成“供给量”：PES = %ΔQs ÷ %ΔP。%ΔQs = 100/400 = 25%；%ΔP = 5/20 = 25%；所以 PES = 1（unit elastic，供给量按同比例增长）。影响因素记住四个：① 时间（最关键：橙树要几年才结果，短期 inelastic、长期 elastic）；② 闲置产能（有仓库、有未用土地 → 能快速增产 → 更有弹性）；③ 储存难度（易腐品难储存 → 弹性低）；④ 生产要素转移的难易。",
    "hint2En": "PES = % change in quantity supplied / % change in price = (100/400) / (5/20) = 25% / 25% = 1 (unit elastic).\nFactors: time (short run / long run) · spare capacity · ability to store the product · mobility of factors of production.\nStarter: The PES is calculated as... Because the value is 1, supply is... One factor affecting PES is time, because...",
    "modelAnswerEn": "PES = percentage change in quantity supplied / percentage change in price [K].\n\nThe percentage change in quantity supplied is 100 / 400 = 25%, and the percentage change in price is $5 / $20 = 25%, so PES = 25% / 25% = 1 [An]. Supply is therefore unit elastic, because quantity supplied rises by the same percentage as price [An].\n\nTime is the main influence [K]. In the short run farmers cannot plant new trees, so supply is inelastic; only after several years, when new trees bear fruit, can output respond fully, making supply more elastic in the long run [An].\n\nSpare capacity and storage also matter [K]. If farmers hold surplus crates in storage or have unused land, they can increase quantity supplied quickly and PES is higher; if every tree is already fully used, extra demand only pushes the price up [An].",
    "explanationCn": "计算部分：%ΔQs = (500−400)/400 = 25%，%ΔP = (25−20)/20 = 25%，PES = 1，属 unit elastic（注意 PES 恒为正，不带负号）。解释部分最关键的是 time：橙树需数年才能结果，短期供给刚性强、长期弹性大；其次是闲置产能与储存能力。常见失分：把 PES 与 PED 公式混用，或只写“价格变了量也变了”而没有弹性术语。"
  },
  {
    "id": "econ-q20",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s2",
    "paperTag": "Economics Sec 2 · Public Goods, Merit Goods & Market Failure",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "Country F relies mainly on free markets to provide street lighting, flood defences, museums and vaccinations. Some rural areas still have no street lighting, and vaccination rates are falling.",
    "questionEn": "Discuss why public goods and merit goods may be underprovided in a free market, and whether government provision is the best solution.",
    "questionCn": "讨论公共物品（public goods）与优效品（merit goods）在自由市场中为何供给不足，以及政府提供是否是最佳解决方案。（8分）",
    "rubric": [
      {
        "label": "公共物品非排他、非竞争，必然出现搭便车 [K]",
        "keywords": [
          "non-excludable",
          "non-rival",
          "free rider"
        ]
      },
      {
        "label": "优效品因信息不完全与正外部性而消费不足 [An]",
        "keywords": [
          "merit goods",
          "imperfect information",
          "positive externalities"
        ]
      },
      {
        "label": "政府以税收提供公共物品、补贴优效品可提升消费至社会最优 [An]",
        "keywords": [
          "tax revenue",
          "subsidise",
          "socially optimal"
        ]
      },
      {
        "label": "政府失灵：效率低、决策失误、机会成本高 [An]",
        "keywords": [
          "inefficient",
          "opportunity cost",
          "government failure"
        ]
      },
      {
        "label": "结论：视物品性质而定，混合经济中多种手段并用 [Eval]",
        "keywords": [
          "depends",
          "overall",
          "mixed economy"
        ]
      }
    ],
    "hint1Cn": "先分两类物品。Public goods：non-excludable（无法排除不付费者）+ non-rival（一人使用不影响他人）→ 私人企业收不到钱，人人想做 free rider → 市场完全不供给（如路灯、防洪）。Merit goods：其实可以被收费，但消费者 imperfect information、且消费带来 positive externalities（接种疫苗保护他人）→ 消费低于社会最优量。政府方案：用 tax revenue 提供公共物品，用 subsidise / 宣传 / 强制接种提升优效品消费。反驳：government failure——国企低效率、项目选错、机会成本（建博物馆的钱不能建医院）。结论：纯公共物品必须政府提供，优效品更适合补贴 + 宣传 + 监管的混合经济组合。",
    "hint2En": "Keywords: non-excludable / non-rival / free rider problem · merit goods / imperfect information / positive externalities · provided from tax revenue / subsidise merit goods / socially optimal quantity · inefficient state provision / opportunity cost / government failure · Overall, it depends on the type of good, and a mixed economy usually works best.\nStarter: Public goods such as street lighting are not provided by the market because... Merit goods such as vaccinations are underprovided because... However, government provision may not be efficient because... Overall, ...",
    "modelAnswerEn": "A public good is non-excludable and non-rival: once street lighting is provided, nobody can be stopped from using it, and one person's use does not reduce another's [K]. Private firms cannot charge a price, and each consumer hopes to be a free rider, so no firm produces it and the market fails completely [An].\n\nMerit goods such as vaccinations and museums are underprovided because consumers have imperfect information about their benefits, and consumption creates positive externalities that the buyer does not take into account [An]. Producers therefore supply less than the socially optimal quantity, which is why rural areas may have no street lighting and vaccination rates fall [An].\n\nGovernment provision can correct this [K]. Because public goods would not be supplied at all, the government must fund them from tax revenue, and it can subsidise merit goods so that price falls and consumption rises towards the socially optimal level [An].\n\nHowever, government provision is not automatically efficient [K]. State monopolies may be inefficient, projects may be poorly chosen, and the spending has an opportunity cost: money spent on a museum cannot be spent on hospitals, which is government failure [An].\n\nOverall, the best solution depends on the good [Eval]. Pure public goods such as street lighting and flood defences are best provided by the government, while merit goods are often better encouraged through subsidies, information campaigns and regulation in a mixed economy rather than by full state ownership [Eval].",
    "explanationCn": "8 分 Discuss 的两条主线：① 市场失灵机理（public goods 的 non-excludable + non-rival → free rider；merit goods 的 imperfect information + positive externalities）；② 政府干预的收益（tax revenue 提供、subsidise 提升到 socially optimal）与代价（inefficient、opportunity cost、government failure）。结论要分类：纯公共物品政府提供，优效品用补贴/宣传/监管的混合手段。常见失分：把 merit goods 与 public goods 混为一谈，或只写政府好处。"
  },
  {
    "id": "econ-q21",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s3",
    "paperTag": "Economics Sec 3 · Central Bank vs Commercial Bank",
    "commandWord": "Explain",
    "marks": 6,
    "context": "Country G has one central bank and several commercial banks. The central bank has just raised interest rates, while the commercial banks continue to accept deposits and lend to households and firms.",
    "questionEn": "Explain the difference between the functions of a central bank and those of a commercial bank.",
    "questionCn": "解释中央银行（central bank）与商业银行（commercial bank）职能的区别。（6分）",
    "rubric": [
      {
        "label": "央行：发行货币、制定货币政策、监管银行体系 [K]",
        "keywords": [
          "central bank",
          "monetary policy",
          "supervises"
        ]
      },
      {
        "label": "央行：最后贷款人、管理外汇储备与汇率 [An]",
        "keywords": [
          "lender of last resort",
          "foreign exchange reserves",
          "exchange rate"
        ]
      },
      {
        "label": "商业银行：吸收存款、发放贷款、经营支付系统 [An]",
        "keywords": [
          "deposits",
          "loans",
          "payments system"
        ]
      },
      {
        "label": "目标差异：公共利益与稳定 vs 利润最大化 [Eval]",
        "keywords": [
          "profit",
          "public interest",
          "inflation"
        ]
      }
    ],
    "hint1Cn": "按“身份 + 职能 + 目标”三层对照。央行是政府的银行、银行的银行：发行钞票硬币、以利率实施 monetary policy、监管商业银行稳健经营、作为 lender of last resort 在危机时提供流动性、管理 foreign exchange reserves 与汇率。商业银行面向居民与企业：吸收 deposits、发放 loans 与房贷、运营 payments system（转账、刷卡），收入来自存贷利差。目标差异是关键得分点：央行追求物价稳定、金融稳定与 public interest；商业银行追求 profit，风险高的客户就不借。",
    "hint2En": "Keywords: central bank / issues notes and coins / monetary policy / supervises banks · lender of last resort / foreign exchange reserves / exchange rate · commercial bank / deposits / loans / payments system · profit versus public interest / controlling inflation.\nStarter: A central bank is different from a commercial bank because... It is responsible for... A commercial bank, by contrast, ...",
    "modelAnswerEn": "A central bank is the government's bank and manages the whole economy, while a commercial bank such as a high-street bank serves households and firms for profit [K].\n\nThe central bank issues notes and coins, sets the interest rate as part of monetary policy, and supervises the banking system to keep it stable [An]. It also acts as the lender of last resort, holds the country's foreign exchange reserves and manages the exchange rate [An].\n\nA commercial bank accepts deposits from customers, lends money as mortgages and business loans, and operates the payments system so that people can transfer money and use cards [K]. Its income comes from the interest margin between the rate it pays savers and the rate it charges borrowers [An].\n\nThe key difference is purpose: the central bank aims to control inflation, maintain financial stability and act in the public interest, whereas commercial banks aim to maximise profit and will refuse a loan if the customer is too risky [Eval].",
    "explanationCn": "三条对照线：① 服务对象（政府与银行体系 vs 居民与企业）；② 具体职能（发钞、货币政策、监管、最后贷款人、外汇储备 vs 存贷款、支付系统、利差收入）；③ 目标（public interest / 稳定 vs profit）。高分词：monetary policy, lender of last resort, foreign exchange reserves, payments system, interest margin。常见失分：把“央行也接受存款”写混（央行只接受商业银行与政府存款，不对公众营业）。"
  },
  {
    "id": "econ-q22",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s3",
    "paperTag": "Economics Sec 3 · Wage Differentials",
    "commandWord": "Explain",
    "marks": 6,
    "context": "In Country H, airline pilots earn far more than shop assistants. Plumbers' wages have risen sharply because of a shortage of skilled workers, while textile workers' wages have fallen as production moves abroad.",
    "questionEn": "Explain why wages differ between occupations such as airline pilots, plumbers and shop assistants.",
    "questionCn": "解释飞行员、水管工与商店店员等职业之间工资差异（wage differentials）的原因。（6分）",
    "rubric": [
      {
        "label": "技能与培训决定劳动供给：高技能者稀缺则工资高 [K]",
        "keywords": [
          "training",
          "supply of labour",
          "skills"
        ]
      },
      {
        "label": "派生劳动需求：生产率与创造收入越高，工资越高 [An]",
        "keywords": [
          "demand for labour",
          "productivity",
          "revenue"
        ]
      },
      {
        "label": "非货币特征（危险、夜班、责任）须以工资补偿 [An]",
        "keywords": [
          "dangerous work",
          "unsocial hours",
          "responsibility"
        ]
      },
      {
        "label": "工会谈判与劳动需求弹性影响工资，整体取决于稀缺程度 [Eval]",
        "keywords": [
          "trade unions",
          "collective bargaining",
          "depends"
        ]
      }
    ],
    "hint1Cn": "工资差异 = 劳动供给 + 劳动需求 + 制度因素。供给面：飞行员需长期高价 training、技能稀缺 → supply of labour 小 → 工资高；店员几乎无需培训、可替代者众 → 供给大 → 工资低。需求面：劳动是派生需求，取决于 productivity 与产品 revenue——飞行员每班次创造高收入，故 demand for labour 强；纺织工人因生产外移而需求下降 → 工资跌。非货币因素：危险、unsocial hours、重大责任必须用工资补偿（compensating differential）。制度面：trade unions 的 collective bargaining 与劳动需求弹性。结论：取决于技能稀缺程度与该岗位创造的价值。",
    "hint2En": "Keywords: skills and training / small supply of labour · derived demand / productivity / revenue generated · dangerous work / unsocial hours / responsibility · trade unions / collective bargaining / elasticity of demand for labour · Overall, it depends on scarcity and on the value the worker creates.\nStarter: Wages differ because the supply of labour and the demand for labour differ between occupations. For example, airline pilots...",
    "modelAnswerEn": "Wages differ mainly because the supply of labour and the demand for labour are different in each occupation [K].\n\nAirline pilots need long and expensive training and hold rare skills, so the supply of labour is small relative to demand [An]. Their work also carries great responsibility for hundreds of lives, and airlines earn high revenue per flight, so their productivity and the demand for labour support a high wage [An].\n\nShop assistants need little training and many workers are able to do the job, so the supply of labour is large and wages stay low [An].\n\nPlumbers' wages have risen because of a shortage of skilled workers and strong demand for repairs, while textile workers face falling demand as production moves abroad and their jobs can be done by many people [An].\n\nNon-monetary features matter too: dangerous work, unsocial hours and heavy responsibility must be compensated with higher pay, whereas pleasant indoor work attracts applicants at a lower wage [An]. Trade unions also raise pay through collective bargaining, and the elasticity of demand for labour matters, because a firm that cannot easily replace its workers will pay more [Eval].\n\nOverall, the gap depends on how scarce the skill is and how much revenue the worker generates [Eval].",
    "explanationCn": "6 分题四条得分线：培训/技能 → 劳动供给；派生需求 → productivity 与 revenue；非货币特征（危险、夜班、责任）的补偿性工资差异；工会 collective bargaining 与需求弹性。务必用题干三个职业互相比对（飞行员 vs 店员 vs 水管工），而不是泛泛而谈。常见失分：只写“医生重要所以工资高”，没有用 supply of labour / demand for labour 的供需语言，也没提 compensating differential。"
  },
  {
    "id": "econ-q23",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s4",
    "paperTag": "Economics Sec 4 · Progressive vs Regressive Taxation & Fiscal Policy",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "Country J has a large budget deficit. The government is considering raising the top rate of income tax, or instead raising VAT on most goods and services to increase revenue.",
    "questionEn": "Discuss whether Country J should rely more on progressive income tax than on regressive indirect taxes to reduce its budget deficit.",
    "questionCn": "讨论 J 国为削减预算赤字，是否应更多依赖累进所得税（progressive income tax）而非累退间接税（regressive indirect taxes）。（8分）",
    "rubric": [
      {
        "label": "累进税按支付能力征收，有助于收入再分配 [K]",
        "keywords": [
          "progressive",
          "ability to pay",
          "redistribute"
        ]
      },
      {
        "label": "高边际税率可能削弱工作与投资激励，并引发避税与资本外流 [An]",
        "keywords": [
          "incentive",
          "avoid",
          "capital abroad"
        ]
      },
      {
        "label": "累退间接税占低收入者支出比例更高，会加剧相对贫困 [An]",
        "keywords": [
          "regressive",
          "lower income",
          "relative poverty"
        ]
      },
      {
        "label": "间接税税基广、难以逃避，且可抑制劣效品消费 [K]",
        "keywords": [
          "indirect taxes",
          "difficult to avoid",
          "demerit goods"
        ]
      },
      {
        "label": "结论：取决于赤字规模与可接受的贫富差距，宜两者平衡 [Eval]",
        "keywords": [
          "depends",
          "overall",
          "balance"
        ]
      }
    ],
    "hint1Cn": "先定义再评价。累进税（progressive）：收入越高，税率越高，符合 ability to pay，能 redistribute 收入、缩小贫富差距——但高边际税率会打击工作/储蓄/投资 incentive，富人还可能合法避税或把资本转移到海外，实际税收不如预期，增长放缓。累退税（regressive）：VAT 对所有人同一税率，但低收入家庭支出占收入比例更高，实际负担更重，会加剧 relative poverty，食品等必需品变贵。但间接税也有优势：税基广、难以逃避、征收快，还能用来抑制 demerit goods（烟酒）。结论：取决于赤字规模与社会对不平等的容忍度，最优是“累进所得税为主 + 对劣效品征间接税、必需品免税”的组合。",
    "hint2En": "Keywords: progressive tax / ability to pay / redistribute income · weaker incentive to work and invest / tax avoidance / capital moves abroad · regressive tax / larger share of a lower income / relative poverty · indirect taxes / broad base / difficult to avoid / demerit goods · Overall, it depends on the size of the deficit and the acceptable level of inequality, so a balance is best.\nStarter: A progressive income tax would be fairer because... However, it may... Indirect taxes such as VAT are regressive because... Overall, ...",
    "modelAnswerEn": "A progressive tax takes a larger percentage of income from higher earners, which matches the ability to pay and helps to redistribute income from rich to poor households [K]. Raising the top rate of income tax therefore reduces inequality while bringing in revenue to cut the budget deficit [An].\n\nHowever, very high marginal rates may weaken the incentive to work, save and invest, and wealthy households may avoid the tax through legal schemes or move their capital abroad, so the revenue gained may be less than expected and growth may slow [An].\n\nIndirect taxes such as VAT are regressive, because they take a larger share of a lower income household's spending; raising VAT would hit poorer families hardest and could increase relative poverty [An]. Food and other essentials may also become unaffordable [An].\n\nYet indirect taxes have advantages: they are collected on a broad range of spending, are difficult to avoid, and can be used to discourage demerit goods such as tobacco and alcohol [K]. They also raise revenue quickly without directly reducing the reward for work [An].\n\nOverall, whether to rely more on income tax depends on the size of the deficit and on how much inequality the government will accept [Eval]. A balance is probably best: progressive income tax for fairness and revenue, plus targeted indirect taxes on demerit goods, with exemptions for essentials so that the poor are protected [Eval].",
    "explanationCn": "8 分 Discuss 要写全四块：累进税的优点（ability to pay、redistribute）、累进税的代价（incentive、tax avoidance、capital flight）、累退税的代价（低收入者负担更重、relative poverty）、间接税的优点（broad base、difficult to avoid、抑制 demerit goods）。结论必须“取决于赤字规模与不平等容忍度”，并给出组合方案。常见失分：只说“累进税更公平”就结束，没有反面与结论。"
  },
  {
    "id": "econ-q24",
    "category": "economics",
    "subject": "economics",
    "relatedNoteId": "econ-s5",
    "paperTag": "Economics Sec 5 · Absolute & Relative Poverty; Tariffs as a Policy",
    "commandWord": "Discuss",
    "marks": 8,
    "context": "In Country L, about 30% of the population lives below $2.15 a day, and average income is only half that of its richer neighbours. The government plans to put tariffs on imported clothing and food to protect new local factories.",
    "questionEn": "Explain the difference between absolute and relative poverty, and discuss whether tariffs on imports are the best way to reduce poverty in Country L.",
    "questionCn": "解释绝对贫困（absolute poverty）与相对贫困（relative poverty）的区别，并讨论对进口商品征收关税（tariffs）是否是减少 L 国贫困的最佳办法。（8分）",
    "rubric": [
      {
        "label": "绝对贫困：低于固定生存标准（每日 2.15 美元），缺乏基本生活所需 [K]",
        "keywords": [
          "absolute poverty",
          "survival",
          "basic needs"
        ]
      },
      {
        "label": "相对贫困：与同一社会他人比较，收入远低于平均水平 [An]",
        "keywords": [
          "relative poverty",
          "compared",
          "average income"
        ]
      },
      {
        "label": "关税保护幼稚产业与就业，并可增加财政收入 [An]",
        "keywords": [
          "tariffs",
          "infant industries",
          "jobs"
        ]
      },
      {
        "label": "关税推高食品衣物价格、招致报复、保护低效率企业 [An]",
        "keywords": [
          "raise the prices",
          "retaliation",
          "inefficient"
        ]
      },
      {
        "label": "结论：关税非最佳单一政策，应配合教育医疗与累进税 [Eval]",
        "keywords": [
          "depends",
          "education",
          "progressive taxation"
        ]
      }
    ],
    "hint1Cn": "第一部分是概念区分：absolute poverty 是“低于固定的生存线”（世界银行 2.15 美元/天），连 food、clean water、shelter 都负担不起；relative poverty 是“与同社会他人相比偏低”（例如低于平均收入的一半），即使不挨饿也算相对贫困——L 国两种都有。第二部分讨论关税：好处是保护 infant industries 与就业、带来税收；坏处是 raise the prices of food and clothing（穷人支出占比高，最受伤、具有累退性）、招致 retaliation（出口订单减少、丢工作）、长期保护 inefficient 企业。结论：关税不是最佳单一政策，应配合 education、healthcare、infrastructure、targeted subsidies、progressive taxation，关税只作短期过渡。",
    "hint2En": "Keywords: absolute poverty / below a fixed minimum for survival / basic needs · relative poverty / compared with others / average income · tariffs / protect infant industries / jobs · raise the prices of food and clothing / retaliation / inefficient protected firms · Overall, whether tariffs help depends on the design, but they are not the best single policy: education, healthcare and progressive taxation are more effective.\nStarter: Absolute poverty means... whereas relative poverty means... Tariffs could reduce poverty because... However, they also... Overall, ...",
    "modelAnswerEn": "Absolute poverty means living below a fixed minimum needed for survival, measured by the World Bank as $2.15 a day, so people cannot afford basic needs such as food, clean water and shelter [K].\n\nRelative poverty means being poor compared with others in the same society, for example having an income well below the average income of the country, so a household can be in relative poverty even when it is not starving [An]. Country L has both problems: many people are below $2.15 a day, and many more are poor relative to its richer neighbours [An].\n\nTariffs raise the prices of imports and protect domestic producers [K]. This can shelter infant industries and their jobs until they become efficient, which may raise wages in the protected sectors, and the revenue can fund public services [An].\n\nHowever, tariffs have serious drawbacks [K]. They raise the prices of food and clothing, which hurts the poorest households most because such goods take a large share of their spending, and they can provoke retaliation from trading partners [An]. Protected firms also become inefficient, and other countries may buy fewer of Country L's exports, costing jobs [An].\n\nOverall, whether tariffs help depends on how temporary and well targeted they are, but they are not the best single policy [Eval]. Because the price effect is regressive, a better approach is usually to invest in education, healthcare and infrastructure, provide targeted subsidies or cash transfers, and raise revenue through progressive taxation, using tariffs only briefly to support genuinely new industries [Eval].",
    "explanationCn": "本题把“贫困概念”与“贸易保护”两个考点缝合。概念部分必须写出 absolute（固定生存线、$2.15/天、基本需求）与 relative（与社会平均收入比较）的差别。政策部分要双面：关税保护 infant industries 与就业、增加税收；但推高食品衣物价格（累退、伤害穷人）、招致 retaliation、长期保护低效率。结论明确“非最佳单一政策”，给出 education / healthcare / progressive taxation / targeted subsidies 的组合。常见失分：只解释概念不讨论关税，或只说关税坏处而漏掉保护幼稚产业的理由。"
  }
];
