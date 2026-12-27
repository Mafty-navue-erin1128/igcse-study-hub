// IGCSE Economics (0455 / 2027 新考纲) 6 大 Section 双语精讲笔记（中文讲解 + 英文作答）
// 严格对照 Paul Hoang & Margaret Ducie (3rd Edition, 2025, for 2027 syllabus) 教材结构
window.IGCSE_DATA = window.IGCSE_DATA || {};
window.IGCSE_DATA.ECONOMICS_NOTES = [
  {
    id: 'econ-s1',
    subject: 'economics',
    section: 'Section 1',
    titleCn: '基本经济问题（稀缺性、生产要素、机会成本与 PPC）',
    titleEn: 'The Basic Economic Problem (Ch 1–4)',
    chapters: 'Ch 1 Nature of the economic problem · Ch 2 Factors of production · Ch 3 Opportunity cost · Ch 4 Production possibility curves (PPC)',
    summaryCn:
      '经济学的起点是“有限的资源（Finite resources）vs 无限的欲望（Unlimited wants）”这一基本矛盾（Scarcity）。由此迫使个体、企业和政府做出选择（Choice），任何选择都伴随着机会成本（Opportunity cost）。本模块必考生产要素及其回报、以及 PPC 曲线的线上移动与整体外移/内移。',
    keyTerms: [
      {
        en: 'The basic economic problem',
        cn: '基本经济问题',
        defEn: 'How to allocate scarce (finite) resources to satisfy unlimited human wants.',
        noteCn: '区分 Economic goods（稀缺、有机会成本，如手机、教育）与 Free goods（不稀缺、零机会成本，如空气、阳光）。'
      },
      {
        en: 'Factors of production (CELL)',
        cn: '四大生产要素',
        defEn: 'Land (natural resources → Rent), Labour (human effort → Wages), Capital (man-made resources used in production → Interest), Enterprise (risk-taking & organising → Profit).',
        noteCn: '必背首字母口诀 **CELL** 及对应回报：**R-W-I-P**（Rent, Wages, Interest, Profit）！'
      },
      {
        en: 'Opportunity cost',
        cn: '机会成本',
        defEn: 'The next best alternative forgone when making an economic decision.',
        noteCn: '写 Economics 定义时用 "forgone" 非常地道，且必须强调 "next best"（不是所有被放弃的选项，而是次优的那个）。'
      },
      {
        en: 'Production Possibility Curve (PPC)',
        cn: '生产可能性曲线',
        defEn: 'A diagram showing the maximum combinations of two goods or services an economy can produce with its existing resources and technology.',
        noteCn: '线上点 = 充分有效利用资源；线内点 = 资源闲置/失业（inefficient）；线外点 = 当前不可达；向外移动 = 经济增长（资源数量或质量提高/技术进步）。'
      }
    ],
    coreConceptsCn: [
      {
        heading: 'PPC 曲线高频考点（图表必拿分）',
        points: [
          '沿 PPC 曲线移动（Movement along PPC）：代表资源重新配置，直接体现 Opportunity cost（多生产消费品就必须减少资本品）。',
          'PPC 向外移动（Outward shift）：代表潜在经济增长（Potential economic growth），原因包括：发现新资源、教育培训提升劳动力素质、技术进步、净移民增加、资本投资增加。',
          'PPC 向内移动（Inward shift）：自然灾害、战争、资源枯竭、人口外流或资本折旧未被补充。'
        ]
      }
    ],
    formulas: [
      'CELL → Rewards: Capital (Interest), Enterprise (Profit), Land (Rent), Labour (Wages)'
    ],
    modelAnswer: {
      question: 'Explain why a country\'s Production Possibility Curve (PPC) might shift outwards. [4]',
      answerEn:
        'An outward shift of the PPC represents an increase in the economy\'s productive capacity [K]. First, improvements in education and training increase the quality and productivity of labour, allowing more goods and services to be produced with the same number of workers [An].\n\nSecond, advances in technology or increased investment in capital goods enable firms to produce output more efficiently, expanding maximum potential output [An].',
      explainCn:
        '要点清晰：先点明外移代表 productive capacity（生产能力）扩大，再从“资源质量/数量增加”和“技术/资本进步”两个维度各写一条因果链。'
    }
  },
  {
    id: 'econ-s2',
    subject: 'economics',
    section: 'Section 2',
    titleCn: '资源配置（供需均衡、价格弹性、市场失灵与混合经济）',
    titleEn: 'The Allocation of Resources (Ch 5–14)',
    chapters: 'Ch 5–8 Market system, Demand, Supply, Equilibrium · Ch 9–11 Price changes, PED & PES · Ch 12–14 Market system, Market failure & Mixed economy',
    summaryCn:
      '微观经济核心！价格机制（Price mechanism）通过供需自动调节稀缺资源配置。必须死磕“沿曲线移动（价格变化引起）”与“曲线整体平移（非价格因素引起）”的区别，熟练计算并解释 PED 和 PES，彻底掌握市场失灵（外部性、公共品、优值品/劣值品）及政府干预手段（间接税、补贴、最高/最低限价、法规）。',
    keyTerms: [
      {
        en: 'Demand vs Supply',
        cn: '需求与供给',
        defEn: 'Demand is the willingness and ability to buy a product at a given price over a period of time. Supply is the willingness and ability of firms to produce and sell a product at a given price.',
        noteCn: '缺一不可：willingness（意愿）+ ability（支付/生产能力）！非价格需求口诀（教材 Ch 6）：MISC（Marketing, Income, Substitutes & complements）+ 人口/偏好。'
      },
      {
        en: 'PED & PES',
        cn: '需求价格弹性与供给价格弹性',
        defEn: 'PED measures the responsiveness of quantity demanded to a change in price. PES measures the responsiveness of quantity supplied to a change in price.',
        noteCn: '|PED| > 1 富有弹性（降价增收）；|PED| < 1 缺乏弹性（提价增收，如烟草、汽油、必需品）。PES 决定因素：备用产能、库存能力、生产时间、要素替代难度。'
      },
      {
        en: 'Market failure',
        cn: '市场失灵',
        defEn: 'Occurs when the price mechanism fails to allocate resources efficiently, causing a misallocation of resources (e.g. external costs or under-provision of merit/public goods).',
        noteCn: '核心公式：Social Cost = Private Cost + External Cost；Social Benefit = Private Benefit + External Benefit。'
      },
      {
        en: 'Merit goods vs Demerit goods',
        cn: '优值品 vs 劣值品',
        defEn: 'Merit goods generate positive externalities and are under-consumed in a free market (e.g. education, healthcare). Demerit goods generate negative externalities and are over-consumed (e.g. cigarettes, alcohol).',
        noteCn: '政府对 Merit goods 采取补贴（Subsidies）或免费提供；对 Demerit goods 征收间接税（Indirect tax）、设最低价或法规禁令。'
      }
    ],
    coreConceptsCn: [
      {
        heading: '政府纠正市场失灵的 4 大工具（含局限性评价）',
        points: [
          'Indirect taxation（间接税，如烟酒税/碳税）：使供给曲线左移、价格上升、消费量减少并带来财政收入；局限：若产品缺乏弹性（PED inelastic，如香烟），消费量降幅有限且对穷人呈累退性（regressive）。',
          'Subsidies（补贴，如新能源/公共交通）：降低生产成本、供给曲线右移、价格下降消费增加；局限：政府机会成本高、企业可能依赖补贴变低效。',
          'Maximum price（最高限价，低于均衡价）：帮助低收入者买得起必需品，但会造成短缺（shortage）和黑市。',
          'Minimum price（最低限价，高于均衡价，如最低工资/酒精最低价）：抑制劣值品或保护生产/劳动者，但会造成过剩（surplus / 失业风险）。'
        ]
      }
    ],
    formulas: [
      'PED = % Change in Quantity Demanded / % Change in Price',
      'PES = % Change in Quantity Supplied / % Change in Price',
      'Social Cost = Private Cost + External Cost',
      'Social Benefit = Private Benefit + External Benefit'
    ],
    modelAnswer: {
      question: 'Analyse how an indirect tax on petrol can reduce market failure. [6]',
      answerEn:
        'Petrol consumption causes negative externalities such as air pollution and traffic congestion, meaning social costs exceed private costs [K]. An indirect tax increases the cost of supplying petrol, shifting the supply curve to the left [An].\n\nThis raises the equilibrium price of petrol and reduces the quantity demanded (contraction along the demand curve) [An]. Consequently, fewer car journeys are made, reducing carbon emissions and moving consumption closer to the socially optimal level [An]. Furthermore, the tax revenue raised can be used by the government to subsidise public transport [An].',
      explainCn:
        '标准 6 分 Analyse 链条：点出负外部性（市场失灵原因）→ 税收推高成本 → 供给左移 → 价格升、销量降 → 污染减少趋近社会最优 → 税收还可用于补贴环保！'
    }
  },
  {
    id: 'econ-s3',
    subject: 'economics',
    section: 'Section 3',
    titleCn: '微观经济决策者（货币银行、家庭、工人、企业与市场类型）',
    titleEn: 'Microeconomic Decision-Makers (Ch 15–21)',
    chapters: 'Ch 15 Money & banking · Ch 16 Households · Ch 17 Workers · Ch 18–20 Firms, Production, Costs & Objectives · Ch 21 Types of markets',
    summaryCn:
      '深入剖析经济中的五大微观主体：央行与商业银行的职能、家庭消费/储蓄/借贷动机、工资决定因素与工会、企业生产成本/规模经济/利润最大化，以及 2027 新考纲特别强化的 **Chapter 21 Types of markets**（竞争市场 Competitive markets 与垄断市场 Monopoly markets 的特征与优劣评价）。',
    keyTerms: [
      {
        en: 'Central bank vs Commercial banks',
        cn: '中央银行 vs 商业银行',
        defEn: 'A central bank manages a country\'s monetary policy, issues currency and acts as banker to the government and commercial banks (lender of last resort). Commercial banks accept deposits and make loans to households and firms.',
        noteCn: '央行不直接给普通老百姓办存款或个人贷款！央行核心职责：控利率/货币供应、发行货币、管理外汇储备、最后贷款人。'
      },
      {
        en: 'Specialisation & Division of labour',
        cn: '专业化与劳动分工',
        defEn: 'Division of labour is the breaking down of a production process into smaller, specialised tasks performed by individual workers.',
        noteCn: '优点：熟能生巧（效率高）、省培训时间、易用专用机器；缺点：单调乏味（boredom）致出错/离职、流程相互依赖（一环断全线停）。'
      },
      {
        en: 'Labour-intensive vs Capital-intensive',
        cn: '劳动密集型 vs 资本密集型',
        defEn: 'Labour-intensive production uses a high proportion of labour relative to capital; capital-intensive production relies mainly on machinery and technology.',
        noteCn: '选哪种取决于：要素相对价格（工资 vs 机器成本）、企业规模、产品性质（手工定制 vs 大规模标准品）。'
      },
      {
        en: 'Competitive market vs Monopoly',
        cn: '竞争市场 vs 垄断市场 (Ch 21)',
        defEn: 'A competitive market has many buyers and sellers, low barriers to entry and firms are price takers. A monopoly is a market structure with a single dominant firm (high barriers to entry) that is a price maker.',
        noteCn: '垄断评价（8分常考）：弊 = 限产提价、缺乏选择、效率低下；利 = 享受巨大规模经济降低成本、有超额利润投入研发创新（R&D）。'
      }
    ],
    coreConceptsCn: [
      {
        heading: '为什么不同职业工资差距大？（Ch 17 Workers）',
        points: [
          '需求面（Demand for labour）：边际产出/创造价值高（如顶尖医生、球星）、产品需求弹性小。',
          '供给面（Supply of labour）：技能门槛高/培训周期长导致供给稀缺（inelastic supply）、工作危险或枯燥需更高补偿。',
          '制度因素：工会（Trade unions）议价能力、最低工资法（National Minimum Wage）、歧视或性别差异。'
        ]
      },
      {
        heading: '企业成本与收入（Ch 20）',
        points: [
          'Total Cost (TC) = TFC + TVC；Average Cost (AC) = TC / Output（长期呈 U 型：先受规模经济下降，后受规模不经济上升）。',
          'Total Revenue (TR) = Price × Quantity；Average Revenue (AR) = TR / Q = Price；Profit = TR − TC。'
        ]
      }
    ],
    formulas: [
      'Average Cost (AC) = Total Cost / Output',
      'Total Revenue (TR) = Price × Quantity',
      'Profit = Total Revenue − Total Cost'
    ],
    modelAnswer: {
      question: 'Discuss whether or not a monopoly is always harmful to consumers. [8]',
      answerEn:
        'A monopoly may harm consumers because it faces no direct competition and is a price maker [K]. It can restrict output and charge higher prices, reducing consumer surplus and living standards [An]. Without competitive pressure, a monopoly may also become complacent, offering poorer quality goods and fewer choices [An].\n\nHowever, a monopoly can benefit consumers through economies of scale [K]. Operating on a very large scale allows the firm to lower average costs (e.g. bulk buying and technical economies), which may result in lower prices than many small competing firms could charge [An]. In addition, supernormal profits provide funds for research and development (R&D), leading to innovative and higher-quality products over time [An].\n\nTherefore, a monopoly is not always harmful; its impact depends on whether it passes cost savings to consumers and whether the government regulates its pricing.',
      explainCn:
        '8 分 Discuss 黄金模板：先写 2 条“有害”因果链（提价限产 + 缺乏竞争致质量差），再写 2 条“有益”因果链（规模经济降成本 + 利润支持 R&D 创新），最后一句点题收尾！'
    }
  },
  {
    id: 'econ-s4',
    subject: 'economics',
    section: 'Section 4',
    titleCn: '政府与宏观经济（六大目标、三大政策、增长/失业/通胀）',
    titleEn: 'Government and the Macroeconomy (Ch 22–28)',
    chapters: 'Ch 22 Macroeconomic intervention · Ch 23 Fiscal policy · Ch 24 Monetary policy · Ch 25 Supply-side policy · Ch 26 Growth · Ch 27 Unemployment · Ch 28 Inflation',
    summaryCn:
      '全书最核心、分值最重的宏观板块！**特别注意 2027 新考纲更新**：政府宏观经济目标从 5 个扩展为 **6 个**，新增了 **Environmental sustainability（环境可持续性）**！必须精通 Fiscal（财政）、Monetary（货币）、Supply-side（供给侧）三大政策如何联动调控 GDP 增长、失业率与通货膨胀，以及政策目标之间的冲突（Policy conflicts）。',
    keyTerms: [
      {
        en: 'Six Macroeconomic Aims (2027 Syllabus)',
        cn: '六大宏观经济目标（2027新考纲必背）',
        defEn: '1) Economic growth, 2) Low unemployment (full employment), 3) Low and stable inflation (price stability), 4) Balance of payments stability, 5) Redistribution of income, 6) Environmental sustainability.',
        noteCn: '高频考冲突：经济增长/降失业（刺激需求）往往会引发 Demand-pull inflation（需求拉动型通胀）和进口增加（逆差）以及环境污染！'
      },
      {
        en: 'Fiscal policy',
        cn: '财政政策',
        defEn: 'The use of taxation and government expenditure to influence the level of economic activity and achieve macroeconomic aims.',
        noteCn: '扩张性（Expansionary）：减税 + 增支（治衰退/失业，但扩大财政赤字）；紧缩性（Contractionary）：加税 + 减支（治通胀）。区分 Direct vs Indirect tax；Progressive vs Proportional vs Regressive tax。'
      },
      {
        en: 'Monetary policy',
        cn: '货币政策',
        defEn: 'The use of interest rates, money supply and exchange rates by the central bank to influence aggregate demand and macroeconomic aims.',
        noteCn: '加息 → 借贷成本升、储蓄更有吸引力 → 消费与投资降 → 总需求降 → 抑制通胀（但可能拖累增长和推高失业）。'
      },
      {
        en: 'Supply-side policy',
        cn: '供给侧政策',
        defEn: 'Government measures aimed at increasing the productive capacity (long-run aggregate supply) and efficiency of the economy.',
        noteCn: '手段：教育培训、基础设施投资、减企业税/所得税激励工作与投资、放松管制（deregulation）、私有化。最大优势：同时促增长且不引发通胀！缺点：见效慢（time lag）且前期花钱。'
      },
      {
        en: 'Inflation (Demand-pull vs Cost-push)',
        cn: '通货膨胀（需求拉动 vs 成本推动）',
        defEn: 'A sustained rise in the general price level of goods and services in an economy over a period of time, measured by the Consumer Prices Index (CPI).',
        noteCn: 'Demand-pull：总需求过旺供不应求；Cost-push：工资/原材料/能源涨价推高生产成本。后果：货币购买力缩水、出口竞争力降、菜单成本、不利于固定收入者和储户。'
      }
    ],
    coreConceptsCn: [
      {
        heading: '失业的五大类型与对症下药（Ch 27）',
        points: [
          'Cyclical（周期性失业）：经济衰退总需求不足 → 用扩张性财政/货币政策刺激需求。',
          'Structural（结构性失业）：产业衰退或技能错配 → 用供给侧政策（职业再培训、教育）。',
          'Frictional（摩擦性失业）：换工作空窗期 → 改善招聘信息渠道。',
          'Seasonal（季节性失业）：旅游/农业淡季；Technological（技术性失业）：自动化替代人工。'
        ]
      },
      {
        heading: '实际 GDP 与经济衰退（Ch 26）',
        points: [
          'Real GDP（实际 GDP）已剔除通胀影响，比 Nominal GDP 更准确反映真实产出增长。',
          'Recession（衰退）：连续两个季度（two consecutive quarters）Real GDP 负增长。'
        ]
      }
    ],
    formulas: [
      'Real GDP = (Nominal GDP / Price Index) × 100',
      'Unemployment Rate (%) = (Unemployed / Labour Force) × 100',
      'Inflation Rate (%) = [(CPI Year 2 − CPI Year 1) / CPI Year 1] × 100'
    ],
    modelAnswer: {
      question: 'Analyse how an increase in interest rates can reduce demand-pull inflation. [6]',
      answerEn:
        'An increase in interest rates is a contractionary monetary policy tool [K]. Higher interest rates make borrowing more expensive for households and firms, discouraging spending on big-ticket items and business investment [An].\n\nAt the same time, higher interest rates increase the reward for saving, encouraging households to save more and consume less [An]. Existing mortgage holders also face higher repayments, reducing their disposable income [An]. Consequently, total (aggregate) demand in the economy falls, easing upward pressure on prices and reducing demand-pull inflation [An].',
      explainCn:
        '加息抗通胀标准四步推导：借贷变贵（降投资消费）+ 储蓄回报高（降消费）+ 房贷负担重（降可支配收入）→ 总需求下降 → 需求拉动型通胀缓解！'
    }
  },
  {
    id: 'econ-s5',
    subject: 'economics',
    section: 'Section 5',
    titleCn: '经济发展（生活水平、贫困、人口与国家发展差异）',
    titleEn: 'Economic Development (Ch 29–32)',
    chapters: 'Ch 29 Living standards · Ch 30 Poverty · Ch 31 Population · Ch 32 Differences in economic development',
    summaryCn:
      '发展经济学关注“钱赚多了，老百姓真的过得更好了吗？”。必考生活水平衡量指标（Real GDP per head vs HDI 人类发展指数的优缺点）、绝对贫困与相对贫困及脱贫政策、人口变动三要素（出生率、死亡率、净移民）与人口金字塔（老龄化 vs 年轻化社会），以及发达国家与发展中国家的结构差异。',
    keyTerms: [
      {
        en: 'Human Development Index (HDI)',
        cn: '人类发展指数',
        defEn: 'A composite indicator of living standards measuring three dimensions: GNI per capita (income), life expectancy at birth (healthcare), and mean/expected years of schooling (education).',
        noteCn: '比单纯用 GDP per head 全面，但仍未衡量收入分配不均、环境污染、政治自由与犯罪率！'
      },
      {
        en: 'Absolute poverty vs Relative poverty',
        cn: '绝对贫困 vs 相对贫困',
        defEn: 'Absolute poverty is the inability to afford basic necessities for survival (food, shelter, clean water). Relative poverty means having a significantly lower income than the average household in the same society.',
        noteCn: '即使在富裕发达国家，相对贫困依然存在！脱贫措施：经济增长、教育医疗投资、最低工资、累进税+福利转移支付、吸引 FDI。'
      },
      {
        en: 'Dependency ratio',
        cn: '抚养比',
        defEn: 'The ratio of the non-working population (children and elderly) to the working-age population.',
        noteCn: '人口老龄化（Ageing population）会推高抚养比：养老金与医疗财政压力激增、劳动力短缺、税基缩小。'
      }
    ],
    coreConceptsCn: [
      {
        heading: '为什么 Real GDP per head 不能完全代表生活水平？',
        points: [
          '1. 未反映收入分配（Income distribution）：可能极少数富人拉高平均值，多数人仍贫困。',
          '2. 未计入非市场/地下经济（Informal economy）与家务劳动。',
          '3. 忽视工作时长、闲暇时间、环境污染（外部成本）和产品类型（造军火 vs 建医院）。'
        ]
      }
    ],
    formulas: [
      'Real GDP per capita = Real GDP / Total Population',
      'Natural Population Growth = Birth Rate − Death Rate'
    ],
    modelAnswer: {
      question: 'Explain two limitations of using real GDP per head as a measure of living standards. [4]',
      answerEn:
        'First, real GDP per head is only an average and does not show income distribution [K]. A country may have a high average income while the majority of its population still lives in poverty [An].\n\nSecond, it ignores non-monetary factors such as pollution, working hours and access to healthcare [K]. High output achieved through long working hours and heavy pollution may actually reduce people\'s overall quality of life [An].',
      explainCn:
        '极高频 4 分题！记住两个最稳的切入点：平均数掩盖贫富差距（income distribution）+ 忽略非货币因素（环境/工作时长/医疗教育）。'
    }
  },
  {
    id: 'econ-s6',
    subject: 'economics',
    section: 'Section 6',
    titleCn: '国际贸易与全球化（专业化、贸易保护、汇率与国际收支）',
    titleEn: 'International Trade and Globalisation (Ch 33–36)',
    chapters: 'Ch 33 Specialisation & free trade · Ch 34 Globalisation & trade restrictions · Ch 35 Foreign exchange rates · Ch 36 Current account of balance of payments',
    summaryCn:
      '把经济放进全球视野！重点掌握国家专业化与自由贸易的利弊、全球化与跨国公司（MNCs）、贸易保护工具（Tariffs 关税、Quotas 配额、Subsidies、Embargoes）及理由（保护幼稚产业 Infant industries、防倾销 Dumping、保就业）、浮动汇率决定机制与波动后果，以及国际收支经常账户（Current Account）的四大组成部分。',
    keyTerms: [
      {
        en: 'Protectionism (Tariffs & Quotas)',
        cn: '贸易保护主义（关税与配额）',
        defEn: 'Government restrictions on free international trade to protect domestic industries. A tariff is a tax on imports; a quota is a physical limit on the quantity of imports.',
        noteCn: '关税能给政府创收，配额不能；但两者都会推高国内物价、减少消费者选择，并可能招致贸易伙伴报复（retaliation）。'
      },
      {
        en: 'Floating exchange rate',
        cn: '浮动汇率制',
        defEn: 'An exchange rate system where the value of a currency is determined solely by the market forces of demand and supply in the foreign exchange market.',
        noteCn: '推高本币汇率（Appreciation）的原因：出口增加、利率升高吸引热钱（hot money）、外资直接投资（FDI）流入、投机看涨。'
      },
      {
        en: 'Current account of the balance of payments',
        cn: '国际收支经常账户',
        defEn: 'A record of a country\'s international transactions in: (1) Trade in goods (visible), (2) Trade in services (invisible), (3) Primary income (investment income/wages), (4) Secondary income (current transfers/aid).',
        noteCn: '必背 4 大项！长期逆差（Deficit）原因：通胀高致出口贵、汇率过强、国内消费过旺爱买进口货、产品缺乏竞争力。'
      }
    ],
    coreConceptsCn: [
      {
        heading: '如何纠正经常账户逆差（Current Account Deficit）？',
        points: [
          '1. 紧缩性财政/货币政策：压低国内收入与消费，减少进口需求（副作用：拖累经济增长与就业）。',
          '2. 贸易保护（关税/配额）：直接限制进口（副作用：推高通胀与遭报复）。',
          '3. 汇率贬值（Depreciation）：使出口更便宜、进口更贵（前提：进出口需求具有价格弹性）。',
          '4. 供给侧政策（最治本）：教育、创新、提效率，长期提升出口产品质量与国际竞争力。'
        ]
      }
    ],
    formulas: [
      'Current Account Balance = Trade in Goods + Trade in Services + Primary Income + Secondary Income',
      'SPICED: Strong Currency → Imports Cheaper, Exports Dearer'
    ],
    modelAnswer: {
      question: 'Discuss whether or not a government should impose tariffs on imported goods. [8]',
      answerEn:
        'Imposing tariffs raises the price of imported goods, making domestic products relatively more competitive [K]. This can protect domestic infant industries and preserve local jobs, reducing unemployment [An]. In addition, tariffs generate tax revenue for the government and can help reduce a current account deficit by cutting import expenditure [An].\n\nHowever, tariffs increase the price of imported consumer goods and raw materials, leading to cost-push inflation and higher living costs for households [An]. Domestic firms may also become less efficient without foreign competition, and trading partners may retaliate by imposing tariffs on the country\'s exports, harming export industries [An].\n\nOverall, tariffs may be justified temporarily to protect infant industries or prevent dumping, but long-term protectionism usually reduces efficiency and consumer welfare.',
      explainCn:
        '8 分经典贸易保护题：正方（保幼稚产业与就业 + 增税收/减逆差），反方（推高物价/成本型通胀 + 缺乏竞争变低效 + 遭贸易报复），最后给条件性总结！'
    }
  }
];
