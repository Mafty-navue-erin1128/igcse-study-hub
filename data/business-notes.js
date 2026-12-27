// IGCSE Business Studies (0450) 6 大 Section 双语精讲笔记（中文讲解 + 英文作答）
// 严格对照 Karen Borrington & Peter Stimpson (5th Edition) 教材结构
window.IGCSE_DATA = window.IGCSE_DATA || {};
window.IGCSE_DATA.BUSINESS_NOTES = [
  {
    id: 'bus-s1',
    subject: 'business',
    section: 'Section 1',
    titleCn: '理解商业活动（商业目的、分类、增长与目标）',
    titleEn: 'Understanding Business Activity (Ch 1–5)',
    chapters: 'Ch 1 Business activity · Ch 2 Classification · Ch 3 Enterprise & size · Ch 4 Types of organisation · Ch 5 Objectives',
    summaryCn:
      '商业的本质是利用稀缺资源生产商品和服务来满足人类需求，并创造“附加值（Added Value）”。本模块高频考点包括：机会成本、附加值计算、三大产业结构、企业主类型（Sole trader / Partnership / Ltd / Plc / Franchise / Joint venture）的优缺点对比，以及不同利益相关者（Stakeholders）之间的目标冲突。',
    keyTerms: [
      {
        en: 'Added value',
        cn: '附加值',
        defEn: 'The difference between the selling price of a product and the cost of bought-in materials and components.',
        noteCn: '注意：Added value ≠ Profit！附加值还没扣掉工资、房租、水电等其他运营成本。提高方法：提价（靠品牌/设计/包装）或降原料成本。'
      },
      {
        en: 'Opportunity cost',
        cn: '机会成本',
        defEn: 'The next best alternative given up by choosing another item.',
        noteCn: '定义题必背关键词：next best alternative given up（被放弃的次优选择）。'
      },
      {
        en: 'Limited liability',
        cn: '有限责任',
        defEn: 'The liability of shareholders in a company is limited to only the amount they invested.',
        noteCn: 'Ltd 和 Plc 的核心优势！公司破产时股东不会赔掉个人房产或存款；而 Sole trader 和 Partnership 承担 Unlimited liability。'
      },
      {
        en: 'Franchise',
        cn: '特许经营',
        defEn: 'A business based upon the use of the brand names, promotional logos and trading methods of an existing successful business.',
        noteCn: '加盟商（Franchisee）风险低、自带品牌和培训，但要交加盟费和抽成（royalties）且缺乏自主权。'
      },
      {
        en: 'Stakeholder',
        cn: '利益相关者',
        defEn: 'Any person or group with a direct interest in the performance and activities of a business.',
        noteCn: '内部（Owners, Workers, Managers）vs 外部（Customers, Government, Community, Banks）。高频考：目标冲突（如员工要涨薪 vs 股东要利润）。'
      }
    ],
    coreConceptsCn: [
      {
        heading: '企业组织形式对比（必考 6 分 Justify）',
        points: [
          'Sole trader（个体户）：设立简单、利润全归自己、决策快；缺点是无限责任、融资难、生病无人接替（no continuity）。',
          'Partnership（合伙企业）：资金和技能更多、分担工作；缺点是无限责任、利润平分、容易意见不合。',
          'Private Limited Company (Ltd)：有限责任、独立法人（incorporated）、延续性强、不会被恶意收购（股份不公开卖）；缺点是融资规模仍不如 Plc。',
          'Public Limited Company (Plc)：可在证交所公开发行股票融资巨大资金；缺点是财务信息必须公开、设立成本高、存在被收购风险（risk of takeover）及所有权与控制权分离。'
        ]
      },
      {
        heading: '企业增长方式（Internal vs External Growth）',
        points: [
          'Internal (organic) growth：靠自身利润开新店/研发新品，稳健但慢。',
          'External growth（兼并/收购）：Horizontal integration（同行业同阶段，扩大份额与规模经济）、Vertical integration（向前收购零售控制渠道，向后收购供应商保证原料稳定）、Conglomerate（跨行业分散风险）。',
          '为什么有些小企业不想做大？行业规模小、提供个性化服务、老板想保持完全控制权（owner\'s objectives）。'
        ]
      }
    ],
    formulas: [
      'Added Value = Selling Price − Cost of Bought-in Materials / Components'
    ],
    modelAnswer: {
      question: 'Explain two advantages to a sole trader of becoming a private limited company (Ltd). [6]',
      answerEn:
        'First, the owner will gain limited liability [K]. If the business fails and cannot pay its debts, the owner will only lose the capital invested rather than personal possessions such as a house [App/An], reducing personal financial risk.\n\nSecond, it becomes easier to raise finance for expansion [K]. The business can sell shares to family and friends [App], which provides permanent capital without needing to pay interest like a bank loan [An].',
      explainCn:
        '高分拆解：每段严格遵守 K（点出有限责任/卖股融资）+ An（推导出不赔个人资产/无需付利息），如果题目给了具体公司名和业务，记得把公司名和产品嵌进去拿满 App 分！'
    }
  },
  {
    id: 'bus-s2',
    subject: 'business',
    section: 'Section 2',
    titleCn: '企业中的人（激励、组织架构、招聘培训与沟通）',
    titleEn: 'People in Business (Ch 6–9)',
    chapters: 'Ch 6 Motivating employees · Ch 7 Organisation & management · Ch 8 Recruitment & training · Ch 9 Communication',
    summaryCn:
      '员工是企业最核心的资产。这一板块在 2024 年 6 月真题（Q2 ADN 食品零售店的 300 名全职员工、管理幅度、专制型领导与脱产培训）中比重极大！重点掌握三大激励理论（Maslow / Taylor / Herzberg）、财务与非财务激励、组织结构图指标（Span of control / Chain of command / Delegation）、招聘流程、在职与脱产培训，以及沟通障碍。',
    keyTerms: [
      {
        en: 'Motivation',
        cn: '员工激励',
        defEn: 'The reason why employees want to work hard and work effectively for the business.',
        noteCn: '激励高的结果：Higher productivity, lower absenteeism, lower labour turnover（更低离职率）。'
      },
      {
        en: 'Span of control',
        cn: '管理幅度',
        defEn: 'The number of subordinates working directly under a manager.',
        noteCn: '扁平结构（Flat hierarchy）= 链条短（short chain of command）+ 管理幅度宽（wide span of control），沟通快但经理压力大。'
      },
      {
        en: 'Delegation',
        cn: '授权',
        defEn: 'Giving a subordinate the authority to perform particular tasks.',
        noteCn: '注意：责任（responsibility）最终仍在经理身上！授权能减轻经理负担、激励下属。'
      },
      {
        en: 'Job description vs Job specification',
        cn: '职位描述 vs 任职资格',
        defEn: 'Job description outlines the responsibilities and duties to be carried out by someone employed to do a specific job. Job specification outlines the requirements, qualifications, expertise and physical characteristics for a specified job.',
        noteCn: '极易混淆！Description 写“做什么事（duties）”；Specification 写“需要什么样的人（skills/qualifications）”。'
      },
      {
        en: 'Off-the-job training',
        cn: '脱产培训',
        defEn: 'Being trained away from the workplace, usually by specialist trainers.',
        noteCn: '优点：学到最新专业技能、不打扰日常生产；缺点：费用高、培训期间无产出、学成后员工可能跳槽。'
      }
    ],
    coreConceptsCn: [
      {
        heading: '三大激励理论速记',
        points: [
          'Taylor（泰勒）：认为员工只为钱工作（Economic man），主张计件工资（Piece rate）。',
          'Maslow（马斯洛需求层次）：生理 → 安全 → 社交 → 尊重 → 自我实现，低层满足后高层才起激励作用。',
          'Herzberg（双因素理论）：Hygiene factors（保健因素：薪水、工作环境，不满足会不满，但满足了不会主动激励）vs Motivators（激励因素：成就感、认可、晋升、工作丰富化 Job enrichment）。'
        ]
      },
      {
        heading: '全职 vs 兼职员工（2024 真题 Q2(c) ADN 考点）',
        points: [
          'Part-time（兼职）：排班灵活应对高峰期、总工资成本较低、容易吸引兼顾家庭的人；缺点是培训投入回报低、沟通较难、归属感可能弱。',
          'Full-time（全职）：更忠诚、培训更划算、沟通一致；缺点是固定人工成本高、排班不如兼职灵活。'
        ]
      },
      {
        heading: '三大领导风格（Leadership Styles）',
        points: [
          'Autocratic（专制型）：经理独断决策，适合紧急情况或低技能员工，但员工缺乏参与感。',
          'Democratic（民主型）：让员工参与讨论决策，提升激励和创意，但决策较慢。',
          'Laissez-faire（放任型）：给明确目标后由员工自由发挥，适合高技能创意研发团队，但缺乏协调风险大。'
        ]
      }
    ],
    formulas: [
      'Labour Productivity = Total Output / Number of Employees'
    ],
    modelAnswer: {
      question: 'Explain two benefits to a business of having well-motivated employees. [6]',
      answerEn:
        'First, well-motivated employees have higher labour productivity [K]. Because they work harder and make fewer mistakes when producing goods [App], total output increases and average cost per unit falls [An].\n\nSecond, the business will experience lower labour turnover [K]. Employees are more satisfied and less likely to leave for competitors [App], which saves the business high recruitment and training costs [An].',
      explainCn:
        '记住激励类题目的万能因果链：Higher motivation → higher output / fewer errors / lower absenteeism / lower labour turnover → lower costs / higher quality → higher profit。'
    }
  },
  {
    id: 'bus-s3',
    subject: 'business',
    section: 'Section 3',
    titleCn: '市场营销（市场调研、4Ps 营销组合与电商战略）',
    titleEn: 'Marketing (Ch 10–17)',
    chapters: 'Ch 10 Marketing & segmentation · Ch 11 Market research · Ch 12–15 The 4Ps (Product, Price, Place, Promotion) · Ch 16 Technology · Ch 17 Strategy',
    summaryCn:
      'Marketing 是 Business Studies 占比最高的模块之一（2024 真题 Q3(a) 大众市场与 Q4 CFG 巧克力棒的营销法律监管、撇脂定价与零售商分销渠道均出自本模块）。核心逻辑：先通过 Market Research 了解目标细分市场（Market Segmentation），再用 4Ps（Product, Price, Place, Promotion）协同打动消费者。',
    keyTerms: [
      {
        en: 'Market segmentation',
        cn: '市场细分',
        defEn: 'An identifiable sub-group of a whole market in which consumers have similar characteristics or preferences.',
        noteCn: '细分维度：Age, Gender, Income, Lifestyle, Region（地区）。作用：精准满足需求，减少广告浪费。'
      },
      {
        en: 'Primary research vs Secondary research',
        cn: '一手调研 vs 二手调研',
        defEn: 'Primary research is the collection and collation of original data via direct contact with potential or existing customers. Secondary research uses information that has already been collected and is available for use by others.',
        noteCn: '一手（问卷、访谈、焦点小组）：最新、针对性强、竞争对手没有，但贵且慢；二手（政府统计、行业报告、网络）：便宜且快，但可能过时或不贴合本企业。'
      },
      {
        en: 'Product Life Cycle (PLC)',
        cn: '产品生命周期',
        defEn: 'The stages a product will pass through from its introduction, through its growth until it is mature, and then finally its decline.',
        noteCn: '衰退期前常用 Extension strategies（延伸策略）：进新市场、换包装、降价、增加新功能、改变广告受众。'
      },
      {
        en: 'Price elasticity of demand (PED)',
        cn: '需求价格弹性',
        defEn: 'A measure of the responsiveness of quantity demanded to a change in price.',
        noteCn: '弹性大（Elastic，替代品多）：降价能大幅增销量→总收入上升；弹性小（Inelastic，必需品/强品牌）：提价销量降得少→总收入上升！'
      },
      {
        en: 'E-commerce',
        cn: '电子商务',
        defEn: 'The online buying and selling of goods and services using computer systems linked to the internet.',
        noteCn: '优点：24/7 全球触达、省实体店租金；缺点：退货与物流成本高、客户无法现场试用、网站安全与竞争激烈。'
      }
    ],
    coreConceptsCn: [
      {
        heading: '定价策略（Pricing Methods）必考清单',
        points: [
          'Cost-plus pricing（成本加成）：单位成本 + 固定利润率；简单且保证覆盖成本，但忽视竞争对手价格。',
          'Competitive pricing（竞争定价）：定在与竞品接近的价格；适合竞争激烈市场，避免价格战。',
          'Penetration pricing（渗透定价）：新品低价切入迅速抢占市场份额，但初期利润率低。',
          'Price skimming（撇脂定价）：高新科技/独特新品定高价先赚早鸟客群高利润，建立高端形象，但可能吓退价格敏感客户。',
          'Promotional pricing（促销定价）：短期低价清库存或引流。'
        ]
      },
      {
        heading: '分销渠道（Place）与促销（Promotion）',
        points: [
          '渠道选择：Producer → Consumer（利润高、直控品牌）；Producer → Retailer → Consumer；Producer → Wholesaler → Retailer → Consumer（适合大众消费品广泛铺货，但中间商抽成高）。',
          '促销方式：Advertising（电视、社交媒体、报纸等）、Sales promotion（买一送一、折扣券、免费试用、积分卡）。选哪种要看预算、目标群体年龄、产品类型！'
        ]
      }
    ],
    formulas: [
      'Market Share (%) = (Business Sales / Total Market Sales) × 100',
      'Cost-plus Price = Unit Cost × (1 + Mark-up %)'
    ],
    modelAnswer: {
      question: 'Recommend whether a new beauty brand should use social media advertising or newspaper advertising. Justify your answer. [6]',
      answerEn:
        'Social media advertising can be targeted specifically at young consumers interested in beauty products [K], and is relatively low-cost for a small business [App], which helps increase awareness without straining cash flow [An]. However, negative comments can spread quickly and damage brand image [An].\n\nNewspaper advertising reaches an older demographic and can include detailed product information [K], but fewer young beauty shoppers read print newspapers, leading to wasted advertising spend [An].\n\nOverall, I recommend social media advertising because it directly reaches the target market at a lower cost and allows visual demonstrations of the beauty products [Eval].',
      explainCn:
        '注意 6 分 Justify 的完美结构：方案 A 优缺点（含因果链）+ 方案 B 优缺点 + 明确站队并结合案例特征给出决定性理由！'
    }
  },
  {
    id: 'bus-s4',
    subject: 'business',
    section: 'Section 4',
    titleCn: '运营管理（生产方式、精益生产、成本盈亏平衡与质量）',
    titleEn: 'Operations Management (Ch 18–21)',
    chapters: 'Ch 18 Production of goods & services · Ch 19 Costs, scale & break-even · Ch 20 Quality · Ch 21 Location decisions',
    summaryCn:
      '运营管理关注“如何高效、低成本、高质量地把产品做出来”。在 2024 真题 Q1（FBM 造船厂）中重点考察了规模不经济（diseconomies of scale）、成本数据决策、固定成本识别以及高库存的利弊分析；公式计算题也常出在本模块（盈亏平衡与安全边际）。',
    keyTerms: [
      {
        en: 'Lean production',
        cn: '精益生产',
        defEn: 'Techniques used by businesses to cut down on waste and therefore increase efficiency.',
        noteCn: '核心工具：Kaizen（持续改进）和 Just-in-time (JIT) inventory control（准时制库存，减少仓储成本但极度依赖可靠供应商）。'
      },
      {
        en: 'Job / Batch / Flow production',
        cn: '单件 / 批量 / 流水线生产',
        defEn: 'Job: single product made to customer order. Batch: quantity of one product made, then another. Flow: large quantities of a standardised product produced continuously.',
        noteCn: 'Job 定制贵慢；Batch 灵活但换线耗时且半成品库存多；Flow 单位成本极低（规模经济）但设备投入极大、产品单一、员工易枯燥。'
      },
      {
        en: 'Economies of scale',
        cn: '规模经济',
        defEn: 'The factors that lead to a reduction in average costs as a business increases in size.',
        noteCn: '五大来源：Purchasing（大宗采购折扣）、Marketing、Financial（低息贷款）、Managerial（聘专家）、Technical（高效大机器）。反面：Diseconomies of scale（沟通差、士气低、协调慢）。'
      },
      {
        en: 'Break-even output',
        cn: '盈亏平衡产量',
        defEn: 'The level of sales at which total costs equal total revenue, so neither a profit nor a loss is made.',
        noteCn: 'Margin of safety（安全边际）= 实际产量 − 盈亏平衡产量。安全边际越大，抗风险能力越强。'
      },
      {
        en: 'Quality control vs Quality assurance',
        cn: '质量检验 vs 质量保证',
        defEn: 'Quality control checks quality at the end of the production process by inspectors. Quality assurance checks quality standards throughout the production process by all employees.',
        noteCn: 'QC 事后挑废品，返工成本高；QA 全过程防错，减少浪费且激励员工，但培训成本高。'
      }
    ],
    coreConceptsCn: [
      {
        heading: '固定成本 vs 可变成本（Fixed vs Variable Costs）',
        points: [
          'Fixed costs（固定成本）：不随产量变化的成本（如房租 rent、管理层薪水、保险、贷款利息）。',
          'Variable costs（可变成本）：随产量直接成比例变化的成本（如原材料 raw materials、包装、计件工资）。',
          'Total cost = Fixed costs + Total variable costs；Average cost = Total cost / Output。'
        ]
      },
      {
        heading: '选址决策（Location Decisions）关键因素',
        points: [
          '制造业看：靠近原料/市场、土地与人工成本、交通物流、政府补贴（grants）。',
          '零售/服务业看：客流量（footfall）、靠近客户、租金、竞争对手距离、停车便利。',
          '跨国选址还要看：关税壁垒、汇率、当地法律与政治稳定性。'
        ]
      }
    ],
    formulas: [
      'Contribution per unit = Selling Price − Variable Cost per unit',
      'Break-even Output = Fixed Costs / Contribution per unit',
      'Margin of Safety = Actual (or Budgeted) Output − Break-even Output',
      'Total Cost = Fixed Costs + (Variable Cost per unit × Output)'
    ],
    modelAnswer: {
      question: 'Calculate the break-even output if Fixed Costs are $60,000, Selling Price is $50 and Variable Cost per unit is $20. [2]',
      answerEn:
        'Contribution per unit = $50 − $20 = $30\nBreak-even output = $60,000 / $30 = 2,000 units.',
      explainCn:
        '先算单位边际贡献（售价减单位可变成本 = $30），再用固定成本除以 $30，最后别忘写单位 units！'
    }
  },
  {
    id: 'bus-s5',
    subject: 'business',
    section: 'Section 5',
    titleCn: '财务信息与决策（融资渠道、现金流预测、损益表与比率分析）',
    titleEn: 'Financial Information & Decisions (Ch 22–26)',
    chapters: 'Ch 22 Sources of finance · Ch 23 Cash flow forecasting · Ch 24 Income statements · Ch 25 Balance sheets · Ch 26 Analysis of accounts',
    summaryCn:
      '财务板块几乎每年必出计算题和融资决策题（2024 真题 Q3 IDT 跨国服装厂直接考察了 2023 营运资金计算、长短期融资用途及非流动负债增加 $100m 的影响）。重点区别 Profit（利润）与 Cash（现金流），背熟 5 个核心财务比率公式，掌握内部/外部、短期/长期融资的适用场景。',
    keyTerms: [
      {
        en: 'Cash flow forecast',
        cn: '现金流预测',
        defEn: 'An estimate of future cash inflows and outflows of a business, usually on a month-by-month basis, showing the expected cash balance at the end of each month.',
        noteCn: '核心公式：Net cash flow = Cash inflows − Cash outflows；Closing balance = Opening balance + Net cash flow。注意：有利润的企业也可能因为客户赊账太多而现金流断裂破产！'
      },
      {
        en: 'Working capital',
        cn: '营运资金',
        defEn: 'The capital available to a business in the short term to pay for day-to-day expenses.',
        noteCn: 'Working capital = Current assets − Current liabilities。用于付工资、买原料、交水电。'
      },
      {
        en: 'Retained profit',
        cn: '留存利润',
        defEn: 'Profit kept in the business after the owners have taken their share of the profits.',
        noteCn: '最佳内部长期融资：无需还款、无利息、不稀释股权；缺点是初创企业可能没有足够留存利润，且减少股东分红。'
      },
      {
        en: 'Gross profit vs Profit (Net profit)',
        cn: '毛利 vs 净利润',
        defEn: 'Gross profit = Revenue − Cost of sales. Profit = Gross profit − Expenses (overheads).',
        noteCn: '千万别混！Cost of sales 是直接成本（原料等），Expenses 是房租、水电、广告、管理工资等间接费用。'
      },
      {
        en: 'Liquidity',
        cn: '流动性（短期偿债能力）',
        defEn: 'The ability of a business to pay back its short-term debts.',
        noteCn: '衡量指标：Current ratio（理想 1.5–2）和 Acid test ratio（扣除存货 Inventory，理想 ≥ 1）。'
      }
    ],
    coreConceptsCn: [
      {
        heading: '融资方式速查表（Sources of Finance）',
        points: [
          '内部融资：Retained profit（留存利润）、Sale of existing assets（卖闲置资产）、Reducing inventory（清库存）。不增债、不稀释股份，但金额有限。',
          '短期外部融资（< 1 年，解现金流燃眉之急）：Bank overdraft（银行透支，灵活但利率高且银行可随时收回）、Trade credit（供应商赊账，无息但可能丢现金折扣）、Debt factoring（应收账款保理）。',
          '长期外部融资（> 1 年，买机器/扩建）：Bank loan（银行贷款，需还本付息和抵押）、Issue of shares（仅限 Ltd/Plc，无利息但稀释控制权）、Leasing（租赁设备，免大额首付且含维护，长期总价贵）、Crowdfunding（众筹）。'
        ]
      },
      {
        heading: '如何解决短期现金流赤字（Negative Closing Balance）？',
        points: [
          '加速现金流入：要求客户缩短赊账期、提供现金折扣、申请银行透支（Overdraft）。',
          '延缓现金流出：向供应商申请更长赊账期（Trade credit）、推迟购买非必要固定资产、改买为租（Leasing）。'
        ]
      }
    ],
    formulas: [
      'Gross Profit Margin (%) = (Gross Profit / Revenue) × 100',
      'Profit Margin (%) = (Profit / Revenue) × 100',
      'ROCE (%) = (Profit / Capital Employed) × 100',
      'Current Ratio = Current Assets / Current Liabilities',
      'Acid Test Ratio = (Current Assets − Inventory) / Current Liabilities'
    ],
    modelAnswer: {
      question: 'Explain why a profitable business might still run out of cash. [4]',
      answerEn:
        'First, the business may allow customers too much trade credit [K]. Even though sales are recorded as revenue and profit immediately, cash is not received until months later [An].\n\nSecond, the business may spend large amounts of cash on buying new non-current assets or holding too much inventory [K], which causes high cash outflows immediately while only a small cost is charged to the income statement [An].',
      explainCn:
        '经典区分题！记住“收入确认 ≠ 现金到账”以及“买固定资产/囤货会立刻花掉大量现金”，这两点写出来稳拿满分。'
    }
  },
  {
    id: 'bus-s6',
    subject: 'business',
    section: 'Section 6',
    titleCn: '外部环境影响（经济周期、政策、环保道德与全球化）',
    titleEn: 'External Influences on Business Activity (Ch 27–29)',
    chapters: 'Ch 27 Economic issues · Ch 28 Environmental & ethical issues · Ch 29 Business & the international economy',
    summaryCn:
      '企业在宏观大环境中生存。本模块与 Economics 高度联动！重点掌握：经济周期四阶段（Growth / Boom / Recession / Slump）、税收与利率变动对企业的冲击、环保压力与可持续经营（Sustainable development）、企业伦理（Ethics）、全球化、跨国公司（MNCs）以及汇率波动对进出口企业的影响。',
    keyTerms: [
      {
        en: 'Business cycle',
        cn: '商业/经济周期',
        defEn: 'The regular fluctuations in economic activity (GDP) over time: growth, boom, recession and slump.',
        noteCn: 'Recession（衰退）期间：消费者收入降→非必需品销量暴跌→企业降价、裁员或推迟投资；但廉价必需品可能逆势增长。'
      },
      {
        en: 'Pressure group',
        cn: '压力团体/维权组织',
        defEn: 'A group made up of people who want to change business or government decisions by taking action, such as organising consumer boycotts.',
        noteCn: '如果企业破坏环境或剥削劳工，压力团体发动抵制（boycott）会严重损害品牌声誉（brand image）并导致销量下滑。'
      },
      {
        en: 'Multinational company (MNC)',
        cn: '跨国公司',
        defEn: 'A business with factories, production or service operations in more than one country.',
        noteCn: '对东道国利弊：利 = 创造就业、带入技术与税收、增加出口；弊 = 挤垮本土小企业、利润汇回母国、可能造成污染或低薪剥削。'
      },
      {
        en: 'Exchange rate appreciation / depreciation',
        cn: '汇率升值 / 贬值',
        defEn: 'Appreciation is a rise in the value of a currency compared with other currencies. Depreciation is a fall in the value of a currency.',
        noteCn: '超好用口诀 **SPICED**：Strong Pound → Imports Cheaper, Exports Dearer（本币升值：进口变便宜、出口变贵→出口商受损、进口原料商受益）！'
      }
    ],
    coreConceptsCn: [
      {
        heading: '加息（Higher Interest Rates）对企业的三大冲击',
        points: [
          '1. 借贷成本上升：现有浮动利率贷款利息变贵，固定成本增加，新投资项目推迟。',
          '2. 消费者需求下降：大家更愿意存钱而非借钱消费，房贷负担加重导致可支配收入减少，耐用品（汽车、奢侈品）销量降。',
          '3. 本币可能升值：热钱流入推高汇率，导致出口产品在海外变贵，竞争力下降。'
        ]
      },
      {
        heading: '环保与商业伦理的两面性（高频 6 分评价）',
        points: [
          '短期成本上升：使用环保材料、减少排放、支付公平工资（Fair wages）会推高单位成本，可能被迫提价。',
          '长期竞争优势：提升品牌形象（USP）、吸引环保意识强的消费者、避免政府罚款与压力团体抵制、更容易留住优秀员工。'
        ]
      }
    ],
    formulas: [
      'SPICED 口诀：Strong Currency → Imports Cheaper, Exports Dearer（反过来 Weak Currency → Imports Dearer, Exports Cheaper）'
    ],
    modelAnswer: {
      question: 'Explain how an appreciation of the country\'s exchange rate might affect a business that exports 70% of its products. [6]',
      answerEn:
        'An appreciation means the domestic currency buys more foreign currency [K]. Therefore, the business\'s exported products become more expensive for overseas customers [An]. Since 70% of its output is exported [App], demand is likely to fall significantly, reducing total revenue.\n\nHowever, if the business imports raw materials from abroad [App], those imports will become cheaper in domestic currency [K], which lowers variable costs per unit and could partially offset lower export revenue [An].',
      explainCn:
        '套用 SPICED 口诀：先写出口变贵（Exports Dearer）导致 70% 出口销量下滑；再补一面——如果进口原材料则变便宜（Imports Cheaper），全面拿满 6 分！'
    }
  }
];
