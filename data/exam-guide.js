// 考试方式与高分答题策略（基于 2024 June 0450/11 真题与 Cambridge IGCSE 官方评分标准）
window.IGCSE_DATA = window.IGCSE_DATA || {};
window.IGCSE_DATA.EXAM_GUIDE = {
  title: 'IGCSE 考试方式与高分作答指南',
  subtitle: '结合 2024 年 6 月 Business Studies Paper 11 真题与 Economics (2027新考纲) 评分标准',
  paperStructure: {
    title: 'Paper 1 试卷结构拆解（以你附上的 0450/11 June 2024 为例）',
    summaryCn:
      'Paper 1（Short Answer and Data Response）时长 1 小时 30 分钟，满分 80 分，占总成绩 50%。全卷共 4 道大题，每道大题给一段真实商业情境（如 FBM、ADN、IDT、CFG）并附带少量数据表格，每题包含 (a)(b)(c)(d)(e) 五个固定递增难度的小题（共 20 分/题）。',
    breakdown: [
      {
        part: '(a) Define / State',
        marks: '2 分',
        ao: 'AO1 Knowledge（纯知识点）',
        cnTip: '不需要联系案例！写出精准的英文教材定义即可拿满 2 分（通常 1 个核心特征 1 分 + 1 个补充限定 1 分）。',
        enTemplate: '"[Term] is [core definition] which [key feature / purpose]."',
        example: 'Define "profit": The surplus of total revenue over total costs over a given period of time. (Total revenue − Total costs).'
      },
      {
        part: '(b) Identify / Calculate',
        marks: '2 分',
        ao: 'AO1 / AO2（知识或简单计算/图表提取）',
        cnTip: 'Identify 只需简短写出两个准确名词/短语，无需长篇解释；Calculate 务必写出公式和计算过程（即使算错最终数，正确公式/步骤也能拿 1 分），注意单位（$、%、m）。',
        enTemplate: 'Calculation: Formula → Substitution → Final Answer with unit ($ / %).',
        example: 'Working capital (2023) = Current assets − Current liabilities = $420m − $280m = $140m.'
      },
      {
        part: '(c) Outline / Identify & Explain',
        marks: '4 分',
        ao: '2 Knowledge + 2 Application（知识点 + 结合案例）',
        cnTip: '这是最容易丢 Application 分的题型！写完 1 个知识点（1 分），必须把题目里的企业名称、产品、数据带进去（+1 分）。总共写 2 点 = 4 分。',
        enTemplate: 'Point 1: [Knowledge]. For example, [Company name] sells [product/data from case], so [application].',
        example: 'One benefit is that full-time employees are easier to communicate with [K], helping ADN coordinate staff across its 5 food shops [App].'
      },
      {
        part: '(d) Explain',
        marks: '6 分',
        ao: '2 Knowledge + 2 Application + 2 Analysis（知识点 + 案例 + 因果链）',
        cnTip: '每个要点 3 分 = 1 分知识点 [K] + 1 分结合案例 [App] + 1 分推导结果 [An]（用 "which leads to / resulting in / therefore" 写出对成本、销量、利润或声誉的后续影响）。写 2 个完整要点拿满 6 分。',
        enTemplate: 'Point: [K]. Because [Company] [App from case], this leads to [An: impact on costs / sales / efficiency / profit].',
        example: 'Holding high inventory ensures FBM never runs out of materials [K] when building its 300 boats per year [App], so production is not delayed and orders are met on time [An].'
      },
      {
        part: '(e) Justify / Evaluate / Consider',
        marks: '6 分',
        ao: '2 Knowledge + 2 Analysis + 2 Evaluation（正反分析 + 明确结论）',
        cnTip: '必须“双面分析 + 明确站队”！先写方案 A/做法的优点与缺点（带因果链），再对比另一面，最后用 "Therefore, I recommend / Overall, yes/no because..." 给出基于案例关键信息的最终判断（绝不能模棱两可）。',
        enTemplate: 'On one hand, [Advantage + An]. However, [Disadvantage + An]. Overall, [clear decision] is better because [most decisive reason].',
        example: 'Overall, being ethical will not always lead to lower profit because although ethical cocoa beans cost more in the short run, stronger brand image and loyal customers can increase sales and long-term revenue.'
      }
    ]
  },
  economicsExamGuide: {
    title: 'IGCSE Economics (0455 / 2027 新考纲) 答题规则对比',
    summaryCn:
      'Economics 包含 Paper 1（选择题 30 题，30%）和 Paper 2（Structured Questions，70%，含 1 道必答材料题 + 3 道选答题）。答题高度重视“经济因果链（Chain of Analysis）”与“2027 新考纲六大宏观目标（含环境可持续性）”。',
    commandWords: [
      { word: 'Define (2m)', cn: '精准写出经济学定义，最好包含核心限定词（如 "at a given price", "over a period of time", "next best alternative forgone"）。' },
      { word: 'Explain (4m)', cn: '通常需要 2 个要点，每个要点“1 分点出原因 + 1 分解释机制”（如需求曲线如何移动、价格如何变化）。' },
      { word: 'Analyse (6m)', cn: '深度因果链分析！必须一步步推导（A → B → C → D），涉及图表题（如供需图、PPC、市场失灵）时，必须标注坐标轴、曲线移动方向和新旧均衡点。' },
      { word: 'Discuss whether or not... (8m)', cn: '8 分论述题 = 最多 5 分正方/反方分析（单边最多给 5 分，必须两边都写！）+ 清晰的多步因果链。写 2 个正方深度链条 + 2 个反方深度链条即可冲高分。' }
    ]
  },
  goldenRules: [
    {
      title: '1. 中文想逻辑，英文套骨架',
      detail: '复习时用中文彻底搞懂“为什么会这样”（因果逻辑），落笔时直接调用高频英文连接词：This leads to... / As a result... / Therefore... / However, this depends on...'
    },
    {
      title: '2. 永远别忘 Application（案例锚点）',
      detail: 'Business Studies 只要题目给了公司名、员工数、产品类型、财务数据，(c)(d)(e) 题里每一段都必须提到至少一个案例细节，否则直接扣掉 1/3 分数！'
    },
    {
      title: '3. 算术题“公式 → 代入 → 单位”三步走',
      detail: '不要只写一个裸数字！写出公式、代入数字、带好单位（$ / % / units / days），哪怕按错计算器也能保底拿步骤分。'
    },
    {
      title: '4. 评价题（Justify / Discuss）必须“有取舍”',
      detail: '只写优点最多拿一半分。必须写 "However..." 指出风险、机会成本或前提条件（例如：depends on price elasticity / depends on whether the firm has enough finance），再给明确结论。'
    }
  ]
};
