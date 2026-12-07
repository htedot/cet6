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
      ],
      points: [
        { en: 'Short videos fill the gaps of a day, but they often swallow whole evenings.', zh: '短视频填补一天的缝隙，却常常吃掉整个晚上。' },
        { en: 'They lower the cost of learning and entertainment, spreading knowledge in an accessible form.', zh: '它们降低了学习与娱乐的门槛，以易得的形式传播知识。' },
        { en: 'The danger lies not in the medium but in passive, endless scrolling.', zh: '危险不在媒介本身，而在被动、无休止地滑动。' },
        { en: 'Platforms profit from attention, so users must set their own boundaries.', zh: '平台靠注意力获利，边界只能用户自己划。' },
        { en: 'For young people, self-discipline and family guidance matter more than prohibition.', zh: '对年轻人，自律与家庭引导比一味禁止更有效。' }
      ],
      words: [
        { en: 'short video', zh: '短视频' },
        { en: 'scroll', zh: '滑动浏览' },
        { en: 'feed', zh: '信息流' },
        { en: 'algorithm recommendation', zh: '算法推荐' },
        { en: 'fragmented attention', zh: '碎片化注意力' },
        { en: 'entertainment', zh: '娱乐' },
        { en: 'knowledge sharing', zh: '知识分享' },
        { en: 'time management', zh: '时间管理' },
        { en: 'self-discipline', zh: '自律' },
        { en: 'screen time', zh: '屏幕使用时间' },
        { en: 'go viral', zh: '走红、刷屏' },
        { en: 'content creator', zh: '内容创作者' },
        { en: 'addiction', zh: '上瘾' },
        { en: 'digital literacy', zh: '数字素养' },
        { en: 'mindful use', zh: '有节制的使用' }
      ],
      materials: [
        { text: '地铁上、饭桌上、睡前，几乎每个人都在低头滑动，一小时的碎片时间拼起来就是一部电影的长度。', note: '场景化开头，考场可化用' }
      ],
      essay: {
        skeleton: [
          'As short videos become increasingly popular, there is a growing awareness of the importance of using them wisely.',
          'A few taps can cost an hour.',
          'The medium itself is neither good nor bad.',
          'The real question is who is in charge: the user or the algorithm.'
        ],
        paras: [
          '<mark>As short videos become increasingly popular, there is a growing awareness of the importance of using them wisely.</mark> On the subway, at the dinner table and before sleep, almost everyone is scrolling. <mark>A few taps can cost an hour.</mark>',
          'Short videos do have their merits. They offer quick access to news, skills and laughter, and they give ordinary people a stage to share their lives. But the same convenience can quietly erode our patience. <mark>The medium itself is neither good nor bad.</mark> A student who watches a three-minute summary may never open the book it summarises.',
          'Therefore the key lies in how we use it. We can set a time limit, choose content deliberately instead of accepting whatever the feed offers, and keep one hour a day free from screens. Parents and schools should also teach young people digital literacy rather than simply banning the apps.',
          '<mark>The real question is who is in charge: the user or the algorithm.</mark> Used with a clear mind, a short video is a window; used without one, it is a trap.'
        ],
        reusable: [
          'As X becomes increasingly popular, there is a growing awareness of the importance of …',
          'The medium itself is neither good nor bad.',
          'The real question is who is in charge: the user or the algorithm.',
          'Used with a clear mind, X is a window; used without one, it is a trap.'
        ]
      }
    },
    {
      id: 'W3', title: '经济发展与环境保护', star: 1, kind: 'org', cat: '国家叙事与生态',
      sources: [{ org: '新东方', n: 1, level: '单篇', note: '六级六话题第6' }],
      judged: '与 2026.06 第1套“热爱自然”同族，可复用城市化素材。',
      prompts: [{ en: 'While pursuing economic development, we should bear in mind the importance of protecting the environment.', type: '价值倡导', angle: '绿色转型' }],
      points: [
        { en: 'Development and protection are not a zero-sum game; a green transition can itself be a growth engine.', zh: '发展与保护不是零和，绿色转型本身就能成为增长引擎。' },
        { en: 'Polluting first and cleaning up later is far more expensive than preventing the damage.', zh: '先污染后治理，比事先防住代价高得多。' },
        { en: 'Renewable energy and environmental industries create jobs rather than destroy them.', zh: '新能源与环保产业是在创造就业，不是在消灭就业。' },
        { en: 'Governments must set standards; individuals must change habits.', zh: '政府定标准，个人改习惯。' },
        { en: 'What we borrow from nature today, our children will have to pay back.', zh: '今天向自然借的，孩子要还。' }
      ],
      words: [
        { en: 'economic development', zh: '经济发展' },
        { en: 'environmental protection', zh: '环境保护' },
        { en: 'green transition', zh: '绿色转型' },
        { en: 'sustainable development', zh: '可持续发展' },
        { en: 'carbon emission', zh: '碳排放' },
        { en: 'carbon neutrality', zh: '碳中和' },
        { en: 'renewable energy', zh: '可再生能源' },
        { en: 'pollution', zh: '污染' },
        { en: 'ecosystem', zh: '生态系统' },
        { en: 'trade-off', zh: '取舍' },
        { en: 'green industry', zh: '绿色产业' },
        { en: 'low-carbon lifestyle', zh: '低碳生活方式' },
        { en: 'ecological civilization', zh: '生态文明' },
        { en: 'in the long run', zh: '从长远看' }
      ],
      materials: [
        { text: '中国光伏与电动汽车产业既是减排手段，也是出口支柱——绿色转型不是成本，而是新赛道。', note: '可作“发展与保护统一”的例证' }
      ],
      essay: {
        skeleton: [
          'While pursuing economic development, we should bear in mind the importance of protecting the environment.',
          'Growth that comes at the cost of clean air and water is not real progress.',
          'A green transition is not a burden but a new engine of growth.',
          'The choice is not between prosperity and nature.'
        ],
        paras: [
          '<mark>While pursuing economic development, we should bear in mind the importance of protecting the environment.</mark> For decades, many regions believed that factories had to come first and rivers could be cleaned later. <mark>Growth that comes at the cost of clean air and water is not real progress.</mark>',
          'Fortunately, the two goals are not contradictory. <mark>A green transition is not a burden but a new engine of growth.</mark> Solar panels, electric vehicles and energy-saving buildings have created millions of jobs and given Chinese manufacturers a leading position in global markets. Cleaner production also means lower health costs and a more attractive living environment.',
          'On a personal level, we can take public transport, sort our waste, and buy only what we need. Small habits, multiplied by millions, become a powerful force. Governments, meanwhile, should keep tightening standards and support companies that invest in clean technology.',
          '<mark>The choice is not between prosperity and nature.</mark> It is between a short-sighted prosperity and a lasting one. Protecting the environment is, in the end, protecting ourselves.'
        ],
        reusable: [
          'While pursuing X, we should bear in mind the importance of Y.',
          'Growth that comes at the cost of … is not real progress.',
          'The choice is not between A and B.',
          'Protecting X is, in the end, protecting ourselves.'
        ]
      }
    },
    {
      id: 'W4', title: '传统文化', star: 7, kind: 'org', cat: '国家叙事与生态',
      sources: [{ org: '新东方', n: 1, level: '单篇', note: '六级六话题第5' }],
      judged: '我降权：2026.06 第1套文化自信刚考，同族不连考。',
      prompts: [{ en: 'Faced with growing globalization, students realize that a deep understanding of traditional Chinese culture helps cultivate cultural confidence.', type: '价值倡导', angle: '文化自信（2026.06 原题）' }],
      points: [
        { en: 'Tradition is not a specimen in a museum but a living resource.', zh: '传统不是博物馆里的标本，而是活的资源。' },
        { en: 'In a globalized world, a clear cultural identity keeps us from being swept along.', zh: '在全球化里，清晰的文化身份让人不被裹挟。' },
        { en: 'Cultural confidence grows from understanding, not from slogans.', zh: '文化自信长在理解里，不长在口号里。' },
        { en: 'Young people are reviving tradition with new media, from hanfu to Guochao design.', zh: '年轻人用新媒介让传统活过来，从汉服到国潮设计。' },
        { en: 'Learning tradition also requires a critical eye: take the essence, discard the dross.', zh: '学传统也要有批判眼光：取其精华，去其糟粕。' }
      ],
      words: [
        { en: 'traditional culture', zh: '传统文化' },
        { en: 'cultural confidence', zh: '文化自信' },
        { en: 'cultural identity', zh: '文化认同' },
        { en: 'heritage', zh: '遗产' },
        { en: 'intangible cultural heritage', zh: '非物质文化遗产' },
        { en: 'globalization', zh: '全球化' },
        { en: 'pass down', zh: '传承' },
        { en: 'revitalize', zh: '复兴、活化' },
        { en: 'Guochao', zh: '国潮' },
        { en: 'aesthetic', zh: '审美的' },
        { en: 'value system', zh: '价值体系' },
        { en: 'cultural soft power', zh: '文化软实力' },
        { en: 'root', zh: '根脉' },
        { en: 'take the essence and discard the dross', zh: '取其精华，去其糟粕' }
      ],
      materials: [
        { text: '汉服走进日常、故宫文创一年卖出十几亿、非遗手艺人开直播——传统正在被重新使用，而不是被供奉。', note: '“活态传承”的具体例证' }
      ],
      essay: {
        skeleton: [
          'Faced with growing globalization, students realize that a deep understanding of traditional Chinese culture helps cultivate cultural confidence.',
          'A tree without roots cannot stand in a storm.',
          'Confidence is not loudness; it is the quiet certainty of knowing where you come from.',
          'Tradition is not something we inherit; it is something we keep choosing.'
        ],
        paras: [
          '<mark>Faced with growing globalization, students realize that a deep understanding of traditional Chinese culture helps cultivate cultural confidence.</mark> When foreign films, food and fashions flow in, young people may feel that their own culture is old-fashioned. <mark>A tree without roots cannot stand in a storm.</mark>',
          'Understanding tradition gives us a place to stand. Knowing the ideas behind the Spring Festival, the balance in calligraphy and the patience in tea-making, we begin to see that our culture offers answers to modern questions about family, nature and harmony. <mark>Confidence is not loudness; it is the quiet certainty of knowing where you come from.</mark>',
          'This does not mean worshipping everything old. We should read classics critically, compare them with other cultures, and use new forms — hanfu, Guochao design, short videos of intangible heritage — to bring them alive. Tradition survives by being used, not by being locked away.',
          '<mark>Tradition is not something we inherit; it is something we keep choosing.</mark> The more deeply we understand it, the more confidently we can share it with the world.'
        ],
        reusable: [
          'Faced with growing X, people realize that …',
          'A tree without roots cannot stand in a storm.',
          'Confidence is not loudness; it is the quiet certainty of knowing where you come from.',
          'Tradition survives by being used, not by being locked away.'
        ]
      }
    },
    {
      id: 'W5', title: '中国梦与理想实现', star: 7, kind: 'org', cat: '国家叙事与生态',
      sources: [{ org: '新东方', n: 1, level: '单篇', note: '六级六话题第3' }],
      judged: '我降权：2025.12 第1套原题，同题不连考。',
      prompts: [{ en: 'While striving for the Chinese Dream, young people enjoy more opportunities to realize their self-worth.', type: '价值倡导', angle: '个人与国家（2025.12 原题）' }],
      points: [
        { en: 'The Chinese Dream is where national goals and personal plans meet.', zh: '中国梦是集体目标与个人奋斗的交汇处。' },
        { en: 'A dream without a plan is only a wish; skills make it real.', zh: '没有路径的梦只是愿望，把技能练出来才算数。' },
        { en: 'The times offer chances, but chances favour the prepared.', zh: '时代给机会，机会偏爱有准备的人。' },
        { en: 'Personal success and national progress do not exclude each other.', zh: '个人成就与国家进步并不互斥。' },
        { en: 'Empty talk harms the country; hard work makes it strong.', zh: '空谈误国，实干兴邦。' }
      ],
      words: [
        { en: 'the Chinese Dream', zh: '中国梦' },
        { en: 'self-worth', zh: '自我价值' },
        { en: 'personal goal', zh: '个人目标' },
        { en: 'national rejuvenation', zh: '民族复兴' },
        { en: 'strive for', zh: '为……奋斗' },
        { en: 'contribute to', zh: '为……做贡献' },
        { en: 'opportunity', zh: '机会' },
        { en: 'down-to-earth', zh: '脚踏实地的' },
        { en: 'integrate', zh: '融合' },
        { en: 'common prosperity', zh: '共同富裕' },
        { en: 'mission', zh: '使命' },
        { en: 'realize one\'s potential', zh: '发挥潜能' },
        { en: 'rural revitalization', zh: '乡村振兴' },
        { en: 'shoulder the responsibility', zh: '肩负责任' }
      ],
      materials: [
        { text: '一个县城中学的老师、一个返乡创业的毕业生、一个在实验室熬夜的研究生——他们的“小目标”拼起来就是国家的进度条。', note: '用三个普通人替代宏大叙事' }
      ],
      essay: {
        skeleton: [
          'While striving for the Chinese Dream, young people enjoy more opportunities to realize their self-worth.',
          'Never before has a generation had so many doors open at once.',
          'But an open door is not the same as a walked path.',
          'The dream is not a slogan printed on a wall; it is a road built step by step.'
        ],
        paras: [
          '<mark>While striving for the Chinese Dream, young people enjoy more opportunities to realize their self-worth.</mark> <mark>Never before has a generation had so many doors open at once</mark> — scholarships, start-ups, rural revitalization programmes and a global job market. A student from a small town can now study abroad, return to her hometown, or start a company online.',
          'Yet <mark>an open door is not the same as a walked path.</mark> Opportunity only becomes achievement when it meets preparation. It means mastering a skill, learning to work with others, and being willing to start from the bottom. Those who wait for a perfect chance usually watch it pass.',
          'At the same time, personal success is not separate from national progress. When a young engineer helps build a bridge, when a teacher stays in a village school, when a nurse works through the night, they are fulfilling their own value and adding a piece to the country at the same time. The two are not rivals but partners.',
          '<mark>The dream is not a slogan printed on a wall; it is a road built step by step.</mark> For our generation, the best way to serve the dream is to become good at something real.'
        ],
        reusable: [
          'While striving for X, people enjoy more opportunities to …',
          'Never before has a generation had so many doors open at once.',
          'An open door is not the same as a walked path.',
          'The dream is not a slogan printed on a wall; it is a road built step by step.'
        ]
      }
    },
    {
      id: 'W6', title: '文科的重要性', star: 8, kind: 'org', cat: '科技与媒介',
      sources: [{ org: '新东方', n: 1, level: '单篇', note: '六级六话题第4' }],
      judged: '我不认：与 2026.06 文化自信高度重叠，且四级话题无此项，疑为凑数位。按你的要求仍完整保留五要素。',
      prompts: [{ en: 'In an age dominated by technology, some people question the value of the humanities. What is your view?', type: '观点论证', angle: '人文素养' }],
      points: [
        { en: 'Technology answers how; the humanities ask why and whether we should.', zh: '技术回答“怎么做”，人文追问“为什么做、该不该做”。' },
        { en: 'Literature and history train judgement, expression and empathy — skills no model can replace.', zh: '文史训练判断、表达与共情，这些模型替代不了。' },
        { en: 'As AI handles routine tasks, humanistic literacy becomes scarcer and more valuable.', zh: 'AI 接管常规任务后，人文素养反而更稀缺、更值钱。' },
        { en: 'The sciences and the humanities are partners, not rivals.', zh: '理科与文科是伙伴，不是对手。' },
        { en: 'A university should produce whole people, not just skilled tools.', zh: '大学该培养完整的人，而不只是熟练的工具。' }
      ],
      words: [
        { en: 'the humanities', zh: '人文学科' },
        { en: 'liberal arts', zh: '文科、博雅教育' },
        { en: 'critical thinking', zh: '批判性思维' },
        { en: 'empathy', zh: '共情' },
        { en: 'communication', zh: '沟通' },
        { en: 'values', zh: '价值观' },
        { en: 'ethics', zh: '伦理' },
        { en: 'narrow', zh: '狭窄的' },
        { en: 'well-rounded', zh: '全面发展的' },
        { en: 'judgement', zh: '判断力' },
        { en: 'interdisciplinary', zh: '跨学科的' },
        { en: 'humanistic literacy', zh: '人文素养' },
        { en: 'a sense of purpose', zh: '目标感' },
        { en: 'the bigger picture', zh: '全局' }
      ],
      materials: [
        { text: 'AI 能写文案、做诊断，却答不了“该不该把这项技术用在孩子身上”——这正是人文的岗位。', note: '用“技术无价值观、人有”作对比' }
      ],
      essay: {
        skeleton: [
          'In an age dominated by technology, some people question the value of the humanities. What is your view?',
          'A tool can tell us how to do something; it cannot tell us whether we should.',
          'The humanities are not a luxury; they are the compass.',
          'The most valuable people in the coming decades will be those who can connect the two.'
        ],
        paras: [
          '<mark>In an age dominated by technology, some people question the value of the humanities. What is your view?</mark> When coding and data analysis seem to promise jobs and salaries, literature, history and philosophy look impractical to many students. I believe this view is short-sighted.',
          '<mark>A tool can tell us how to do something; it cannot tell us whether we should.</mark> Artificial intelligence can write a report, but it cannot decide whether the report is fair. It can predict a patient\'s illness, but it cannot comfort a family. These questions of value, meaning and responsibility belong to the humanities. Moreover, reading great books trains us to argue clearly, to see from another\'s position, and to tolerate uncertainty — abilities that no algorithm possesses.',
          'Nor should we set the two against each other. Engineers need imagination; humanists need evidence. The most creative work often happens where the two meet. A university that trains only skills will produce clever people without direction.',
          '<mark>The humanities are not a luxury; they are the compass.</mark> <mark>The most valuable people in the coming decades will be those who can connect the two.</mark>'
        ],
        reusable: [
          'A tool can tell us how to do something; it cannot tell us whether we should.',
          'X is not a luxury; it is the compass.',
          'The most valuable people in the coming decades will be those who can connect the two.',
          'A university that trains only skills will produce clever people without direction.'
        ]
      }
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
    {
      id: 'W8', title: '终身学习', star: 1, kind: 'ext', cat: '青年成长与能力',
      sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }],
      judged: '2022.06 考过“学新技能”，属旧题回炉候选。',
      prompts: [{ en: 'In an age when knowledge is updated every few years, is lifelong learning still necessary? What is your view?', type: '观点论证', angle: '能力更新' }],
      points: [
        { en: 'A diploma used to be a passport for life; now it has a shelf life.', zh: '文凭曾是终身通行证，现在有保质期。' },
        { en: 'Jobs change faster than curricula, so learning cannot stop at graduation.', zh: '岗位变化快过课程表，学习不能停在毕业。' },
        { en: 'Lifelong learning is not about collecting certificates; it is about staying curious.', zh: '终身学习不是攒证书，是保持好奇。' },
        { en: 'The real barrier is not access but attitude.', zh: '真正的障碍不是渠道，是心态。' },
        { en: 'Learning keeps a person from being replaced, and keeps life from becoming routine.', zh: '学习让人不被替代，也让生活不变成例行公事。' }
      ],
      words: [
        { en: 'lifelong learning', zh: '终身学习' },
        { en: 'shelf life', zh: '保质期' },
        { en: 'knowledge update', zh: '知识更新' },
        { en: 'skill upgrading', zh: '技能升级' },
        { en: 'curiosity', zh: '好奇心' },
        { en: 'continuous learning', zh: '持续学习' },
        { en: 'professional development', zh: '职业发展' },
        { en: 'online course', zh: '在线课程' },
        { en: 'adapt to change', zh: '适应变化' },
        { en: 'keep pace with', zh: '跟上' },
        { en: 'obsolete', zh: '过时的' },
        { en: 'reskill', zh: '技能再培训' },
        { en: 'upskill', zh: '技能提升' },
        { en: 'self-taught', zh: '自学的' }
      ],
      materials: [
        { text: '同一批毕业生，五年后有人还在用入职时的技能，有人已经换了赛道——差别不在智商，在是否还在学。', note: '用“五年后”作时间对比' }
      ],
      essay: {
        skeleton: [
          'In an age when knowledge is updated every few years, the idea of finishing one\'s education at graduation has become outdated.',
          'A diploma, once a passport to a career, now has a shelf life.',
          'The real barrier is not access but attitude.',
          'Learning is no longer a stage of life; it is a way of living.'
        ],
        paras: [
          '<mark>In an age when knowledge is updated every few years, the idea of finishing one\'s education at graduation has become outdated.</mark> <mark>A diploma, once a passport to a career, now has a shelf life.</mark> What we learned in university may be half out of date before we reach thirty.',
          'The reason is simple: jobs change. Skills that were valuable ten years ago may be replaced by software today. Those who stop learning do not stand still; they fall behind. Continuous learning keeps curiosity alive and helps people adapt to new tools, new roles and new industries. It also makes life richer: an adult who learns a language, a craft or a new subject gains confidence and a fresh perspective.',
          'Lifelong learning, however, does not mean collecting certificates. It means reading, practising, asking questions and being willing to start as a beginner again. Online courses, public libraries and workplace training have made it easier than ever. <mark>The real barrier is not access but attitude.</mark>',
          '<mark>Learning is no longer a stage of life; it is a way of living.</mark>'
        ],
        reusable: [
          'A diploma, once a passport to a career, now has a shelf life.',
          'Those who stop learning do not stand still; they fall behind.',
          'The real barrier is not access but attitude.',
          'Learning is no longer a stage of life; it is a way of living.'
        ]
      }
    },
    {
      id: 'W9', title: '合作与团队精神', star: 1, kind: 'ext', cat: '青年成长与能力',
      sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }],
      judged: '0 家背书。',
      prompts: [{ en: 'Some people argue that cooperation matters more than competition in achieving long-term success. What is your view?', type: '观点论证', angle: '合作与竞争' }],
      points: [
        { en: 'Complex problems exceed any single person\'s ability.', zh: '复杂问题超出任何个人的能力边界。' },
        { en: 'Cooperation is not equal division; it is complementary strength.', zh: '合作不是平均分配，是优势互补。' },
        { en: 'Listening and compromising are harder skills than working alone.', zh: '倾听与让步比单干更难。' },
        { en: 'Competition drives efficiency; cooperation enlarges the total.', zh: '竞争提升效率，合作做大总量。' },
        { en: 'A team wins when nobody cares who gets the credit.', zh: '没人计较功劳时，团队才赢。' }
      ],
      words: [
        { en: 'cooperation', zh: '合作' },
        { en: 'teamwork', zh: '团队合作' },
        { en: 'competition', zh: '竞争' },
        { en: 'long-term success', zh: '长期成功' },
        { en: 'complementary', zh: '互补的' },
        { en: 'coordinate', zh: '协调' },
        { en: 'compromise', zh: '妥协' },
        { en: 'listen to', zh: '倾听' },
        { en: 'share credit', zh: '分享功劳' },
        { en: 'a shared goal', zh: '共同目标' },
        { en: 'division of labour', zh: '分工' },
        { en: 'trust', zh: '信任' },
        { en: 'individual brilliance', zh: '个人才华' },
        { en: 'pull one\'s weight', zh: '各尽其责' }
      ],
      materials: [
        { text: '一支球队里，前锋争位置，但必须传球——竞争在队内，合作在场上。', note: '竞争与合作并存的例子' }
      ],
      essay: {
        skeleton: [
          'Some people believe that competition is the engine of success, while others argue that cooperation matters more.',
          'Modern problems are too complex for any single person.',
          'Cooperation does not mean the absence of competition; it means competition within a shared goal.',
          'Competition may produce a winner; cooperation produces something bigger than any winner.'
        ],
        paras: [
          '<mark>Some people believe that competition is the engine of success, while others argue that cooperation matters more.</mark> In my view, competition can push people to improve, but for long-term goals, cooperation is what actually moves a team forward.',
          '<mark>Modern problems are too complex for any single person.</mark> A bridge, a vaccine or a space mission requires hundreds of specialists who must trust and coordinate with one another. In such work, the ability to listen, share credit and compromise is more valuable than individual brilliance. A brilliant person who cannot work with others is a bottleneck, not an asset.',
          '<mark>Cooperation does not mean the absence of competition; it means competition within a shared goal.</mark> A football team is the clearest example: players compete for places but must pass the ball. What matters is not who scores but whether the team wins.',
          '<mark>Competition may produce a winner; cooperation produces something bigger than any winner</mark> — a result no one could have achieved alone.'
        ],
        reusable: [
          'Modern problems are too complex for any single person.',
          'A brilliant person who cannot work with others is a bottleneck, not an asset.',
          'Cooperation does not mean the absence of competition; it means competition within a shared goal.',
          'Competition may produce a winner; cooperation produces something bigger than any winner.'
        ]
      }
    },
    {
      id: 'W10', title: '心理健康', star: 5, kind: 'ext', cat: '青年成长与能力',
      sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }],
      judged: '0 家，但社会议题近年上行。',
      prompts: [{ en: 'Mental health has become a topic of public concern. What can be done to help young people under pressure?', type: '提建议', angle: '压力与求助' }],
      points: [
        { en: 'Pressure comes from exams, job hunting and constant social comparison.', zh: '压力来自考试、求职和持续的社交比较。' },
        { en: 'Feeling anxious is not weakness; it is a normal response.', zh: '焦虑不是软弱，是正常反应。' },
        { en: 'Exercise, sleep and honest conversation do more than many expect.', zh: '运动、睡眠和坦诚交流比人们以为的更有用。' },
        { en: 'Counselling services should be easy to find and free of shame.', zh: '心理咨询应当容易找到，且不带羞耻感。' },
        { en: 'A healthy mind is not the absence of problems but the ability to face them.', zh: '心理健康不是没有问题，是能面对问题。' }
      ],
      words: [
        { en: 'mental health', zh: '心理健康' },
        { en: 'stress', zh: '压力' },
        { en: 'anxiety', zh: '焦虑' },
        { en: 'depression', zh: '抑郁' },
        { en: 'pressure', zh: '压力' },
        { en: 'cope with', zh: '应对' },
        { en: 'seek help', zh: '求助' },
        { en: 'counselling', zh: '心理咨询' },
        { en: 'social comparison', zh: '社交比较' },
        { en: 'burnout', zh: '倦怠' },
        { en: 'resilience', zh: '韧性' },
        { en: 'a sense of belonging', zh: '归属感' },
        { en: 'well-being', zh: '幸福感' },
        { en: 'break the silence', zh: '打破沉默' }
      ],
      materials: [
        { text: '图书馆里坐着的人不一定在学习，也可能在发呆——压力往往是安静的。', note: '用来反驳“看不出来就没问题”' }
      ],
      essay: {
        skeleton: [
          'In recent years, mental health has moved from a taboo topic to a public concern.',
          'Feeling anxious before an exam does not mean one is weak.',
          'A problem shared is not always solved, but it is no longer carried alone.',
          'A healthy mind is not the absence of problems but the ability to face them.'
        ],
        paras: [
          '<mark>In recent years, mental health has moved from a taboo topic to a public concern.</mark> University students face pressure from exams, job hunting and constant social comparison, and many suffer in silence because they fear being seen as weak.',
          'The first step is to admit that stress is normal. <mark>Feeling anxious before an exam does not mean one is weak.</mark> What matters is how we respond. Regular exercise, enough sleep and honest conversation with friends can do more than many people expect. <mark>A problem shared is not always solved, but it is no longer carried alone.</mark>',
          'Schools and employers also have a role. Counselling services should be easy to find and free of shame; teachers should notice changes in students; workplaces should stop treating long hours as a virtue. A culture that only praises achievement will make asking for help harder than it should be.',
          '<mark>A healthy mind is not the absence of problems but the ability to face them.</mark>'
        ],
        reusable: [
          'Many suffer in silence because they fear being seen as weak.',
          'A problem shared is not always solved, but it is no longer carried alone.',
          'A culture that only praises achievement will make asking for help harder than it should be.',
          'A healthy mind is not the absence of problems but the ability to face them.'
        ]
      }
    },
    {
      id: 'W11', title: '信息辨伪', star: 5, kind: 'ext', cat: '科技与媒介',
      sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }],
      judged: '0 家，与 AI 同族可复用素材。',
      prompts: [{ en: 'In the age of information explosion, it is increasingly important to tell truth from falsehood online. What is your view?', type: '提建议', angle: '媒介素养' }],
      points: [
        { en: 'The internet produces information faster than anyone can check it.', zh: '互联网生产信息的速度快过任何人的核查能力。' },
        { en: 'Headlines are designed to trigger emotion, not to inform.', zh: '标题为激发情绪而生，不为告知事实。' },
        { en: 'Check the original source, not the post that quotes it.', zh: '查原始出处，不查转述者。' },
        { en: 'AI now generates text and images that look real.', zh: 'AI 能生成以假乱真的文字与图像。' },
        { en: 'Slowing down before forwarding is a duty, not a courtesy.', zh: '转发前慢一点是责任，不是礼貌。' }
      ],
      words: [
        { en: 'information explosion', zh: '信息爆炸' },
        { en: 'fake news', zh: '假新闻' },
        { en: 'misinformation', zh: '错误信息' },
        { en: 'clickbait', zh: '标题党' },
        { en: 'source', zh: '来源' },
        { en: 'verify', zh: '核实' },
        { en: 'fact-check', zh: '事实核查' },
        { en: 'share', zh: '转发' },
        { en: 'judgement', zh: '判断力' },
        { en: 'media literacy', zh: '媒介素养' },
        { en: 'echo chamber', zh: '信息茧房' },
        { en: 'rumour', zh: '谣言' },
        { en: 'authentic', zh: '真实的' },
        { en: 'think twice', zh: '三思' }
      ],
      materials: [
        { text: '一条“某地断粮”的消息，配的是一张五年前的旧照片——核对的成本是三十秒，传播的代价是三天。', note: '旧图新用的典型案例' }
      ],
      essay: {
        skeleton: [
          'In the age of information explosion, it is increasingly important to tell truth from falsehood online.',
          'Headlines are designed to trigger emotion, not to inform.',
          'The first rule of checking a story is to find where it started.',
          'Slowing down before forwarding is a duty, not a courtesy.'
        ],
        paras: [
          '<mark>In the age of information explosion, it is increasingly important to tell truth from falsehood online.</mark> Every day we scroll through messages that are designed to be shared before they are understood.',
          '<mark>Headlines are designed to trigger emotion, not to inform.</mark> Anger and fear travel faster than nuance. <mark>The first rule of checking a story is to find where it started</mark> — the original report, the official statement, the full video rather than a ten-second clip. With AI now able to produce realistic images and convincing paragraphs, the old habit of trusting what looks professional is no longer safe.',
          'This does not mean becoming cynical about everything. It means developing a simple routine: pause, check the source, look for other reports, and ask who benefits if we believe it. Schools can teach this alongside reading and writing. Platforms can label unverified content instead of amplifying it.',
          '<mark>Slowing down before forwarding is a duty, not a courtesy.</mark> In a crowded information market, a clear mind is the most valuable filter.'
        ],
        reusable: [
          'Headlines are designed to trigger emotion, not to inform.',
          'Anger and fear travel faster than nuance.',
          'The old habit of trusting what looks professional is no longer safe.',
          'Slowing down before forwarding is a duty, not a courtesy.'
        ]
      }
    },
    {
      id: 'W12', title: '诚信', star: 5, kind: 'ext', cat: '价值观与公共生活',
      sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }],
      judged: '0 家。',
      prompts: [{ en: 'Honesty is often called the foundation of a healthy society. Why is it important, and how can it be encouraged?', type: '因果论证', angle: '诚信' }],
      points: [
        { en: 'Trust lowers the cost of every transaction.', zh: '信任降低了每一次交易的成本。' },
        { en: 'A lie saves a moment and costs a relationship.', zh: '谎言省下一时，赔上一段关系。' },
        { en: 'AI makes cheating easier, which makes honesty more valuable.', zh: 'AI 让作弊更容易，也让诚实更值钱。' },
        { en: 'Integrity is built in small, unobserved choices.', zh: '诚信是在无人看见的小事里建起来的。' },
        { en: 'Rules and technology can catch cheats; only culture can prevent them.', zh: '制度与技术能抓住作弊者，只有文化能阻止作弊。' }
      ],
      words: [
        { en: 'honesty', zh: '诚实' },
        { en: 'integrity', zh: '正直、诚信' },
        { en: 'credibility', zh: '可信度' },
        { en: 'trust', zh: '信任' },
        { en: 'academic integrity', zh: '学术诚信' },
        { en: 'plagiarism', zh: '抄袭' },
        { en: 'cheat', zh: '作弊' },
        { en: 'transparent', zh: '透明的' },
        { en: 'accountability', zh: '问责' },
        { en: 'reputation', zh: '声誉' },
        { en: 'short-term gain', zh: '短期利益' },
        { en: 'long-term cost', zh: '长期代价' },
        { en: 'set an example', zh: '树立榜样' },
        { en: 'do the right thing', zh: '做对的事' }
      ],
      materials: [
        { text: '考试作弊拿到的一次高分，会在第一次真实任务里被清零——诚信的回报慢，但复利高。', note: '短期与长期的对比' }
      ],
      essay: {
        skeleton: [
          'Honesty is often called the foundation of a healthy society.',
          'Trust lowers the cost of every transaction.',
          'A lie saves a moment and costs a relationship.',
          'Integrity is built in small, unobserved choices.'
        ],
        paras: [
          '<mark>Honesty is often called the foundation of a healthy society.</mark> Without it, contracts need lawyers, friendships need proofs, and every promise needs a witness. <mark>Trust lowers the cost of every transaction</mark> — of money, time and attention.',
          'The temptation to cheat is real because dishonesty often pays immediately. <mark>A lie saves a moment and costs a relationship.</mark> In the long run, a reputation is the only asset that cannot be bought back once lost. This is especially true today, when AI can write an essay or fake a photo: the easier cheating becomes, the more valuable honesty becomes as a signal.',
          'How can honesty be encouraged? First, institutions should make the right choice the easy one — clear rules, fair enforcement, and consequences that are predictable. Second, adults should model it. Students learn more from what teachers do than from what they say. <mark>Integrity is built in small, unobserved choices.</mark>',
          'Honesty is not a naive virtue; it is a long-term strategy that a society cannot function without.'
        ],
        reusable: [
          'Trust lowers the cost of every transaction.',
          'A lie saves a moment and costs a relationship.',
          'The easier cheating becomes, the more valuable honesty becomes.',
          'Integrity is built in small, unobserved choices.'
        ]
      }
    },
    {
      id: 'W13', title: '志愿服务', star: 5, kind: 'ext', cat: '价值观与公共生活',
      sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }],
      judged: '0 家，与 2026.06 第3套“责任感”邻近。',
      prompts: [{ en: 'More and more college students take part in volunteer work. What can they gain from it?', type: '因果论证', angle: '志愿服务' }],
      points: [
        { en: 'Volunteering is education as much as service.', zh: '志愿服务既是服务，也是教育。' },
        { en: 'It shows students a world beyond the campus.', zh: '它让学生看见校园以外的世界。' },
        { en: 'Professional skills can be volunteered: tutoring, first aid, legal help.', zh: '专业技能也能做志愿：支教、急救、法律援助。' },
        { en: 'One-off events are visible; regular commitment is what changes things.', zh: '一次性的活动看得见，持续的投入才改变事情。' },
        { en: 'Service is the most convincing way to learn responsibility.', zh: '服务是学会责任最可信的方式。' }
      ],
      words: [
        { en: 'volunteer work', zh: '志愿服务' },
        { en: 'volunteer', zh: '志愿者' },
        { en: 'community service', zh: '社区服务' },
        { en: 'responsibility', zh: '责任' },
        { en: 'contribution', zh: '贡献' },
        { en: 'rural school', zh: '乡村学校' },
        { en: 'take part in', zh: '参加' },
        { en: 'give back', zh: '回馈' },
        { en: 'make a difference', zh: '带来改变' },
        { en: 'commitment', zh: '投入、承诺' },
        { en: 'empathy', zh: '共情' },
        { en: 'grow up', zh: '成长' },
        { en: 'a sense of purpose', zh: '目标感' },
        { en: 'reach out to', zh: '伸出援手' }
      ],
      materials: [
        { text: '一个暑假的支教，改变的不只是孩子的成绩——志愿者本人往往是被改变的那个。', note: '双向受益' }
      ],
      essay: {
        skeleton: [
          'More and more college students are taking part in volunteer work.',
          'Volunteering is education as much as service.',
          'It shows students a world beyond the campus.',
          'Service is the most convincing way to learn responsibility.'
        ],
        paras: [
          '<mark>More and more college students are taking part in volunteer work</mark>, from teaching in rural schools to helping at community clinics. Some do it for credit, some for experience, but the value goes far beyond both.',
          '<mark>Volunteering is education as much as service.</mark> <mark>It shows students a world beyond the campus</mark> — a village without a bookstore, a clinic short of hands, an elderly person who has not spoken to anyone all week. Seeing that world changes how young people understand their own advantages. It also builds practical skills that classrooms cannot: explaining a difficult idea simply, staying calm in a crisis, working with people very different from oneself.',
          'What matters most, however, is commitment. A one-day event looks good on a résumé, but real change comes from showing up again next week. Students should choose one cause and stay with it, rather than collecting short trips.',
          '<mark>Service is the most convincing way to learn responsibility.</mark> A society is healthier when its young people believe that helping is ordinary, not heroic.'
        ],
        reusable: [
          'Volunteering is education as much as service.',
          'It shows students a world beyond the campus.',
          'A one-day event looks good on a résumé, but real change comes from showing up again next week.',
          'Service is the most convincing way to learn responsibility.'
        ]
      }
    }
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
      words: [
        {"cat":"专名","en":"digital consumption","zh":"数字消费"},
        {"cat":"专名","en":"mobile payment","zh":"移动支付"},
        {"cat":"专名","en":"e-commerce platform","zh":"电商平台"},
        {"cat":"专名","en":"livestreaming","zh":"直播"},
        {"cat":"专名","en":"digital wallet","zh":"数字钱包"},
        {"cat":"专名","en":"after-sales service","zh":"售后服务"},
        {"cat":"动作","en":"pay by phone","zh":"手机支付"},
        {"cat":"动作","en":"place an order","zh":"下单"},
        {"cat":"动作","en":"compare prices","zh":"比价"},
        {"cat":"动作","en":"deliver to one's door","zh":"送货上门"},
        {"cat":"动作","en":"stimulate domestic demand","zh":"扩大内需"},
        {"cat":"动作","en":"upgrade consumption","zh":"消费升级"},
        {"cat":"评价","en":"convenient","zh":"便捷的"},
        {"cat":"评价","en":"efficient","zh":"高效的"},
        {"cat":"评价","en":"cashless","zh":"无现金的"},
        {"cat":"评价","en":"impulsive","zh":"冲动的"},
        {"cat":"问题","en":"overspending","zh":"过度消费"},
        {"cat":"问题","en":"privacy leak","zh":"隐私泄露"},
        {"cat":"问题","en":"consumer rights","zh":"消费者权益"},
        {"cat":"政策","en":"digital economy","zh":"数字经济"},
        {"cat":"数据","en":"over one billion users","zh":"十亿多用户"},
        {"cat":"数据","en":"the world's largest","zh":"全球最大"},
        {"cat":"数据","en":"annual growth","zh":"年增长"},
        {"cat":"行为","en":"spending habit","zh":"消费习惯"},
        {"cat":"政策","en":"promotion campaign","zh":"促销活动"},
        {"cat":"问题","en":"return goods","zh":"退货"},
        {"cat":"数据","en":"delivery tracking","zh":"物流跟踪"}
      ],
      sentences: [
        {"type":"开头","en":"Digital consumption has become a daily habit for hundreds of millions of Chinese people.","zh":"数字消费已成为数亿中国人的日常习惯。"},
        {"type":"数据","en":"With over one billion mobile payment users, China has the world's largest digital consumer market.","zh":"中国移动支付用户超过十亿，拥有全球最大的数字消费市场。"},
        {"type":"机制","en":"Shoppers compare prices, place orders and pay by phone within minutes.","zh":"消费者在几分钟内比价、下单并用手机付款。"},
        {"type":"影响","en":"This convenience has stimulated domestic demand and created millions of jobs.","zh":"这种便捷扩大了内需，创造了数百万个岗位。"},
        {"type":"问题","en":"However, overspending and privacy leaks have raised public concern.","zh":"然而，过度消费与隐私泄露引发了公众担忧。"},
        {"type":"收尾","en":"A healthy digital market needs both innovation and the protection of consumer rights.","zh":"健康的数字市场既需要创新，也需要保护消费者权益。"}
      ],
      template: {
        open: "Digital consumption has become a daily habit for hundreds of millions of Chinese people.",
        close: "A healthy digital market needs both innovation and the protection of consumer rights."
      }
    },
    {
      id: 'T3', title: '印章篆刻', star: 2, kind: 'org', cat: '传统文化与艺术',
      sources: [{ org: '海文', n: 1, level: '单篇', note: '2026-12-03，与“汉字文化”合并，非独立题材' }],
      judged: '与汉字书法同源，是同一文化簇的第二落点；单押风险高于书法，可与 T1 共用一半词。',
      words: [
        {"cat":"专名","en":"seal","zh":"印章"},
        {"cat":"专名","en":"seal carving","zh":"篆刻"},
        {"cat":"专名","en":"seal script","zh":"篆书"},
        {"cat":"专名","en":"stone","zh":"石料"},
        {"cat":"专名","en":"cinnabar paste","zh":"朱砂印泥"},
        {"cat":"专名","en":"seal knife","zh":"刻刀"},
        {"cat":"专名","en":"official seal","zh":"公章"},
        {"cat":"动作","en":"carve","zh":"雕刻"},
        {"cat":"动作","en":"engrave","zh":"镌刻"},
        {"cat":"动作","en":"stamp","zh":"盖印"},
        {"cat":"动作","en":"bear one's name","zh":"署名"},
        {"cat":"动作","en":"date back","zh":"追溯"},
        {"cat":"评价","en":"a unique Chinese art","zh":"中国独有的艺术"},
        {"cat":"评价","en":"personal identity","zh":"个人身份"},
        {"cat":"评价","en":"authentication","zh":"凭信"},
        {"cat":"数据","en":"more than two thousand years","zh":"两千多年"},
        {"cat":"数据","en":"the Qin Dynasty","zh":"秦朝"},
        {"cat":"专名","en":"seal face","zh":"印面"},
        {"cat":"专名","en":"side inscription","zh":"边款"},
        {"cat":"专名","en":"red characters","zh":"朱文"},
        {"cat":"专名","en":"white characters","zh":"白文"},
        {"cat":"专名","en":"Shoushan stone","zh":"寿山石"},
        {"cat":"专名","en":"seal catalogue","zh":"印谱"},
        {"cat":"动作","en":"cut a seal","zh":"刻印"},
        {"cat":"评价","en":"literati","zh":"文人"},
        {"cat":"评价","en":"collect","zh":"收藏"},
        {"cat":"评价","en":"mounting","zh":"装裱"}
      ],
      sentences: [
        {"type":"开头","en":"Seal carving, which dates back more than two thousand years, is a unique Chinese art.","zh":"篆刻可追溯至两千多年前，是中国独有的艺术。"},
        {"type":"开头","en":"A seal is both a personal signature and a work of art.","zh":"印章既是个人签名，也是一件艺术品。"},
        {"type":"机制","en":"Artists carve characters into stone with a knife, then stamp them with cinnabar paste.","zh":"艺术家用刀把文字刻进石料，再用朱砂印泥盖印。"},
        {"type":"数据","en":"It developed from the official seals of the Qin Dynasty into a literati art.","zh":"它从秦朝官印发展成文人艺术。"},
        {"type":"影响","en":"A good seal balances the strokes and the space, showing the carver's taste.","zh":"好印章讲究笔画与留白的平衡，显出刻者的品味。"},
        {"type":"收尾","en":"Today the seal is still used in painting and calligraphy, linking the past with the present.","zh":"如今印章仍用于书画，连接古今。"}
      ],
      template: {
        open: "Seal carving, which dates back more than two thousand years, is a unique Chinese art.",
        close: "Today the seal is still used in painting and calligraphy, linking the past with the present."
      }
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
      words: [
        {"cat":"专名","en":"aging population","zh":"人口老龄化"},
        {"cat":"专名","en":"senior citizens","zh":"老年人"},
        {"cat":"专名","en":"silver economy","zh":"银发经济"},
        {"cat":"专名","en":"elderly care","zh":"养老"},
        {"cat":"专名","en":"nursing home","zh":"养老院"},
        {"cat":"专名","en":"home care","zh":"居家养老"},
        {"cat":"专名","en":"pension","zh":"养老金"},
        {"cat":"专名","en":"assistive devices","zh":"辅助器具"},
        {"cat":"动作","en":"retire","zh":"退休"},
        {"cat":"动作","en":"provide care for","zh":"照护"},
        {"cat":"动作","en":"adapt to","zh":"适应"},
        {"cat":"评价","en":"senior-friendly","zh":"适老化的"},
        {"cat":"评价","en":"empty nesters","zh":"空巢老人"},
        {"cat":"评价","en":"longevity","zh":"长寿"},
        {"cat":"政策","en":"community service","zh":"社区服务"},
        {"cat":"数据","en":"over 280 million people aged 60 and above","zh":"60岁以上人口超2.8亿"},
        {"cat":"数据","en":"by 2035","zh":"到2035年"},
        {"cat":"专名","en":"elderly care industry","zh":"养老产业"},
        {"cat":"专名","en":"community canteen","zh":"社区食堂"},
        {"cat":"专名","en":"smart wristband","zh":"智能手环"},
        {"cat":"评价","en":"disabled","zh":"失能的"},
        {"cat":"评价","en":"age-friendly renovation","zh":"适老化改造"},
        {"cat":"动作","en":"live alone","zh":"独居"},
        {"cat":"评价","en":"companionship","zh":"陪伴"},
        {"cat":"政策","en":"integrated medical and elderly care","zh":"医养结合"},
        {"cat":"数据","en":"retirement pension","zh":"退休金"}
      ],
      sentences: [
        {"type":"开头","en":"China is facing a rapidly aging population.","zh":"中国正面临快速的人口老龄化。"},
        {"type":"数据","en":"More than 280 million Chinese people are now aged 60 or above.","zh":"目前中国60岁及以上人口超过2.8亿。"},
        {"type":"机制","en":"This has given rise to the silver economy, from nursing homes to smart devices for the elderly.","zh":"这催生了从养老院到适老智能设备的银发经济。"},
        {"type":"问题","en":"Many empty nesters live alone and need community support.","zh":"许多空巢老人独居，需要社区支持。"},
        {"type":"政策","en":"The government is building a care system that combines home, community and institutional services.","zh":"政府正在构建居家、社区、机构相结合的养老体系。"},
        {"type":"收尾","en":"The silver economy is not a burden but a new source of growth.","zh":"银发经济不是负担，而是新的增长点。"}
      ],
      template: {
        open: "China is facing a rapidly aging population.",
        close: "The silver economy is not a burden but a new source of growth."
      }
    },
    {
      id: 'T6', title: '人形机器人与具身智能', star: 5, kind: 'org', cat: '现代科技与产业',
      sources: [{ org: '海文', n: 1, level: '单篇', note: '2026-12-03 六级6主题之首' }],
      judged: '单一机构但排首位，属高潜力低共识。',
      words: [
        {"cat":"专名","en":"humanoid robot","zh":"人形机器人"},
        {"cat":"专名","en":"embodied intelligence","zh":"具身智能"},
        {"cat":"专名","en":"sensor","zh":"传感器"},
        {"cat":"专名","en":"actuator","zh":"执行器"},
        {"cat":"专名","en":"dexterous hand","zh":"灵巧手"},
        {"cat":"专名","en":"assembly line","zh":"装配线"},
        {"cat":"专名","en":"service robot","zh":"服务机器人"},
        {"cat":"动作","en":"perceive","zh":"感知"},
        {"cat":"动作","en":"grasp","zh":"抓取"},
        {"cat":"动作","en":"interact with","zh":"与……交互"},
        {"cat":"动作","en":"replace","zh":"替代"},
        {"cat":"评价","en":"autonomous","zh":"自主的"},
        {"cat":"评价","en":"dexterous","zh":"灵巧的"},
        {"cat":"评价","en":"a prototype","zh":"原型机"},
        {"cat":"数据","en":"in the next decade","zh":"未来十年"},
        {"cat":"数据","en":"mass production","zh":"量产"},
        {"cat":"专名","en":"large model","zh":"大模型"},
        {"cat":"专名","en":"reinforcement learning","zh":"强化学习"},
        {"cat":"专名","en":"joint","zh":"关节"},
        {"cat":"专名","en":"industrial robot","zh":"工业机器人"},
        {"cat":"动作","en":"collaborate","zh":"协作"},
        {"cat":"评价","en":"precise","zh":"精准的"},
        {"cat":"评价","en":"falling cost","zh":"成本下降"},
        {"cat":"问题","en":"caregiving","zh":"照护"},
        {"cat":"问题","en":"ethics","zh":"伦理"},
        {"cat":"数据","en":"mass production","zh":"量产"}
      ],
      sentences: [
        {"type":"开头","en":"Humanoid robots are moving from laboratories into factories and homes.","zh":"人形机器人正从实验室走进工厂与家庭。"},
        {"type":"机制","en":"Equipped with sensors and dexterous hands, they can perceive the environment and grasp objects.","zh":"借助传感器与灵巧手，它们能感知环境并抓取物体。"},
        {"type":"概念","en":"This combination of body and intelligence is called embodied intelligence.","zh":"这种身体与智能的结合被称为具身智能。"},
        {"type":"影响","en":"In manufacturing, they can take over dangerous and repetitive tasks.","zh":"在制造业，它们能接手危险重复的工作。"},
        {"type":"问题","en":"But the cost, safety and the fear of job losses remain concerns.","zh":"但成本、安全与失业担忧仍是问题。"},
        {"type":"收尾","en":"How we use them will shape the future of work.","zh":"我们如何使用它们，将塑造未来的工作。"}
      ],
      template: {
        open: "Humanoid robots are moving from laboratories into factories and homes.",
        close: "How we use them will shape the future of work."
      }
    },
    {
      id: 'T7', title: '中国航天与空间站', star: 6, kind: 'org', cat: '现代科技与产业',
      sources: [{ org: '海文', n: 1, level: '单篇', note: '2026-12-03' }],
      judged: '我不认：2026.06 第1套无人机、第3套科技医疗，科技族整族刚考完。',
      words: [
        {"cat":"专名","en":"space station","zh":"空间站"},
        {"cat":"专名","en":"Tiangong","zh":"天宫"},
        {"cat":"专名","en":"Shenzhou","zh":"神舟"},
        {"cat":"专名","en":"Chang'e","zh":"嫦娥"},
        {"cat":"专名","en":"lunar probe","zh":"月球探测器"},
        {"cat":"专名","en":"Tianwen","zh":"天问"},
        {"cat":"专名","en":"rover","zh":"巡视器"},
        {"cat":"动作","en":"launch","zh":"发射"},
        {"cat":"动作","en":"dock","zh":"对接"},
        {"cat":"动作","en":"orbit","zh":"环绕"},
        {"cat":"动作","en":"collect samples","zh":"采集样本"},
        {"cat":"评价","en":"manned spaceflight","zh":"载人航天"},
        {"cat":"评价","en":"independent innovation","zh":"自主创新"},
        {"cat":"数据","en":"since 2003","zh":"自2003年起"},
        {"cat":"数据","en":"the far side of the moon","zh":"月球背面"},
        {"cat":"专名","en":"carrier rocket","zh":"运载火箭"},
        {"cat":"专名","en":"satellite","zh":"卫星"},
        {"cat":"专名","en":"BeiDou","zh":"北斗"},
        {"cat":"专名","en":"space lab","zh":"空间实验室"},
        {"cat":"专名","en":"launch site","zh":"发射场"},
        {"cat":"动作","en":"spacewalk","zh":"出舱活动"},
        {"cat":"动作","en":"recover","zh":"回收"},
        {"cat":"评价","en":"lunar exploration","zh":"探月"},
        {"cat":"评价","en":"deep space exploration","zh":"深空探测"},
        {"cat":"数据","en":"the Long March","zh":"长征系列"}
      ],
      sentences: [
        {"type":"开头","en":"China's space programme has made remarkable progress in recent decades.","zh":"近几十年来，中国航天取得显著进展。"},
        {"type":"数据","en":"Since 2003, when Yang Liwei became the country's first astronaut, China has sent many crews into orbit.","zh":"自2003年杨利伟成为中国首位航天员以来，中国已多次将航天员送入轨道。"},
        {"type":"机制","en":"The Tiangong space station now hosts long-term crews and hundreds of experiments.","zh":"天宫空间站如今长期驻留乘组，开展数百项实验。"},
        {"type":"数据","en":"The Chang'e probes have brought back lunar samples, including from the far side of the moon.","zh":"嫦娥探测器带回了月球样本，包括月球背面的样本。"},
        {"type":"评价","en":"These achievements rest on independent innovation and years of quiet work.","zh":"这些成就依托自主创新与多年默默耕耘。"},
        {"type":"收尾","en":"Exploration is not a race but a shared human journey.","zh":"探索不是竞赛，而是人类共同的旅程。"}
      ],
      template: {
        open: "China's space programme has made remarkable progress in recent decades.",
        close: "Exploration is not a race but a shared human journey."
      }
    },
    {
      id: 'T8', title: '新质生产力与制造业升级', star: 6, kind: 'org', cat: '现代科技与产业',
      sources: [{ org: '海文', n: 1, level: '单篇', note: '2026-12-03' }],
      judged: '部分不认：概念空、文化负载低，六级更爱具体物。',
      words: [
        {"cat":"专名","en":"new quality productive forces","zh":"新质生产力"},
        {"cat":"专名","en":"high-quality development","zh":"高质量发展"},
        {"cat":"专名","en":"advanced manufacturing","zh":"先进制造"},
        {"cat":"专名","en":"emerging industry","zh":"新兴产业"},
        {"cat":"专名","en":"supply chain","zh":"供应链"},
        {"cat":"专名","en":"smart factory","zh":"智能工厂"},
        {"cat":"动作","en":"upgrade","zh":"升级"},
        {"cat":"动作","en":"transform","zh":"转型"},
        {"cat":"动作","en":"invest in R&D","zh":"投入研发"},
        {"cat":"评价","en":"innovative","zh":"创新的"},
        {"cat":"评价","en":"green transition","zh":"绿色转型"},
        {"cat":"评价","en":"labour productivity","zh":"劳动生产率"},
        {"cat":"政策","en":"talent cultivation","zh":"人才培养"},
        {"cat":"数据","en":"patents","zh":"专利"},
        {"cat":"数据","en":"the digital economy","zh":"数字经济"},
        {"cat":"专名","en":"big data","zh":"大数据"},
        {"cat":"专名","en":"cloud computing","zh":"云计算"},
        {"cat":"专名","en":"industrial chain","zh":"产业链"},
        {"cat":"专名","en":"high-end manufacturing","zh":"高端制造"},
        {"cat":"专名","en":"talent dividend","zh":"人才红利"},
        {"cat":"评价","en":"green and low-carbon","zh":"绿色低碳"},
        {"cat":"评价","en":"specialized and sophisticated SMEs","zh":"专精特新企业"},
        {"cat":"动作","en":"commercialization of research","zh":"科技成果转化"},
        {"cat":"动作","en":"digital industrialization","zh":"数字产业化"},
        {"cat":"数据","en":"artificial intelligence","zh":"人工智能"}
      ],
      sentences: [
        {"type":"开头","en":"New quality productive forces have become a key concept in China's economic policy.","zh":"新质生产力已成为中国经济政策的关键概念。"},
        {"type":"定义","en":"The term refers to growth driven by innovation, technology and talent rather than by more inputs.","zh":"它指由创新、技术与人才驱动、而非靠更多投入的增长。"},
        {"type":"机制","en":"Smart factories and digital supply chains raise productivity while cutting waste.","zh":"智能工厂与数字供应链在提高生产率的同时减少浪费。"},
        {"type":"数据","en":"China now leads the world in the number of patents and in the scale of its digital economy.","zh":"中国目前在专利数量与数字经济规模上居世界前列。"},
        {"type":"评价","en":"The shift also demands a green transition and a skilled workforce.","zh":"这一转型也要求绿色转型与技能人才。"},
        {"type":"收尾","en":"The goal is not simply more output but better growth.","zh":"目标不只是更多产出，而是更好的增长。"}
      ],
      template: {
        open: "New quality productive forces have become a key concept in China's economic policy.",
        close: "The goal is not simply more output but better growth."
      }
    },
    {
      id: 'T9', title: '远程医疗与智慧医疗', star: 6, kind: 'org', cat: '社会民生与治理',
      sources: [{ org: '海文', n: 1, level: '单篇', note: '2026-12-03' }],
      judged: '我不认：2026.06 第3套就是科技医疗，刚考。',
      words: [
        {"cat":"专名","en":"telemedicine","zh":"远程医疗"},
        {"cat":"专名","en":"online consultation","zh":"在线问诊"},
        {"cat":"专名","en":"AI-assisted diagnosis","zh":"AI 辅助诊断"},
        {"cat":"专名","en":"electronic health record","zh":"电子健康档案"},
        {"cat":"专名","en":"specialist","zh":"专科医生"},
        {"cat":"专名","en":"primary care","zh":"基层医疗"},
        {"cat":"动作","en":"consult a doctor","zh":"问诊"},
        {"cat":"动作","en":"prescribe","zh":"开处方"},
        {"cat":"动作","en":"monitor","zh":"监测"},
        {"cat":"评价","en":"accessible","zh":"可及的"},
        {"cat":"评价","en":"wearable device","zh":"可穿戴设备"},
        {"cat":"问题","en":"data security","zh":"数据安全"},
        {"cat":"数据","en":"rural areas","zh":"农村地区"},
        {"cat":"数据","en":"medical resources","zh":"医疗资源"},
        {"cat":"动作","en":"make an appointment","zh":"挂号"},
        {"cat":"动作","en":"follow-up visit","zh":"复诊"},
        {"cat":"专名","en":"chronic disease","zh":"慢性病"},
        {"cat":"专名","en":"remote surgery","zh":"远程手术"},
        {"cat":"专名","en":"medical record","zh":"病历"},
        {"cat":"专名","en":"medical insurance","zh":"医保"},
        {"cat":"评价","en":"tiered diagnosis","zh":"分级诊疗"},
        {"cat":"问题","en":"digital divide","zh":"数字鸿沟"},
        {"cat":"问题","en":"privacy","zh":"隐私"},
        {"cat":"数据","en":"medical image","zh":"医学影像"}
      ],
      sentences: [
        {"type":"开头","en":"Telemedicine is changing the way people see a doctor.","zh":"远程医疗正在改变人们看病的方式。"},
        {"type":"机制","en":"Through video calls and online platforms, patients in remote villages can consult specialists in big cities.","zh":"通过视频通话与线上平台，偏远乡村患者能向大城市专家问诊。"},
        {"type":"影响","en":"This helps balance medical resources between urban and rural areas.","zh":"这有助于平衡城乡医疗资源。"},
        {"type":"数据","en":"AI-assisted diagnosis can read images faster than a tired human eye.","zh":"AI 辅助诊断读片比疲惫的人眼更快。"},
        {"type":"问题","en":"But data security and the quality of online advice must be guaranteed.","zh":"但数据安全与线上建议质量必须得到保障。"},
        {"type":"收尾","en":"Technology cannot replace a doctor's care, but it can bring that care closer.","zh":"技术不能替代医生的关怀，但能让关怀更近。"}
      ],
      template: {
        open: "Telemedicine is changing the way people see a doctor.",
        close: "Technology cannot replace a doctor's care, but it can bring that care closer."
      }
    },
    {
      id: 'T10', title: '非物质文化遗产数字化传播', star: 5, kind: 'org', cat: '传统文化与艺术',
      sources: [{ org: '无', n: 0, level: '仅举例', note: '新东方 2026-11-12 只在“传统文化+科技融合”的举例句中出现，非独立押题' }],
      judged: '已降权：0 家独立押题。作融合题载体准备，不作独立题材单押。',
      words: [
        {"cat":"专名","en":"intangible cultural heritage","zh":"非物质文化遗产"},
        {"cat":"专名","en":"digitization","zh":"数字化"},
        {"cat":"专名","en":"3D scanning","zh":"三维扫描"},
        {"cat":"专名","en":"virtual museum","zh":"虚拟博物馆"},
        {"cat":"专名","en":"inheritor","zh":"传承人"},
        {"cat":"专名","en":"digital archive","zh":"数字档案"},
        {"cat":"动作","en":"preserve","zh":"保护"},
        {"cat":"动作","en":"revitalize","zh":"活化"},
        {"cat":"动作","en":"livestream","zh":"直播"},
        {"cat":"评价","en":"endangered","zh":"濒危的"},
        {"cat":"评价","en":"handicraft","zh":"手工艺"},
        {"cat":"评价","en":"audience","zh":"受众"},
        {"cat":"问题","en":"authenticity","zh":"原真性"},
        {"cat":"数据","en":"thousands of items","zh":"数千个项目"},
        {"cat":"专名","en":"craft skill","zh":"技艺"},
        {"cat":"专名","en":"online exhibition","zh":"云展览"},
        {"cat":"专名","en":"digital collectible","zh":"数字藏品"},
        {"cat":"专名","en":"cultural space","zh":"文化空间"},
        {"cat":"动作","en":"oral transmission","zh":"口传心授"},
        {"cat":"动作","en":"rescue recording","zh":"抢救性记录"},
        {"cat":"动作","en":"adaptive reuse","zh":"活化利用"},
        {"cat":"评价","en":"immersive","zh":"沉浸式的"},
        {"cat":"政策","en":"integration of culture and tourism","zh":"文旅融合"},
        {"cat":"数据","en":"short video","zh":"短视频"}
      ],
      sentences: [
        {"type":"开头","en":"Intangible cultural heritage is being given a second life by digital technology.","zh":"数字技术正在给非物质文化遗产第二次生命。"},
        {"type":"机制","en":"3D scanning and digital archives record the skills of ageing inheritors before they disappear.","zh":"三维扫描与数字档案在年迈传承人的技艺消失前将其记录下来。"},
        {"type":"影响","en":"Virtual museums and livestreams bring crafts to audiences who may never visit the workshop.","zh":"虚拟博物馆与直播把工艺带给可能永远不会去作坊的受众。"},
        {"type":"数据","en":"Thousands of items have been documented, from paper-cutting to shadow puppetry.","zh":"从剪纸到皮影，数千个项目已被记录。"},
        {"type":"问题","en":"But a recording is not the same as a living practice.","zh":"但录像不等于活着的实践。"},
        {"type":"收尾","en":"What is recorded can survive; what is shared can live again.","zh":"被记录的得以留存，被分享的得以重生。"}
      ],
      template: {
        open: "Intangible cultural heritage is being given a second life by digital technology.",
        close: "What is recorded can survive; what is shared can live again."
      }
    },
    {
      id: 'T11', title: '新能源汽车与充电基础设施', star: 1, kind: 'ext', cat: '现代科技与产业',
      sources: [{ org: '无', n: 0, level: '无背书', note: '2026-12 场次无机构押' }],
      judged: '纯我的判断：具体物 + 数据足 + 政策强，符合六级翻译口味。押它＝跟我对赌。',
      words: [
        {"cat":"专名","en":"new energy vehicle","zh":"新能源汽车"},
        {"cat":"专名","en":"electric vehicle","zh":"电动汽车"},
        {"cat":"专名","en":"charging pile","zh":"充电桩"},
        {"cat":"专名","en":"battery","zh":"电池"},
        {"cat":"专名","en":"green plate","zh":"绿色车牌"},
        {"cat":"动作","en":"charge","zh":"充电"},
        {"cat":"动作","en":"replace","zh":"替代"},
        {"cat":"动作","en":"cut emissions","zh":"减排"},
        {"cat":"评价","en":"zero-emission","zh":"零排放的"},
        {"cat":"评价","en":"range","zh":"续航"},
        {"cat":"政策","en":"subsidy","zh":"补贴"},
        {"cat":"政策","en":"carbon neutrality","zh":"碳中和"},
        {"cat":"数据","en":"the world's largest market","zh":"全球最大市场"},
        {"cat":"数据","en":"market share","zh":"市场份额"},
        {"cat":"专名","en":"fast charging","zh":"快充"},
        {"cat":"专名","en":"battery swapping","zh":"换电"},
        {"cat":"专名","en":"battery recycling","zh":"电池回收"},
        {"cat":"专名","en":"complete vehicle","zh":"整车"},
        {"cat":"评价","en":"intelligent connected","zh":"智能网联"},
        {"cat":"评价","en":"autonomous driving","zh":"自动驾驶"},
        {"cat":"数据","en":"penetration rate","zh":"渗透率"},
        {"cat":"数据","en":"export","zh":"出口"},
        {"cat":"政策","en":"dual credit policy","zh":"双积分政策"},
        {"cat":"问题","en":"supply chain","zh":"供应链"}
      ],
      sentences: [
        {"type":"开头","en":"New energy vehicles have moved from the edge of the market to its centre.","zh":"新能源汽车已从市场边缘走到中心。"},
        {"type":"数据","en":"China is now the world's largest market for electric cars.","zh":"中国现为全球最大的电动汽车市场。"},
        {"type":"机制","en":"Subsidies, green plates and a growing network of charging piles have encouraged buyers.","zh":"补贴、绿牌与不断扩大的充电桩网络鼓励了购买。"},
        {"type":"影响","en":"They cut emissions and reduce the country's dependence on imported oil.","zh":"它们减少排放，降低对进口石油的依赖。"},
        {"type":"问题","en":"Range anxiety and battery recycling still worry some drivers.","zh":"续航焦虑与电池回收仍让部分车主担心。"},
        {"type":"收尾","en":"The road to green transport is built one charging pile at a time.","zh":"绿色出行之路，是一个充电桩一个充电桩铺出来的。"}
      ],
      template: {
        open: "New energy vehicles have moved from the edge of the market to its centre.",
        close: "The road to green transport is built one charging pile at a time."
      }
    },
    {
      id: 'T12', title: '城市绿道与公园城市', star: 5, kind: 'ext', cat: '社会民生与治理',
      sources: [{ org: '无', n: 0, level: '无背书', note: '0 家' }],
      judged: '纯我的判断。与 2026.06 第1套“热爱自然/城市化”邻近。',
      words: [
        {"cat":"专名","en":"greenway","zh":"绿道"},
        {"cat":"专名","en":"park city","zh":"公园城市"},
        {"cat":"专名","en":"green space","zh":"绿地"},
        {"cat":"专名","en":"cycling lane","zh":"自行车道"},
        {"cat":"专名","en":"ecological corridor","zh":"生态廊道"},
        {"cat":"动作","en":"connect","zh":"连接"},
        {"cat":"动作","en":"stroll","zh":"散步"},
        {"cat":"动作","en":"commute","zh":"通勤"},
        {"cat":"评价","en":"walkable","zh":"适宜步行的"},
        {"cat":"评价","en":"biodiversity","zh":"生物多样性"},
        {"cat":"评价","en":"quality of life","zh":"生活质量"},
        {"cat":"数据","en":"kilometres of greenways","zh":"公里绿道"},
        {"cat":"数据","en":"residents","zh":"居民"},
        {"cat":"专名","en":"slow traffic system","zh":"慢行系统"},
        {"cat":"专名","en":"pocket park","zh":"口袋公园"},
        {"cat":"专名","en":"waterfront","zh":"滨水空间"},
        {"cat":"专名","en":"community garden","zh":"社区花园"},
        {"cat":"动作","en":"cycle","zh":"骑行"},
        {"cat":"评价","en":"barrier-free","zh":"无障碍的"},
        {"cat":"评价","en":"livable","zh":"宜居的"},
        {"cat":"政策","en":"urban renewal","zh":"城市更新"},
        {"cat":"政策","en":"ecological restoration","zh":"生态修复"},
        {"cat":"数据","en":"rain garden","zh":"雨水花园"}
      ],
      sentences: [
        {"type":"开头","en":"Greenways have become a familiar part of Chinese cities.","zh":"绿道已成为中国城市中熟悉的一部分。"},
        {"type":"机制","en":"They connect parks, rivers and residential areas into a continuous network.","zh":"它们把公园、河流与居住区连成连续的网络。"},
        {"type":"影响","en":"Residents can walk, cycle or simply sit, instead of driving to a distant park.","zh":"居民可以步行、骑行或只是坐坐，而不必开车去远处公园。"},
        {"type":"评价","en":"Greenways also serve as ecological corridors for birds and insects.","zh":"绿道也是鸟类与昆虫的生态廊道。"},
        {"type":"数据","en":"Many cities now measure their progress in kilometres of greenways rather than in new towers.","zh":"许多城市如今用绿道公里数而非新楼数量衡量进步。"},
        {"type":"收尾","en":"A good city is measured not by its towers but by the life between them.","zh":"衡量一座好城市的不是高楼，而是高楼之间的生活。"}
      ],
      template: {
        open: "Greenways have become a familiar part of Chinese cities.",
        close: "A good city is measured not by its towers but by the life between them."
      }
    },
    {
      id: 'T13', title: '农村电商与直播带货', star: 6, kind: 'prec', cat: '现代科技与产业',
      sources: [{ org: '真题', n: 1, level: '真题', note: '2026-06 第2套已考' }],
      judged: '参照项，不押：刚考过。留作素材与词汇储备。',
      words: [
        {"cat":"专名","en":"rural e-commerce","zh":"农村电商"},
        {"cat":"专名","en":"livestreaming sales","zh":"直播带货"},
        {"cat":"专名","en":"logistics","zh":"物流"},
        {"cat":"专名","en":"express delivery","zh":"快递"},
        {"cat":"专名","en":"agricultural products","zh":"农产品"},
        {"cat":"专名","en":"specialty","zh":"特产"},
        {"cat":"动作","en":"sell online","zh":"线上销售"},
        {"cat":"动作","en":"deliver","zh":"配送"},
        {"cat":"动作","en":"lift incomes","zh":"提高收入"},
        {"cat":"评价","en":"rural revitalization","zh":"乡村振兴"},
        {"cat":"评价","en":"cold chain","zh":"冷链"},
        {"cat":"问题","en":"market access","zh":"市场准入"},
        {"cat":"数据","en":"county-level logistics","zh":"县域物流"},
        {"cat":"数据","en":"farmers","zh":"农民"},
        {"cat":"专名","en":"livestreamer","zh":"主播"},
        {"cat":"专名","en":"place of origin","zh":"产地"},
        {"cat":"专名","en":"warehouse","zh":"仓储"},
        {"cat":"动作","en":"support farmers","zh":"助农"},
        {"cat":"评价","en":"branding","zh":"品牌建设"},
        {"cat":"评价","en":"county-level","zh":"县域的"},
        {"cat":"政策","en":"delivery to villages","zh":"快递进村"},
        {"cat":"数据","en":"repeat purchase","zh":"复购"},
        {"cat":"数据","en":"return rate","zh":"退货率"},
        {"cat":"问题","en":"supply chain","zh":"供应链"}
      ],
      sentences: [
        {"type":"开头","en":"Rural e-commerce has changed the way farmers sell their produce.","zh":"农村电商改变了农民销售农产品的方式。"},
        {"type":"机制","en":"With a phone and a livestream, a farmer can reach customers thousands of kilometres away.","zh":"一部手机、一场直播，农民就能触达数千公里外的顾客。"},
        {"type":"数据","en":"Express delivery now reaches most villages, and county-level logistics hubs keep costs down.","zh":"快递如今覆盖大多数村庄，县域物流枢纽降低了成本。"},
        {"type":"影响","en":"Fresh fruit and specialty food reach cities in days, and incomes rise.","zh":"新鲜水果与特产几天内进城，收入随之提高。"},
        {"type":"问题","en":"But quality control and the cold chain are still weak in some places.","zh":"但部分地区的品控与冷链仍然薄弱。"},
        {"type":"收尾","en":"The internet has shortened the distance between the field and the table.","zh":"互联网缩短了从田间到餐桌的距离。"}
      ],
      template: {
        open: "Rural e-commerce has changed the way farmers sell their produce.",
        close: "The internet has shortened the distance between the field and the table."
      }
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