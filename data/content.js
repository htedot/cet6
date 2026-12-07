/* 六级写译备考台 · 2026.12
   数据层：全部内联为全局变量，file:// 直接双击可用，无需服务器、无 CORS */
window.CET = {
  meta: {
    examDate: '2026-12-12',
    builtAt: '2026-12-07',
    jaccardWriting: 0.38,
    jaccardTranslation: 0.38,
    orgConsensus: 0.22,
    orgs: ['新东方', '海文'],
    disclaimer: '机构引证全部来自搜索引擎摘要（web_fetch 返回 HTTP 402），无原卷级证据，正文中段未逐字核；本工具内范文与译文均为自撰，非机构原文。'
  },

  /* ============ 写作 ============ */
  writing: [
    {
      id: 'W1', title: '人工智能', star: 1, kind: 'org', cat: '科技与媒介',
      sources: [{ org: '新东方', n: 1, level: '单篇', note: '六级六话题第1 + 王江涛20篇第1，双线第1' }],
      judged: '写作侧唯一有机构明确背书的题材，且两条产品线都排第一。',
      prompts: [
        { en: 'With the rapid development of artificial intelligence, there is a growing concern that people may become overly dependent on it.', type: '现象分析', angle: '依赖' },
        { en: 'Some people believe that AI will free us from routine work; others fear that it will weaken our ability to think. What is your opinion?', type: '观点论证', angle: '利弊' },
        { en: 'In an era of artificial intelligence, it is increasingly important for young people to use the technology responsibly.', type: '价值倡导', angle: '责任' }
      ],
      points: [
        { en: 'AI saves time on repetitive tasks, freeing us for creative work.', zh: 'AI 把重复劳动的时间还给人，让人去做创造性的事。' },
        { en: 'Over-dependence gradually erodes judgement, curiosity and patience.', zh: '过度依赖会慢慢侵蚀判断力、好奇心与耐心。' },
        { en: 'The tool itself is neutral; what matters is how we use it.', zh: '工具本身中性，关键在于怎么用。' },
        { en: 'Schools should teach students to question AI-generated answers rather than accept them.', zh: '学校应教学生质疑 AI 给的答案，而不是照单全收。' },
        { en: 'Keeping the human in the loop preserves responsibility and accountability.', zh: '让人留在回路里，责任才有归属。' },
        { en: 'A sensible attitude is partnership, not surrender.', zh: '理性的态度是协作，不是投降。' }
      ],
      words: [
        { en: 'artificial intelligence', zh: '人工智能' }, { en: 'over-dependence', zh: '过度依赖' },
        { en: 'algorithm', zh: '算法' }, { en: 'automate', zh: '使自动化' },
        { en: 'efficiency', zh: '效率' }, { en: 'creativity', zh: '创造力' },
        { en: 'critical thinking', zh: '批判性思维' }, { en: 'judgement', zh: '判断力' },
        { en: 'erode', zh: '侵蚀' }, { en: 'outsource', zh: '外包' },
        { en: 'in the loop', zh: '在决策回路中' }, { en: 'accountability', zh: '责任归属' },
        { en: 'responsible use', zh: '负责任地使用' }, { en: 'double-edged sword', zh: '双刃剑' },
        { en: 'strike a balance', zh: '取得平衡' }
      ],
      materials: [
        { text: '某高校调查显示，超过六成学生用过生成式 AI 完成作业初稿，但只有不到两成会逐句核对。', note: '示意素材，非官方统计，考场可改述为 “a recent survey suggests…”' },
        { text: '航空业早有先例：自动驾驶普及后，飞行员手动操控能力下降，行业因此强制保留手飞训练。', note: '可类比论证“技能退化”' }
      ],
      essay: {
        skeleton: [
          'a quiet worry has spread: are we outsourcing our thinking to machines?',
          'The concern is not groundless. Dependence creeps in through convenience.',
          'What is worse, over-reliance blunts the very skills that made the tools useful in the first place.',
          'Yet the answer is not to refuse the technology. It is to keep the human in the loop.',
          'A tool is only as wise as the hand that holds it.'
        ],
        paras: [
          'When an AI can draft an email in three seconds and a navigation app plans a route better than we can, <mark>a quiet worry has spread: are we outsourcing our thinking to machines?</mark>',
          '<mark>The concern is not groundless. Dependence creeps in through convenience.</mark> A student who asks AI to outline every essay gradually loses the habit of structuring an argument; a designer who lets algorithms pick colours stops trusting her own eye. <mark>What is worse, over-reliance blunts the very skills that made the tools useful in the first place</mark> — judgement, curiosity and the patience to sit with a hard problem.',
          '<mark>Yet the answer is not to refuse the technology. It is to keep the human in the loop.</mark> Let AI handle what it does well — searching, translating, summarising — and reserve for yourself what defines you: deciding what matters, questioning the result, and taking responsibility for it.',
          '<mark>A tool is only as wise as the hand that holds it.</mark> In the age of AI, the most valuable skill may be knowing when to switch it off.'
        ],
        reusable: [
          'The concern is not groundless. … creeps in through convenience.',
          'Yet the answer is not to refuse X. It is to keep the human in the loop.',
          'A tool is only as wise as the hand that holds it.'
        ]
      }
    },
    {
      id: 'W2', title: '短视频', star: 1, kind: 'org', cat: '科技与媒介',
      sources: [{ org: '新东方', n: 1, level: '单篇', note: '六级六话题第2' }],
      judged: '与 AI 同属“科技与媒介”，两题可共用一半词汇。',
      prompts: [
        { en: 'As short videos become increasingly popular, there is a growing awareness of the importance of using them wisely.', type: '现象分析', angle: '时间管理' },
        { en: 'Some argue that short videos enrich our spare time; others say they fragment our attention.', type: '观点论证', angle: '注意力' }
      ], points: [], words: [], materials: [], essay: null
    },
    {
      id: 'W3', title: '经济发展与环境保护', star: 1, kind: 'org', cat: '国家叙事与生态',
      sources: [{ org: '新东方', n: 1, level: '单篇', note: '六级六话题第6' }],
      judged: '与 2026.06 第1套“热爱自然”同族，可复用城市化素材。',
      prompts: [{ en: 'While pursuing economic development, we should bear in mind the importance of protecting the environment.', type: '价值倡导', angle: '绿色转型' }],
      points: [], words: [], materials: [], essay: null
    },
    {
      id: 'W4', title: '传统文化', star: 7, kind: 'org', cat: '国家叙事与生态',
      sources: [{ org: '新东方', n: 1, level: '单篇', note: '六级六话题第5' }],
      judged: '我降权：2026.06 第1套文化自信刚考，同族不连考。',
      prompts: [{ en: 'Faced with growing globalization, students realize that a deep understanding of traditional Chinese culture helps cultivate cultural confidence.', type: '价值倡导', angle: '文化自信（2026.06 原题）' }],
      points: [], words: [], materials: [], essay: null
    },
    {
      id: 'W5', title: '中国梦与理想实现', star: 7, kind: 'org', cat: '国家叙事与生态',
      sources: [{ org: '新东方', n: 1, level: '单篇', note: '六级六话题第3' }],
      judged: '我降权：2025.12 第1套原题，同题不连考。',
      prompts: [{ en: 'While striving for the Chinese Dream, young people enjoy more opportunities to realize their self-worth.', type: '价值倡导', angle: '个人与国家（2025.12 原题）' }],
      points: [], words: [], materials: [], essay: null
    },
    {
      id: 'W6', title: '文科的重要性', star: 8, kind: 'org', cat: '科技与媒介',
      sources: [{ org: '新东方', n: 1, level: '单篇', note: '六级六话题第4' }],
      judged: '我不认：与 2026.06 文化自信高度重叠，且四级话题无此项，疑为凑数位。按你的要求仍完整保留五要素。',
      prompts: [{ en: 'In an age dominated by technology, some people question the value of the humanities. What is your view?', type: '观点论证', angle: '人文素养' }],
      points: [], words: [], materials: [], essay: null
    },
    {
      id: 'W7', title: '独立思考与批判性思维', star: 1, kind: 'ext', cat: '青年成长与能力',
      sources: [{ org: '无', n: 0, level: '无背书', note: '2026-12 场次未检索到任何机构押题' }],
      judged: '0 家背书，我排第一。押它＝跟我对赌，不是跟机构对赌。',
      prompts: [
        { en: 'In an era of information explosion, it is increasingly important for young people to develop the ability to think independently.', type: '价值倡导', angle: '信息过载' },
        { en: 'As AI provides ready-made answers, some people worry that independent thinking is declining. What is your opinion?', type: '现象分析', angle: 'AI 时代' }
      ],
      points: [
        { en: 'Independent thinking is the first defence against misinformation.', zh: '独立思考是抵御错误信息的第一道防线。' },
        { en: 'Those who simply repeat what they hear are easily steered by algorithms and public opinion.', zh: '只会复述听来的话的人，最容易被算法和舆论牵着走。' },
        { en: 'Thinking independently means questioning, comparing sources and weighing evidence, not opposing everything.', zh: '独立思考是质疑、比对来源、权衡证据，而不是凡事唱反调。' },
        { en: 'The courage to hold a different view keeps a person from herd mentality.', zh: '敢于持不同意见，人才不会陷入从众心理。' },
        { en: 'Original ideas come from people who dare to challenge the standard answer.', zh: '原创的想法来自敢于挑战标准答案的人。' },
        { en: 'It may cost short-term popularity, but it builds long-term judgement.', zh: '短期可能不被认同，长期却养成了判断力。' }
      ],
      words: [
        { en: 'critical thinking', zh: '批判性思维' },
        { en: 'independent judgement', zh: '独立判断' },
        { en: 'information overload', zh: '信息过载' },
        { en: 'echo chamber', zh: '回音室（同质信息圈）' },
        { en: 'herd mentality', zh: '从众心理' },
        { en: 'blindly follow', zh: '盲目跟随' },
        { en: 'question the authority', zh: '质疑权威' },
        { en: 'verify the source', zh: '核实来源' },
        { en: 'multiple perspectives', zh: '多角度' },
        { en: 'make an informed decision', zh: '在知情基础上做决定' },
        { en: 'groupthink', zh: '群体思维' },
        { en: 'conformity', zh: '从众' },
        { en: 'discernment', zh: '辨别力' },
        { en: 'form one\'s own opinion', zh: '形成自己的观点' },
        { en: 'think for oneself', zh: '为自己思考' }
      ],
      materials: [
        { text: '算法推荐按“你喜欢的”投喂，久之只看到同类观点，人以为自己在看世界，其实在看镜子。', note: '可作“回音室”例证，一句带过即可' },
        { text: '2016 年六级真题考过“创造力”，2018 年考过“质疑权威”，2020 年考过“行动”，能力类题目几乎每两年回来一次。', note: '考场不用写年份，只需说明这是反复出现的主题' }
      ],
      essay: {
        skeleton: [
          'In an era of information explosion, it is increasingly important for young people to develop the ability to think independently.',
          'We are exposed to enormous amounts of information daily, much of it unverified.',
          'It is no longer an optional virtue but a basic survival skill.',
          'Social media pushes us into echo chambers where everyone agrees.',
          'Admittedly, thinking independently may sometimes make us feel isolated.'
        ],
        paras: [
          '<mark>In an era of information explosion, it is increasingly important for young people to develop the ability to think independently.</mark> <mark>We are exposed to enormous amounts of information daily, much of it unverified</mark>, and those who simply accept what they are told are likely to be misled. I believe independent thinking is <mark>no longer an optional virtue but a basic survival skill</mark>.',
          'To begin with, independent thinking enables us to tell fact from opinion. When news spreads rapidly online, only those who question its source and compare different reports avoid being fooled. Secondly, it protects us from herd mentality. <mark>Social media pushes us into echo chambers where everyone agrees</mark>, and the courage to hold a different opinion keeps our judgement alive. Finally, independent thinking is the source of innovation. Students who dare to challenge the standard answer are most likely to produce original ideas.',
          '<mark>Admittedly, thinking independently may sometimes make us feel isolated</mark>, especially when our view differs from the majority. But this is a small price to pay. As college students, we should read widely, listen to both sides, and form our own conclusions rather than repeat what others say.'
        ],
        reusable: [
          'In an era of information explosion, it is increasingly important for young people to develop the ability to …',
          'We are exposed to enormous amounts of information daily, much of it unverified.',
          'Only those who question its source and compare different reports can avoid being fooled.',
          'Social media pushes us into echo chambers where everyone agrees.',
          'As college students, we should … rather than repeat what others say.'
        ]
      }
    },
    { id: 'W8', title: '终身学习', star: 1, kind: 'ext', cat: '青年成长与能力', sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }], judged: '2022.06 考过“学新技能”，属旧题回炉候选。', prompts: [], points: [], words: [], materials: [], essay: null },
    { id: 'W9', title: '合作与团队精神', star: 1, kind: 'ext', cat: '青年成长与能力', sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }], judged: '0 家背书。', prompts: [], points: [], words: [], materials: [], essay: null },
    { id: 'W10', title: '心理健康', star: 5, kind: 'ext', cat: '青年成长与能力', sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }], judged: '0 家，但社会议题近年上行。', prompts: [], points: [], words: [], materials: [], essay: null },
    { id: 'W11', title: '信息辨伪', star: 5, kind: 'ext', cat: '科技与媒介', sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }], judged: '0 家，与 AI 同族可复用素材。', prompts: [], points: [], words: [], materials: [], essay: null },
    { id: 'W12', title: '诚信', star: 5, kind: 'ext', cat: '价值观与公共生活', sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }], judged: '0 家。', prompts: [], points: [], words: [], materials: [], essay: null },
    { id: 'W13', title: '志愿服务', star: 5, kind: 'ext', cat: '价值观与公共生活', sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }], judged: '0 家，与 2026.06 第3套“责任感”邻近。', prompts: [], points: [], words: [], materials: [], essay: null }
  ],

  /* ============ 翻译 ============ */
  translation: [
    {
      id: 'T1', title: '汉字与书法', star: 3, kind: 'org', cat: '传统文化与艺术',
      sources: [
        { org: '新东方', n: 1, level: '单篇', note: '2026-11-23 六级三主题第1；4 篇同源' },
        { org: '海文', n: 1, level: '单篇', note: '2026-12-03 并入“印章篆刻与汉字文化”' }
      ],
      judged: '全场唯一两家机构同时押、且两家都放第一位的题材。硬共识。',
      words: [
        { cat: '专名', en: 'Chinese characters', zh: '汉字' },
        { cat: '专名', en: 'calligraphy', zh: '书法' },
        { cat: '专名', en: 'oracle bone inscriptions', zh: '甲骨文' },
        { cat: '专名', en: 'regular script', zh: '楷书' },
        { cat: '专名', en: 'running script', zh: '行书' },
        { cat: '专名', en: 'cursive script', zh: '草书' },
        { cat: '专名', en: 'clerical script', zh: '隶书' },
        { cat: '专名', en: 'seal script', zh: '篆书' },
        { cat: '专名', en: 'writing brush', zh: '毛笔' },
        { cat: '专名', en: 'rice paper', zh: '宣纸' },
        { cat: '专名', en: 'ink stick', zh: '墨' },
        { cat: '专名', en: 'inkstone', zh: '砚台' },
        { cat: '专名', en: 'rubbing', zh: '碑帖' },
        { cat: '专名', en: "UNESCO's Representative List of the Intangible Cultural Heritage of Humanity", zh: '联合国教科文组织人类非物质文化遗产代表作名录' },
        { cat: '动作', en: 'originate in', zh: '起源于' },
        { cat: '动作', en: 'evolve over centuries', zh: '历经数百年演变' },
        { cat: '动作', en: 'be passed down from generation to generation', zh: '代代相传' },
        { cat: '动作', en: 'embody', zh: '体现' },
        { cat: '动作', en: 'carry profound cultural meaning', zh: '承载深厚文化内涵' },
        { cat: '动作', en: 'stress the balance of strokes', zh: '讲究笔画平衡' },
        { cat: '动作', en: 'handle the brush', zh: '运笔' },
        { cat: '动作', en: 'copy the masterpieces', zh: '临摹名作' },
        { cat: '动作', en: 'inscribe on', zh: '列入、铭刻于' },
        { cat: '评价', en: 'unique', zh: '独特的' },
        { cat: '评价', en: 'a treasure of Chinese culture', zh: '中华文化瑰宝' },
        { cat: '评价', en: 'aesthetic value', zh: '审美价值' },
        { cat: '评价', en: 'cultivate one\'s mind', zh: '修身养性' },
        { cat: '评价', en: 'cultural identity', zh: '文化认同' },
        { cat: '评价', en: 'graceful and vigorous', zh: '飘逸而有力' },
        { cat: '数据', en: 'more than three thousand years', zh: '三千多年' },
        { cat: '数据', en: 'the Shang Dynasty', zh: '商朝' },
        { cat: '数据', en: 'UNESCO', zh: '联合国教科文组织' },
        { cat: '数据', en: 'inscribed in 2009', zh: '2009 年列入' },
        { cat: '数据', en: 'over one hundred million practitioners', zh: '上亿习练者（示意）' }
      ],
      sentences: [
        { type: '开头', en: 'Chinese calligraphy, which dates back more than three thousand years, is widely regarded as one of the finest treasures of Chinese culture.', zh: '中国书法可追溯至三千多年前，被公认为中华文化最精美的瑰宝之一。' },
        { type: '开头', en: 'As a unique art form, calligraphy has been passed down from generation to generation and has become part of Chinese cultural identity.', zh: '书法作为一种独特的艺术形式代代相传，已成为中国文化认同的一部分。' },
        { type: '数据', en: 'The art reached its peak in the Tang Dynasty, when masters developed the regular, the running and the cursive scripts.', zh: '这一艺术在唐代达到顶峰，大师们发展出楷书、行书与草书。' },
        { type: '数据', en: "In 2009, Chinese calligraphy was inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity.", zh: '2009 年，中国书法被列入联合国教科文组织人类非物质文化遗产代表作名录。' },
        { type: '收尾', en: 'Practising calligraphy not only improves handwriting but also cultivates patience and a sense of beauty.', zh: '练习书法不仅能改善书写，还能培养耐心与美感。' },
        { type: '收尾', en: 'Today, as more and more young people take up the brush, this ancient art is finding new life in the modern world.', zh: '如今，随着越来越多年轻人拿起毛笔，这门古老艺术在现代世界焕发新生。' }
      ],
      template: {
        open: 'Chinese calligraphy, which dates back more than three thousand years, is widely regarded as one of the finest treasures of Chinese culture.',
        close: 'Today, as more and more young people take up the brush, this ancient art is finding new life in the modern world.'
      }
    },
    {
      id: 'T2', title: '数字消费', star: 2, kind: 'org', cat: '现代科技与产业',
      sources: [
        { org: '新东方', n: 1, level: '单篇', note: '2026-11-23 六级三主题第3（明确为六级）' },
        { org: '海文', n: 1, level: '单篇', note: '2026-12-03 与“银发经济”合并为一条' }
      ],
      judged: '两家押但口径冲突：新东方把银发划给四级，六级只押数字消费。押“数字消费”比押“银发经济”稳。',
      words: [], sentences: [], template: null
    },
    {
      id: 'T3', title: '印章篆刻', star: 2, kind: 'org', cat: '传统文化与艺术',
      sources: [{ org: '海文', n: 1, level: '单篇', note: '2026-12-03，与“汉字文化”合并，非独立题材' }],
      judged: '与汉字书法同源，是同一文化簇的第二落点；单押风险高于书法，可与 T1 共用一半词。',
      words: [], sentences: [], template: null
    },
    {
      id: 'T4', title: '全民健身与体育强国', star: 2, kind: 'org', cat: '社会民生与治理',
      sources: [{ org: '新东方', n: 1, level: '单篇', note: '2026-11-23 六级三主题第2' }],
      judged: '政策/社会族，与上场科技族互补。海文未提。',
      words: [
        { cat: '政策与概念', en: 'Fitness for all', zh: '全民健身' },
        { cat: '政策与概念', en: 'the national fitness campaign', zh: '全民健身运动' },
        { cat: '政策与概念', en: 'an important national strategy', zh: '国家重要战略' },
        { cat: '政策与概念', en: 'the building of a Healthy China', zh: '健康中国建设' },
        { cat: '政策与概念', en: 'a leading sporting nation', zh: '体育强国' },
        { cat: '政策与概念', en: 'public fitness facilities', zh: '公共健身设施' },
        { cat: '政策与概念', en: 'be open to the public free of charge', zh: '免费向公众开放' },
        { cat: '政策与概念', en: 'raise public health awareness', zh: '提高公众健康意识' },
        { cat: '运动与场所', en: 'physical exercise', zh: '体育锻炼' },
        { cat: '运动与场所', en: 'work out', zh: '锻炼' },
        { cat: '运动与场所', en: 'jog', zh: '慢跑' },
        { cat: '运动与场所', en: 'practise tai chi', zh: '打太极' },
        { cat: '运动与场所', en: 'square dancing', zh: '广场舞' },
        { cat: '运动与场所', en: 'fitness equipment', zh: '健身器材' },
        { cat: '运动与场所', en: 'sports venue', zh: '体育场馆' },
        { cat: '运动与场所', en: 'community', zh: '社区' },
        { cat: '运动与场所', en: 'gym', zh: '健身房' },
        { cat: '效果与意义', en: 'strengthen one\'s physique', zh: '增强体质' },
        { cat: '效果与意义', en: 'build up one\'s body', zh: '强身健体' },
        { cat: '效果与意义', en: 'relieve stress', zh: '缓解压力' },
        { cat: '效果与意义', en: 'enrich community life', zh: '丰富社区生活' },
        { cat: '效果与意义', en: 'improve the quality of life', zh: '提高生活质量' },
        { cat: '效果与意义', en: 'lead a healthy lifestyle', zh: '过健康的生活方式' },
        { cat: '效果与意义', en: 'be in full swing', zh: '蓬勃开展' },
        { cat: '效果与意义', en: 'make steady progress', zh: '稳步推进' },
        { cat: '人群与数据', en: 'residents', zh: '居民' },
        { cat: '人群与数据', en: 'people of all ages', zh: '各年龄段的人' },
        { cat: '人群与数据', en: 'the elderly', zh: '老年人' },
        { cat: '人群与数据', en: 'white-collar workers', zh: '白领' },
        { cat: '人群与数据', en: 'a growing number of', zh: '越来越多的' },
        { cat: '人群与数据', en: 'per capita', zh: '人均' }
      ],
      sentences: [
        { type: '开头', en: 'In recent years, as living standards improve, a growing number of people have come to realize the importance of physical exercise.', zh: '近年来，随着生活水平提高，越来越多的人开始认识到体育锻炼的重要性。' },
        { type: '政策', en: 'Fitness for all is an important national strategy, and the building of a Healthy China is making steady progress.', zh: '全民健身是国家的重要战略，健康中国建设正在稳步推进。' },
        { type: '场景', en: 'In the early morning and at dusk, residents can be seen jogging, practising tai chi and doing square dancing in parks.', zh: '清晨和傍晚，公园里随处可见慢跑、打太极和跳广场舞的居民。' },
        { type: '投入', en: 'The government has built a large number of public fitness facilities and opened school sports venues to the public free of charge.', zh: '政府修建了大量公共健身设施，并免费向公众开放学校的体育场馆。' },
        { type: '效果', en: "Regular exercise not only strengthens people's physique but also relieves stress and enriches community life.", zh: '经常锻炼不仅能增强体质，还能缓解压力、丰富社区生活。' },
        { type: '收尾', en: 'A healthy lifestyle has become part of everyday life for people of all ages.', zh: '健康的生活方式已成为各年龄段人群日常生活的一部分。' }
      ],
      template: {
        open: 'In recent years, as living standards improve, a growing number of people have come to realize the importance of physical exercise.',
        close: 'A healthy lifestyle has become part of everyday life for people of all ages.'
      }
    },
    {
      id: 'T5', title: '银发经济', star: 5, kind: 'org', cat: '社会民生与治理',
      sources: [{ org: '海文', n: 1, level: '单篇', note: '2026-12-03，与数字消费合并' }],
      judged: '已降权：新东方将其划归四级，六级侧无第二家背书。',
      words: [], sentences: [], template: null
    },
    {
      id: 'T6', title: '人形机器人与具身智能', star: 5, kind: 'org', cat: '现代科技与产业',
      sources: [{ org: '海文', n: 1, level: '单篇', note: '2026-12-03 六级6主题之首' }],
      judged: '单一机构但排首位，属高潜力低共识。',
      words: [], sentences: [], template: null
    },
    {
      id: 'T7', title: '中国航天与空间站', star: 6, kind: 'org', cat: '现代科技与产业',
      sources: [{ org: '海文', n: 1, level: '单篇', note: '2026-12-03' }],
      judged: '我不认：2026.06 第1套无人机、第3套科技医疗，科技族整族刚考完。',
      words: [], sentences: [], template: null
    },
    {
      id: 'T8', title: '新质生产力与制造业升级', star: 6, kind: 'org', cat: '现代科技与产业',
      sources: [{ org: '海文', n: 1, level: '单篇', note: '2026-12-03' }],
      judged: '部分不认：概念空、文化负载低，六级更爱具体物。',
      words: [], sentences: [], template: null
    },
    {
      id: 'T9', title: '远程医疗与智慧医疗', star: 6, kind: 'org', cat: '社会民生与治理',
      sources: [{ org: '海文', n: 1, level: '单篇', note: '2026-12-03' }],
      judged: '我不认：2026.06 第3套就是科技医疗，刚考。',
      words: [], sentences: [], template: null
    },
    {
      id: 'T10', title: '非物质文化遗产数字化传播', star: 5, kind: 'org', cat: '传统文化与艺术',
      sources: [{ org: '无', n: 0, level: '仅举例', note: '新东方 2026-11-12 只在“传统文化+科技融合”的举例句中出现，非独立押题' }],
      judged: '已降权：0 家独立押题。作融合题载体准备，不作独立题材单押。',
      words: [], sentences: [], template: null
    },
    {
      id: 'T11', title: '新能源汽车与充电基础设施', star: 1, kind: 'ext', cat: '现代科技与产业',
      sources: [{ org: '无', n: 0, level: '无背书', note: '2026-12 场次无机构押' }],
      judged: '纯我的判断：具体物 + 数据足 + 政策强，符合六级翻译口味。押它＝跟我对赌。',
      words: [], sentences: [], template: null
    },
    {
      id: 'T12', title: '城市绿道与公园城市', star: 5, kind: 'ext', cat: '社会民生与治理',
      sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }],
      judged: '纯我的判断。与 2026.06 第1套“热爱自然/城市化”邻近。',
      words: [], sentences: [], template: null
    },
    {
      id: 'T13', title: '农村电商与直播带货', star: 6, kind: 'prec', cat: '现代科技与产业',
      sources: [{ org: '真题', n: 1, level: '真题', note: '2026-06 第2套已考' }],
      judged: '参照项，不押：刚考过。留作素材与词汇储备。',
      words: [], sentences: [], template: null
    }
  ],

  /* ============ 真题年表 ============ */
  timeline: [
    { d: '2026.06', w: ['文化自信（Faced with…）', '热爱自然/城市化（With the trend of…）', '责任感（In an era of…）'], t: ['无人机', '农村电商·直播带货', '科技医疗·远程医疗'] },
    { d: '2025.12', w: ['中国梦（While striving…）', '教师的影响', '提前准备的重要性'], t: ['尊老敬老', '自强自立', '节俭'] },
    { d: '2025.06', w: ['AI 与创造力', '社交媒体的正确使用', '职业准备'], t: ['二十四节气', '水资源与南水北调', '粤港澳大湾区'] },
    { d: '2024.12', w: ['目标与现实（To increase…）', '(待补充)', '(待补充)'], t: ['北斗导航', '(待补充)', '中国航天成就'] },
    { d: '2024.06', w: ['自主学习', '社会实践与理论同等重要', '数字素养'], t: ['张骞出使西域', '中国传统婚礼', '(待补充)'] },
    { d: '2023.12', w: ['老年人的价值（With their valuable…）', '(待补充)', '(待补充)'], t: ['人口老龄化与养老', '(待补充)', '(待补充)'] },
    { d: '2023.06', w: ['(待补充)', '(待补充)', '(待补充)'], t: ['城市发展与宜居城市', '贴春联', '文化产品走向全球'] },
    { d: '2022.06', w: ['环保生活方式', '学新技能', '帮助他人'], t: ['赵州桥', '(待补充)', '(待补充)'] }
  ],

  /* ============ 三条铁律 ============ */
  rules: [
    { t: '写作＝抄题干＋三段', d: '题干给的英文句原样当第一句，然后 150–200 词三段：现象／原因／主张。别自创开头。' },
    { t: '翻译＝整段连排', d: '180–200 汉字无分段，切 5–7 句译。先主干后修饰，四字格降级成“形容词＋名词”。' },
    { t: '同族不连考', d: '翻译族际交替：2025.12 文化 → 2026.06 科技 → 2026.12 文化（推断）。写作同题不连考。' }
  ]
};