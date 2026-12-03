import type { ThinkerEntry } from "../types";

export const thinkersB: ThinkerEntry[] = [
  {
    kind: "thinker",
    slug: "bourdieu",
    name: "皮埃尔·布迪厄",
    originalName: "Pierre Bourdieu",
    years: "1930–2002",
    region: "法国",
    oneLiner: "用习性、资本和场域解释实践与再生产。",
    summary:
      "布迪厄把结构放进身体和分类，又把行动写成有策略的实践。他的经验工作同时使用统计、通信调查和细读，不肯在宏观与微观之间选边。",
    aliases: ["布迪厄", "布尔迪厄", "布丢", "Bourdieu"],
    tags: ["欧陆", "当代"],
    biography:
      "布迪厄生于法国西南部的农村家庭，就读于巴黎高师，曾在阿尔及利亚战争期间做实地研究。这段经历使他远离只在概念里打转的理论。《继承人》《再生产》《区隔》《实践感》和晚年的《世界的苦难》分别处理学校、趣味、实践理论和日常痛苦。他后期也以公共知识分子的方式介入新自由主义和媒体，但那些政治文章不能代替他的概念工作。",
    ideas: [
      {
        title: "习性",
        detail: "习性是持久并可转移的性情系统。它由生活条件塑造，又让人在新的情境里产生看起来自发、其实有来历的判断。也译作惯习。它持久，但当场域变化太快时会错位。",
      },
      {
        title: "资本与场域",
        detail: "经济、文化、社会和象征资本的价值取决于场域。学术、艺术、官僚各有自己的赌注。社会资本在他这里是支配关系中的资源，不是科尔曼那种功能定义。",
      },
      {
        title: "符号暴力",
        detail: "当被支配者也用支配者的范畴感知世界，强制就不必每次出场。学校把文化继承转换成才华，是他最著名的例子。误识不是智商问题。",
      },
      {
        title: "反思性",
        detail: "社会学必须把自己的位置、学术场域的利益和研究者的习性纳入对象。反思不是在前言里声明身份，而是方法的一部分。",
      },
    ],
    works: [
      { title: "区隔", year: "1979", note: "La Distinction" },
      { title: "实践感", year: "1980", note: "Le Sens pratique" },
      { title: "再生产", year: "1970", note: "与帕斯隆合著" },
      { title: "世界的苦难", year: "1993" },
    ],
    influence:
      "教育、文化、阶级和身体的研究很难绕过他。实践理论成为和理性选择、功能论并立的一种解释语言。对他的批评也已经是传统的一部分：循环论证、对政治断裂估计不足、资本计量过粗。",
    pitfalls: [
      "习性不是“文化”或“习惯”的替换词。没有场域和资本，单独使用习性几乎总会变成循环。",
      "《区隔》里的法国趣味地图不能直接当成当下中国的阶层指南，机制可以借用，图案要重做。",
    ],
    related: [
      { kind: "theory", slug: "practice" },
      { kind: "theory", slug: "conflict" },
      { kind: "theory", slug: "structuration" },
      { kind: "method", slug: "mixed-methods" },
      { kind: "method", slug: "survey" },
      { kind: "thinker", slug: "giddens" },
    ],
    furtherReading: [
      { title: "区隔", author: "皮埃尔·布迪厄" },
      { title: "实践感", author: "皮埃尔·布迪厄" },
    ],
  },
  {
    kind: "thinker",
    slug: "foucault",
    name: "米歇尔·福柯",
    originalName: "Michel Foucault",
    years: "1926–1984",
    region: "法国",
    oneLiner: "追问知识、权力和主体如何在历史中互相构成。",
    summary:
      "福柯不把权力理解成一件可以被谁拥有的东西。他研究权力如何通过纪律、话语和治理术生产可管理的主体。",
    aliases: ["福柯", "傅柯", "Foucault"],
    tags: ["欧陆", "当代"],
    biography:
      "福柯就读于巴黎高师，早期作品讨论疯癫、医学和人文科学的知识型。《词与物》《规训与惩罚》和《性史》第一卷使他成为1970年代最有影响的思想者之一。1970年起他在法兰西学院任教。晚年转向古代伦理和自我技术。他也参与监狱信息小组等政治实践。读他要按时期读，考古学、谱系学和晚期伦理不是同一方法。",
    ideas: [
      {
        title: "话语与知识型",
        detail: "一个时代能够被当成严肃知识的陈述有其规则。话语不只是语言风格，它规定什么能成为对象、谁能说话、什么算验证。",
      },
      {
        title: "规训权力",
        detail: "现代权力较少表现为公开的屠杀，较多表现为检查、时间表、评分和可见性。圆形监狱是一种图表：人因为可能被看见而约束自己。",
      },
      {
        title: "生命权力",
        detail: "权力开始管理人口的出生、健康、寿命和种族。它和针对个别身体的规训并存。福柯后来也用治理术讨论引导行为的技术。",
      },
      {
        title: "权力生产主体",
        detail: "权力不只压抑已经存在的主体。性的告白、诊断和身份类别也生产人理解自己的方式。哪里有权力，哪里就有抵抗，但抵抗不是权力之外的纯洁地点。",
      },
    ],
    works: [
      { title: "疯癫与文明", year: "1961" },
      { title: "词与物", year: "1966" },
      { title: "规训与惩罚", year: "1975" },
      { title: "性史", year: "1976年起", note: "第一卷《认知的意志》最常被社会学引用" },
    ],
    influence:
      "话语分析、治理研究、性别和身体研究、萨义德的东方学，都经过他。哈贝马斯批评他缺少规范标准，无法说明为什么要抵抗。这个争论是理论史的一部分，不是脚注。",
    pitfalls: [
      "“权力无处不在”不是“一切都一样压迫”。他要求区分技术、尺度和对象。",
      "圆形监狱不是对所有现代组织的完整描述。它是一个用来显出可见性机制的模型。",
    ],
    related: [
      { kind: "theory", slug: "postcolonial" },
      { kind: "method", slug: "discourse-analysis" },
      { kind: "thinker", slug: "said" },
      { kind: "thinker", slug: "butler" },
      { kind: "thinker", slug: "habermas" },
      { kind: "method", slug: "comparative-historical" },
    ],
    furtherReading: [
      { title: "规训与惩罚", author: "米歇尔·福柯" },
      { title: "必须保卫社会", author: "米歇尔·福柯", note: "法兰西学院演讲，有助于区分规训与生命政治" },
    ],
  },
  {
    kind: "thinker",
    slug: "habermas",
    name: "尤尔根·哈贝马斯",
    originalName: "Jürgen Habermas",
    years: "1929–",
    region: "德国",
    oneLiner: "用公共领域和交往理性为批判理论补上规范基础。",
    summary:
      "哈贝马斯关心人如何通过不受强制的理由交换形成共同规范。他批评工具理性殖民生活世界，也批评福柯只有权力、没有可辩护的标准。",
    aliases: ["哈贝马斯", "Habermas"],
    tags: ["欧陆", "当代"],
    biography:
      "哈贝马斯属法兰克福学派的第二代，1960年代以《公共领域的结构转型》成名，后来在法兰克福和施塔恩贝格工作。《交往行为理论》是他的系统著作，《在事实与规范之间》把这套理论带到法律和民主。他长期参与德国和欧洲的公共辩论。读他时，历史诊断和规范理论是绑在一起的。",
    ideas: [
      {
        title: "公共领域",
        detail: "资产阶级公共领域曾让私人聚到一起，用理由讨论公共事务。它后来被国家和商业宣传重新塑造。这是历史判断，也是他不肯放弃的规范尺度。",
      },
      {
        title: "交往理性",
        detail: "以理解为目的的言语行为隐含着可理解、真实、正当和真诚的要求。这些要求在实际谈话中常常被扭曲，但它们提供了批评扭曲的标准。",
      },
      {
        title: "系统与生活世界",
        detail: "货币和权力是协调复杂社会的媒介。当它们侵入家庭、学校和文化这些依靠相互理解的领域，就发生生活世界的殖民化。",
      },
      {
        title: "商谈与法律",
        detail: "规范的有效性来自一切相关者原则上能够同意的理由。现代法律要同时是实证的和合法的，这个张力是民主法治国的核心。",
      },
    ],
    works: [
      { title: "公共领域的结构转型", year: "1962" },
      { title: "交往行为理论", year: "1981" },
      { title: "在事实与规范之间", year: "1992" },
    ],
    influence:
      "民主理论、公共传播研究和批判理论的规范转向都深受他影响。经验研究者常常觉得他太哲学；他则认为没有规范语言的权力分析无法说明批判为什么正当。",
    pitfalls: [
      "交往理性不是主张现实谈话都很理性。它是重建说话时已经预设的要求。",
      "早期公共领域研究被批评以欧洲有产男性为模型。这个批评需要面对，不能用后来的体系著作把它抹掉。",
    ],
    related: [
      { kind: "theory", slug: "critical-theory" },
      { kind: "thinker", slug: "foucault" },
      { kind: "thinker", slug: "weber" },
      { kind: "thinker", slug: "marx" },
      { kind: "method", slug: "discourse-analysis" },
    ],
    furtherReading: [
      { title: "公共领域的结构转型", author: "尤尔根·哈贝马斯" },
      { title: "交往行为理论", author: "尤尔根·哈贝马斯", note: "可先读导论和第二卷关于生活世界的部分" },
    ],
  },
  {
    kind: "thinker",
    slug: "giddens",
    name: "安东尼·吉登斯",
    originalName: "Anthony Giddens",
    years: "1938–",
    region: "英国",
    oneLiner: "提出结构化理论，并分析现代性的脱域、信任和风险。",
    summary:
      "吉登斯试图结束“结构决定行动”还是“行动创造结构”的课堂对立。结构是行动使用并再生产的规则和资源。",
    aliases: ["吉登斯", "Giddens"],
    tags: ["当代", "欧陆"],
    biography:
      "吉登斯长期在剑桥任教，后来担任伦敦经济学院院长。早期著作清理经典和既有方法，《社会的构成》给出结构化理论，《民族—国家与暴力》处理现代国家，《现代性的后果》和《现代性与自我认同》转向个人经验。1990年代他对第三条道路的政治写作影响工党辩论。政治小册子和他的社会理论应当分开评价。",
    ideas: [
      {
        title: "结构二重性",
        detail: "结构不是站在行动外面的力量。规则和资源使行动可能，行动又把它们再生产出来。这是二重性，不是两样东西互相影响的二元论。",
      },
      {
        title: "实践意识",
        detail: "人知道如何继续社会生活，却常常说不出理论。这种实践意识和可以清楚讲述的话语意识不同，也不同于精神分析意义上的无意识。",
      },
      {
        title: "现代性的脱域",
        detail: "关系从具体地点被抽离，靠专家系统和象征标志重新连接。信任因此指向不在场的制度。风险成为面向未来的计算，而不只是古老的危险。",
      },
      {
        title: "反思性",
        detail: "现代社会生活不断吸收关于自身的知识。统计、治疗语言和社会学本身都会改变它们所描述的对象。这使预测和社会运动都变得不稳定。",
      },
    ],
    works: [
      { title: "社会学方法的新规则", year: "1976" },
      { title: "社会的构成", year: "1984" },
      { title: "现代性的后果", year: "1990" },
      { title: "民族—国家与暴力", year: "1985" },
    ],
    influence:
      "结构化理论成为教学中对照布迪厄的标准方案，也影响了地理学和制度研究。许多经验研究者觉得它很难指导具体设计。现代性论述则和贝克的风险社会互相阅读。",
    pitfalls: [
      "不要用他的政治顾问角色解释《社会的构成》。那是后来的事。",
      "“结构和行动互相构成”这句话太容易。若说不出规则、资源和例行化，就还没有用他的理论。",
    ],
    related: [
      { kind: "theory", slug: "structuration" },
      { kind: "theory", slug: "practice" },
      { kind: "theory", slug: "risk-society" },
      { kind: "thinker", slug: "bourdieu" },
      { kind: "thinker", slug: "beck" },
      { kind: "thinker", slug: "goffman" },
    ],
    furtherReading: [
      { title: "社会的构成", author: "安东尼·吉登斯" },
      { title: "现代性的后果", author: "安东尼·吉登斯" },
    ],
  },
  {
    kind: "thinker",
    slug: "butler",
    name: "朱迪斯·巴特勒",
    originalName: "Judith Butler",
    years: "1956–",
    region: "美国",
    oneLiner: "用表演性说明性别规范如何在重复中生产它所声称的本质。",
    summary:
      "巴特勒论证，性别不是内在本质的外在表达。可理解的身体是规范重复引用的结果。这个论点改变了女性主义内部关于“女人”这个主体的争论。",
    aliases: ["巴特勒", "巴勒特", "Butler", "Judith Butler"],
    tags: ["当代", "美国"],
    biography:
      "巴特勒接受哲学训练，工作跨越女性主义、精神分析、福柯和德里达。《性别麻烦》出版于1990年，随后的《身体之重》《消解性别》继续处理物质性、心理和规范。后来的著作也讨论战争、哀悼和可被哀悼的生命。社会学引用她，多半不是因为她做了田野，而是因为她改变了性别作为分析对象的方式。",
    ideas: [
      {
        title: "表演性",
        detail: "性别是一套被重复的身体风格化，规范通过这些重复获得看起来像本质的效果。表演性来自言语行为理论的传统：话语做事情，而不只是描述事情。",
      },
      {
        title: "异性恋矩阵",
        detail: "文化中的可理解性常常要求生理性别、社会性别和欲望按异性恋秩序连成一条直线。落在线外的身体会被当成不可理解、病态或滑稽。",
      },
      {
        title: "没有事先的主体",
        detail: "女性主义若假定已经存在统一的“妇女”主体，可能把规范生产出来的类别当成基础。政治不必先有纯洁身份才能发生。",
      },
      {
        title: "可哀悼性",
        detail: "后来的伦理政治写作追问哪些生命的丧失会被公开当成丧失。承认不是情绪，而是框架问题。",
      },
    ],
    works: [
      { title: "性别麻烦", year: "1990", note: "Gender Trouble" },
      { title: "身体之重", year: "1993", note: "Bodies That Matter" },
      { title: "消解性别", year: "2004", note: "Undoing Gender" },
    ],
    influence:
      "酷儿理论和性别社会学把表演性当成必读概念。经验研究者需要把它翻译成可观察的规范重复，而不是停在词上。她也持续受到“忽视物质生活”的批评，并在后来的书里回应身体的物质化。",
    pitfalls: [
      "表演性不是戈夫曼意义上的上台表演，更不是早上自由挑选一种性别。重复受规范约束，失败会受惩罚。",
      "她没有说生物身体不存在。她追问我们如何才能指认一个“先于话语的身体”。",
    ],
    related: [
      { kind: "theory", slug: "feminism" },
      { kind: "theory", slug: "intersectionality" },
      { kind: "thinker", slug: "foucault" },
      { kind: "thinker", slug: "goffman" },
      { kind: "method", slug: "discourse-analysis" },
    ],
    furtherReading: [
      { title: "性别麻烦", author: "朱迪斯·巴特勒", note: "先读她对波伏瓦、克里斯特娃和福柯的讨论，不要只读别人的转述" },
    ],
  },
  {
    kind: "thinker",
    slug: "said",
    name: "爱德华·萨义德",
    originalName: "Edward W. Said",
    years: "1935–2003",
    region: "巴勒斯坦 / 美国",
    oneLiner: "揭示东方学作为知识与帝国权力的合作方式。",
    summary:
      "萨义德说明，“东方”不是等待被发现的自然对象，而是在学术、文学和殖民行政中被反复生产的形象。他同时也是比较文学学者和巴勒斯坦问题的公共写作者。",
    aliases: ["萨义德", "赛义德", "Said", "Edward Said"],
    tags: ["当代"],
    biography:
      "萨义德生于耶路撒冷，在开罗和美国受教育，长期任哥伦比亚大学英文与比较文学教授。1978年的《东方学》开创了英语世界后殖民批评的一个主要方向。《文化与帝国主义》把视野扩到小说与帝国统治的配合。他也为巴勒斯坦人的政治权利写作，并讨论知识分子的流亡位置。批评者包括来自伊斯兰研究、马克思主义和后殖民内部的不同声音。",
    ideas: [
      {
        title: "东方学",
        detail: "东方学是一种陈述东方的风格，使东方成为同质、被动、等待西方定义的对象。它不是个别偏见的总和，而是学术权威、美学和统治技术的配合。",
      },
      {
        title: "对照与他者",
        detail: "西方对自身理性、成熟和民主的想象，依赖一个被写成相反品质的东方。身份在对照中被制造。",
      },
      {
        title: "文化与帝国",
        detail: "小说和地理想象参与使帝国变得可居住、可叙述。文化不是政治的装饰，它分配谁的生活被写成历史。",
      },
      {
        title: "世俗批评",
        detail: "他主张知识分子保持世俗的、不归顺单一宗派或专业自满的批评位置。这个主张本身也受到“谁有条件流亡”的追问。",
      },
    ],
    works: [
      { title: "东方学", year: "1978", note: "Orientalism" },
      { title: "文化与帝国主义", year: "1993" },
      { title: "知识分子论", year: "1994", note: "Representations of the Intellectual" },
    ],
    influence:
      "后殖民理论几乎都要经过《东方学》，无论是继承还是批评。它对社会学的意义是：区域研究、民族志和发展话语都要接受“知识如何造出对象”的检查。",
    pitfalls: [
      "东方学不是“不能研究亚洲”。萨义德批评的是一套把亚洲写成他者的权威形式。",
      "不要把所有对非西方社会的概括都叫东方主义。这个概念若失去文本和制度的证据，就变成口头禅。",
    ],
    related: [
      { kind: "theory", slug: "postcolonial" },
      { kind: "thinker", slug: "foucault" },
      { kind: "thinker", slug: "gramsci" },
      { kind: "method", slug: "discourse-analysis" },
      { kind: "method", slug: "content-analysis" },
    ],
    furtherReading: [
      { title: "东方学", author: "爱德华·萨义德", note: "同时读导论和他后来对批评者的回应" },
    ],
  },
  {
    kind: "thinker",
    slug: "fei",
    name: "费孝通",
    originalName: "Fei Xiaotong",
    years: "1910–2005",
    region: "中国",
    oneLiner: "以社区研究讨论乡土中国的差序格局、礼治和小城镇道路。",
    summary:
      "费孝通是把人类学方法用于中国社会并形成自己概念的社会学家。江村、乡土中国和后来的小城镇研究，是一条不断重访的问题线，不是三本互不相关的书。",
    aliases: ["费孝通", "Fei Xiaotong", "费孝通", "差序格局"],
    tags: ["中国"],
    biography:
      "费孝通受吴文藻和燕京大学社区研究传统影响，又在伦敦政治经济学院跟随马林诺夫斯基学习。1939年英文出版的《江村经济》以开弦弓村的经济生活为个案，马林诺夫斯基作序。1940年代的《乡土中国》《生育制度》转向类型和概念。《乡土中国》中的差序格局成为理解中国社会关系的经典表述。1957年的重访和晚年的小城镇、中华民族多元一体格局，表明他不断修改早期判断。",
    ideas: [
      {
        title: "差序格局",
        detail: "他用石头丢进水里的涟漪，对比西洋团体格局里界限清楚的团体。中国传统关系以己为中心，依亲属和交情向外推，远近不同，道德责任也不同。这是理想型的对照，不是对所有中国人的测量。",
      },
      {
        title: "礼治与长老权力",
        detail: "乡土社会的秩序较多依靠熟悉和礼，而不是依靠事事诉诸法律的法治。长老权力来自传统对变迁的缓慢。他同时也写出，这种秩序在社会变动中会失灵。",
      },
      {
        title: "社区研究与类型",
        detail: "从一个村子认识中国，不能靠宣布它典型。费孝通后来强调类型比较：先认识一种经济类型，再看它在什么条件下变化。江村是可以重访的类型，不是中国的缩影。",
      },
      {
        title: "多元一体",
        detail: "1980年代末他提出中华民族多元一体：各民族有自身历史，又在长期互动中形成共同体。这个表述既是学术判断，也进入了公共讨论，使用时要把它和具体历史研究分开看。",
      },
    ],
    works: [
      { title: "江村经济", year: "1939", note: "Peasant Life in China" },
      { title: "乡土中国", year: "1947" },
      { title: "生育制度", year: "1947" },
      { title: "乡土重建", year: "1948" },
    ],
    influence:
      "差序格局几乎成为中文社会学的共同语言，也因此最容易被用滑。社区研究传统、小城镇研究和民族研究都继续引用他。把他只写成“中国文化的代言人”，会低估他作为方法作者的一面。",
    pitfalls: [
      "差序格局不是“中国人讲关系、西方人讲原则”的民族性格。它是一种社会结构的理想型，而且写于特定的乡土转型期。",
      "功能论影响了他的早期社区研究，但他后来对江村的重访就是在修改早期图景。",
    ],
    related: [
      { kind: "method", slug: "ethnography" },
      { kind: "method", slug: "case-study" },
      { kind: "method", slug: "social-mapping" },
      { kind: "theory", slug: "functionalism" },
      { kind: "theory", slug: "symbolic-interaction" },
    ],
    furtherReading: [
      { title: "乡土中国", author: "费孝通", note: "差序格局、礼治、名实分离各篇要连读" },
      { title: "江村经济", author: "费孝通", note: "对照他1957年和1980年代以后的重访" },
    ],
  },
  {
    kind: "thinker",
    slug: "mills",
    name: "赖特·米尔斯",
    originalName: "C. Wright Mills",
    years: "1916–1962",
    region: "美国",
    oneLiner: "用社会学的想象力连接个人困扰与公共议题，并分析权力精英。",
    summary:
      "米尔斯反对脱离历史的抽象经验主义，也反对脱离经验的宏大理论。他要求社会学说明谁做决定、决定如何影响普通人的生活机会。",
    aliases: ["米尔斯", "赖特·米尔斯", "C. Wright Mills", "Mills"],
    tags: ["美国"],
    biography:
      "米尔斯在得克萨斯和威斯康星受训，后在哥伦比亚大学任教。他写作迅速、论战性强。《白领》分析新中产阶级，《权力精英》指出公司、军界和联邦政治高层的交汇，《社会学的想象力》则把批评直接对准学科本身。他1962年去世，年仅45岁。文风锋利，证据有时被批评为不够严格，但问题的提法留下来了。",
    ideas: [
      {
        title: "社会学的想象力",
        detail: "个人困扰和公共议题之间的转换能力：把一个人的失业看成劳动市场和制度的问题，而不是只看成性格缺陷。没有这种能力，人会在结构造成的困境里责备自己。",
      },
      {
        title: "权力精英",
        detail: "重大决定集中在经济、军事和政治三个相互流动的高层，而不是19世纪想象的分散公众。这不是说存在一个密谋小组，而是制度位置的交汇。",
      },
      {
        title: "对学科的两种批评",
        detail: "宏大理论以帕森斯为靶子，概念无法被经验碰倒；抽象经验主义则把方法程序放在问题前面。两者都失去历史。",
      },
      {
        title: "历史中的社会结构",
        detail: "他认为社会学的单元应当是历史上具体的社会结构，而不是脱离时间的系统或脱离结构的个人。传记、历史和社会必须能够互相翻译。",
      },
    ],
    works: [
      { title: "白领", year: "1951", note: "White Collar" },
      { title: "权力精英", year: "1956", note: "The Power Elite" },
      { title: "社会学的想象力", year: "1959", note: "The Sociological Imagination" },
    ],
    influence:
      "公共社会学、精英研究和对学生“为什么要学统计和理论”的回答，都还在用他的句子。他是冲突传统在美国最清楚的作者之一，虽然他自己并不喜欢被贴进学派。",
    pitfalls: [
      "社会学的想象力不是鼓励随意联想。它要求在个人传记和历史结构之间做可以核对的连接。",
      "权力精英不是一切不平等的万能解释。性别、种族和日常再生产需要别的机制补上。",
    ],
    related: [
      { kind: "theory", slug: "conflict" },
      { kind: "thinker", slug: "marx" },
      { kind: "thinker", slug: "parsons" },
      { kind: "method", slug: "comparative-historical" },
      { kind: "method", slug: "survey" },
    ],
    furtherReading: [
      { title: "社会学的想象力", author: "赖特·米尔斯" },
      { title: "权力精英", author: "赖特·米尔斯" },
    ],
  },
  {
    kind: "thinker",
    slug: "beck",
    name: "乌尔里希·贝克",
    originalName: "Ulrich Beck",
    years: "1944–2015",
    region: "德国",
    oneLiner: "提出风险社会、反思性现代化和个体化。",
    summary:
      "贝克认为发达工业社会正在面对自己制造出来的全球风险。风险的定义权成为政治权力，个人则被迫在松动的旧制度里自己组装生活。",
    aliases: ["贝克", "乌尔里希·贝克", "Beck", "Ulrich Beck"],
    tags: ["当代", "欧陆"],
    biography:
      "贝克长期在慕尼黑和伦敦政治经济学院工作。《风险社会》德文版出版于1986年，英文世界在1990年代广泛阅读。他随后写反思性现代化、个体化和世界风险社会，也和吉登斯、拉什合作讨论这些概念。他的文风是诊断式的，命题大，经验边界常常需要读者自己收缩。2015年去世。",
    ideas: [
      {
        title: "风险社会",
        detail: "财富生产的逻辑旁边出现了风险生产的逻辑。核、化学、生态和金融风险难以被感官直接确认，也难以用旧的保险完全覆盖。制造利益和承受损害可以分开。",
      },
      {
        title: "有组织的不负责任",
        detail: "每个机构都遵守自己的规则，灾难之后却找不到能够负责的主体。这是分工的政治结果，不是一句道德谴责。",
      },
      {
        title: "个体化",
        detail: "阶级文化、性别角色和家庭脚本对生活的强制减弱，人必须做选择。选择的条件仍是制度性的。个体化不是自私的增加。",
      },
      {
        title: "反思性现代化",
        detail: "现代化开始把现代化的前提变成问题：科学质疑科学，制度必须面对自己的副作用。这和“后现代因此不再有结构”不是一句话。",
      },
    ],
    works: [
      { title: "风险社会", year: "1986", note: "Risikogesellschaft" },
      { title: "风险社会及其超越", year: "2000", note: "与他人合编的英文讨论文集之一" },
    ],
    influence:
      "环境社会学、灾害研究和福利国家讨论都使用他的词汇。吉登斯的现代性分析和鲍曼的液态现代性是最常见的对照。阶级研究者则坚持风险分配仍然是阶级问题。",
    pitfalls: [
      "不要把风险社会理解成阶级已经消失。贝克的一些表述过于强，经验研究常常修改而不是照搬。",
      "他说的风险主要是人为的、系统的危险，不是日常生活里任何不确定。",
    ],
    related: [
      { kind: "theory", slug: "risk-society" },
      { kind: "thinker", slug: "giddens" },
      { kind: "thinker", slug: "bauman" },
      { kind: "method", slug: "case-study" },
      { kind: "method", slug: "discourse-analysis" },
    ],
    furtherReading: [
      { title: "风险社会", author: "乌尔里希·贝克", note: "重点读风险分配和有组织的不负责任" },
    ],
  },
  {
    kind: "thinker",
    slug: "bauman",
    name: "齐格蒙特·鲍曼",
    originalName: "Zygmunt Bauman",
    years: "1925–2017",
    region: "波兰 / 英国",
    oneLiner: "从现代性内部解释大屠杀，并用液态现代性描述后来的不确定性。",
    summary:
      "鲍曼认为大屠杀不是前现代野蛮的回潮，而是现代科层、技术和道德距离能够达成的结果。后期他用液态现代性写承诺、劳动和共同体的不稳定。",
    aliases: ["鲍曼", "Bauman"],
    tags: ["当代", "欧陆"],
    biography:
      "鲍曼从波兰流亡后长期在利兹大学工作。《现代性与大屠杀》出版于1989年，改变了许多读者对韦伯式理性化的道德判断。1990年代以后他以一系列“液态”著作成名，讨论爱情、恐惧和消费。这些后期作品论断快、例子广，经验研究者常常要求更慢的证据。它们仍然提供了难以回避的问题。",
    ideas: [
      {
        title: "现代性与大屠杀",
        detail: "种族灭绝使用了分工、程序和科学管理。道德被拆成技术问题之后，个人可以觉得自己只是在完成一个环节。现代文明的正常工具足以制造极端邪恶。",
      },
      {
        title: "园艺者国家",
        detail: "他用园艺比喻一种现代国家目光：社会被看成需要设计的花园，杂草必须清除。这个比喻尖锐，也因为太总括而需要历史限定。",
      },
      {
        title: "液态现代性",
        detail: "固体现代性还有较稳定的制度和长期计划。液态阶段里，工作、关系和自我规划都变成短期的。人要为结构造成的不确定承担个人责任。",
      },
      {
        title: "废弃的生命",
        detail: "消费秩序不断生产多余的人：难民、失业者和跟不上更新的人。他们不是暂时的例外，而是秩序的产物。",
      },
    ],
    works: [
      { title: "现代性与大屠杀", year: "1989", note: "Modernity and the Holocaust" },
      { title: "液态现代性", year: "2000", note: "Liquid Modernity" },
      { title: "废弃的生命", year: "2004", note: "Wasted Lives" },
    ],
    influence:
      "道德社会学、组织研究和现代性课程都会读《现代性与大屠杀》。液态现代性则更像一套诊断，适合用来提出问题，不适合直接当成已经证实的分期。",
    pitfalls: [
      "不要把大屠杀的历史复杂原因收成“现代性”一个词。鲍曼自己强调的是条件，不是唯一原因。",
      "液态现代性容易变成对一切变化的形容词。使用时要指出哪一种制度变得短期了。",
    ],
    related: [
      { kind: "thinker", slug: "weber" },
      { kind: "thinker", slug: "beck" },
      { kind: "theory", slug: "risk-society" },
      { kind: "theory", slug: "critical-theory" },
      { kind: "method", slug: "comparative-historical" },
    ],
    furtherReading: [
      { title: "现代性与大屠杀", author: "齐格蒙特·鲍曼" },
    ],
  },
  {
    kind: "thinker",
    slug: "collins",
    name: "帕特里夏·希尔·柯林斯",
    originalName: "Patricia Hill Collins",
    years: "1948–",
    region: "美国",
    oneLiner: "从黑人妇女的位置发展控制矩阵和局外人内部的知识论。",
    summary:
      "柯林斯说明，种族、性别和阶级的压迫同时运作，并且影响谁的经验可以被当成知识。她是交叉性在社会学中最重要的阐述者之一。",
    aliases: ["柯林斯", "希尔·柯林斯", "Patricia Hill Collins", "Collins"],
    tags: ["当代", "美国"],
    biography:
      "柯林斯在社会学和黑人研究中长期写作与教学，曾任美国社会学学会主席。《黑人女性主义思想》1990年出版，后来修订。她讨论从家庭、劳动到流行文化中的控制图像，也讨论黑人妇女知识分子如何在学院边缘生产知识。她的工作和克伦肖的法律理论相互支持，但不是同一文本。",
    ideas: [
      {
        title: "局外人内部",
        detail: "黑人妇女常常处在一个组织的内部，却不被当成可以定义这个组织的人。这个位置既是压迫，也提供看见支配如何日常运作的角度。它不是自动的真理保证。",
      },
      {
        title: "控制矩阵",
        detail: "权力在个人传记、群体文化和制度结构上同时组织。媒体中的刻板形象、劳动市场和亲密关系中的暴力可以互相加强。",
      },
      {
        title: "自我定义",
        detail: "反对控制图像的斗争包括为自己的经验命名。知识因此不只是学院程序，也是生存和政治。她同时要求这些知识接受集体检验。",
      },
      {
        title: "交叉而非加法",
        detail: "把种族歧视和性别歧视的效果相加，仍然看不到只在交叉处出现的机制。分析单位是互相构成的关系，不是一组可以拆开的变量身份。",
      },
    ],
    works: [
      { title: "黑人女性主义思想", year: "1990", note: "Black Feminist Thought" },
      { title: "黑人性政治", year: "2004", note: "Black Sexual Politics" },
    ],
    influence:
      "女性主义社会学、种族研究和交叉性方法把她列为必读。她也提醒读者，交叉性若变成身份展览，就失去了对权力矩阵的分析。",
    pitfalls: [
      "局外人内部不是说边缘位置的人不会看错。位置提供起点，不提供豁免。",
      "不要把她和兰道尔·柯林斯的互动仪式链当成同一位社会学家。",
    ],
    related: [
      { kind: "theory", slug: "intersectionality" },
      { kind: "theory", slug: "feminism" },
      { kind: "thinker", slug: "dubois" },
      { kind: "thinker", slug: "butler" },
      { kind: "method", slug: "interview" },
    ],
    furtherReading: [
      { title: "黑人女性主义思想", author: "帕特里夏·希尔·柯林斯" },
    ],
  },
  {
    kind: "thinker",
    slug: "garfinkel",
    name: "哈罗德·加芬克尔",
    originalName: "Harold Garfinkel",
    years: "1917–2011",
    region: "美国",
    oneLiner: "常人方法论的创立者。他研究成员如何把日常秩序做成可识别的事实。",
    summary:
      "加芬克尔反对把社会秩序看成规范已经被内化后的自动结果。秩序是人们此刻用各种方法完成的，方法普通到通常看不见。",
    aliases: ["加芬克尔", "加芬克尔", "Garfinkel"],
    tags: ["美国"],
    biography:
      "加芬克尔在哈佛接触帕森斯的问题，又受现象学影响，后在加州大学工作。1967年《常人方法论研究》收录破坏实验、陪审团推理和诊所记录等研究。他的写作以难读著称，课堂摘要常常比原书更光滑，也更容易失真。谈话分析后来从他和哈维·萨克斯的合作中独立出来。",
    ideas: [
      {
        title: "常人方法",
        detail: "社会成员不断使用局部方法，让一个情境成为“面试”“病例”“正常家庭”这种可识别的东西。研究者要描述这些方法，而不是用更抽象的动机替换它们。",
      },
      {
        title: "破坏实验",
        detail: "在家里像房客一样说话，或在棋局中故意误解，可以逼出平时不被说出的期待。实验揭示背景，也很容易冒犯和伤害他人。",
      },
      {
        title: "可说明性与索引性",
        detail: "行动被做成能够向别人说明的样子。说明依赖情境，不能完全变成不含“这个、刚才、正常”的普遍定义。记录和档案因此是实践的一部分，不是透明的报告。",
      },
      {
        title: "对帕森斯问题的改写",
        detail: "他接受“秩序如何可能”这个问题，但拒绝把答案放在价值内化。秩序是当下的成就，随时可能失败，也随时被修补。",
      },
    ],
    works: [
      { title: "常人方法论研究", year: "1967", note: "Studies in Ethnomethodology" },
      { title: "Ethnomethodology's Program", year: "2002", note: "后期对纲领的重述，比1967年更难，不宜当第一本" },
    ],
    influence:
      "谈话分析、工作场所研究和科学的实验室研究都从这里得到“先看实践如何被做成”的纪律。戈夫曼是邻居而不是同路人。许多微观社会学课程把两者讲成一章，会损失争论。",
    pitfalls: [
      "常人方法论不是民族志方法的说明书，也不是“尊重常识”。它把常识的完成过程当成研究对象。",
      "破坏实验不是派对游戏。伦理上它经常不成立。",
    ],
    related: [
      { kind: "theory", slug: "ethnomethodology" },
      { kind: "theory", slug: "symbolic-interaction" },
      { kind: "thinker", slug: "goffman" },
      { kind: "thinker", slug: "parsons" },
      { kind: "method", slug: "experiment" },
      { kind: "method", slug: "discourse-analysis" },
    ],
    furtherReading: [
      { title: "常人方法论研究", author: "哈罗德·加芬克尔", note: "从破坏实验和陪审团两章进入，再决定是否进入更难的章节" },
    ],
  },
  {
    kind: "thinker",
    slug: "wallerstein",
    name: "伊曼纽尔·沃勒斯坦",
    originalName: "Immanuel Wallerstein",
    years: "1930–2019",
    region: "美国",
    oneLiner: "用世界体系而不是民族国家作为分析现代资本主义的单位。",
    summary:
      "沃勒斯坦把16世纪以来的资本主义描述成一个包含核心、半边缘和边缘的世界经济。国家的发展不是各自爬同一架现代化梯子。",
    aliases: ["沃勒斯坦", "华勒斯坦", "Wallerstein"],
    tags: ["当代", "美国"],
    biography:
      "沃勒斯坦早期研究非洲政治，随后转向长时段的历史社会学。1974年出版《现代世界体系》第一卷，后来持续扩写，并在宾厄姆顿领导费尔南·布罗代尔中心。他公开批评主流社会科学的学科分割，主张历史社会科学。2019年去世。他的命题宏大，案例解释不断被史学讨论修正。",
    ideas: [
      {
        title: "世界经济",
        detail: "现代世界体系是资本主义的世界经济：有广泛的分工和市场，却没有一个统一的世界国家。政治上的多国竞争，是这个经济体的条件而不是障碍。",
      },
      {
        title: "三种位置",
        detail: "核心掌握高利润和强国家能力，边缘提供低加工和更强制的劳动，半边缘兼有两者并缓冲矛盾。位置可以历史地移动。",
      },
      {
        title: "反对现代化阶梯",
        detail: "把各国看成处于同一条传统—现代道路的不同阶段，会看不见它们在同一分工里的同时性。边缘不是迟到的核心。",
      },
      {
        title: "长时段与知识重组",
        detail: "他借用布罗代尔，要求在长期波动中看霸权更替。后期也越来越多地讨论社会科学的学科边界本身是19世纪的产物。",
      },
    ],
    works: [
      { title: "现代世界体系", year: "1974", note: "第一卷，此后多卷" },
      { title: "所知世界的终结", year: "1999", note: "The End of the World as We Know It" },
    ],
    influence:
      "世界体系理论改变了发展研究和历史社会学的问题单位，也影响了全球史。依附理论是它的近邻和来源之一。批评集中在经济还原、对东亚变迁的解释，以及文化与国家的位置。",
    pitfalls: [
      "核心不是地理上的欧洲同义词。它是分工中的位置，而且会转移。",
      "不要把世界体系理论简化成“富国剥削穷国”这句正确但过粗的话。半边缘和霸权周期是理论的一部分。",
    ],
    related: [
      { kind: "theory", slug: "world-systems" },
      { kind: "theory", slug: "conflict" },
      { kind: "thinker", slug: "marx" },
      { kind: "method", slug: "comparative-historical" },
    ],
    furtherReading: [
      { title: "现代世界体系", author: "伊曼纽尔·沃勒斯坦", note: "第一卷的导论和关于分工的章节" },
    ],
  },
];
