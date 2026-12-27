const BOOKS = [
  {
    title: '金钱心理学',
    author: '摩根·豪泽尔',
    group: '起步',
    question: '同学说自己炒股赚了两万，你还缺哪些信息？',
    guide: '读到运气与风险时，试写两段同样赚了两万元的经历。一个人投了十万元闲钱，另一个借了五十万元。比较两人可能承受的损失。',
    url: 'https://harriman.house/books/the-psychology-of-money/',
    access: '出版社介绍',
    unit: 8
  },
  {
    title: '股票投资入门、进阶与实战',
    author: '朱孜、王俊龙',
    group: '起步',
    question: '行业景气的新闻，会改变公司的哪笔收入或成本？',
    guide: '选一个熟悉的行业，把一条新闻改写成销量、售价或成本的变化。再找一条相反的证据。书中涉及交易制度的内容请对照交易所现行规则。',
    url: 'https://www.tup.tsinghua.edu.cn/bookscenter/book_08850201.html',
    access: '出版社介绍',
    unit: 2
  },
  {
    title: '一本书读懂财报',
    author: '肖星',
    group: '公司',
    question: '货已经交了，客户下月才付款，今天的利润和现金会同步增加吗？',
    guide: '假设一批货符合收入确认条件，售价一百元，成本六十元，全部赊销。忽略税费，在三张报表上分别找收入、应收账款和客户付款的去向。',
    url: 'https://sem.tsinghua.edu.cn/info/1205/32025.htm',
    access: '作者书目',
    unit: 3
  },
  {
    title: '彼得·林奇的成功投资',
    author: '彼得·林奇、约翰·罗瑟查尔德',
    group: '公司',
    question: '喜欢一家店的产品，离判断它的股票值多少钱还有多远？',
    guide: '先读千禧版序言中网购图书的经历。挑一家你常光顾的店，查它属于哪家公司，这项业务占多少收入，再看利润能否跟上销量。',
    url: 'https://www.simonandschuster.com/books/One-Up-On-Wall-Street/Peter-Lynch/9780743200400',
    access: '出版社试读',
    unit: 3
  },
  {
    title: '聪明的投资者',
    author: '本杰明·格雷厄姆',
    group: '公司',
    question: '如果市场每天给你不同报价，你如何给自己的估值留出犯错空间？',
    guide: '先读修订版第八章和第二十章。给同一份生意写出乐观和悲观两种估值，记录哪项假设一变，原本看似便宜的价格就会变贵。',
    url: 'https://www.harpercollins.com/products/the-intelligent-investor-rev-ed-benjamin-graham',
    access: '出版社介绍',
    unit: 4
  },
  {
    title: 'Narrative and Numbers',
    author: '阿斯沃斯·达摩达兰',
    group: '公司',
    question: '一家还在亏损的平台，需要多少订单才能撑起它的估值？',
    guide: '读优步的案例。把平台扩张的故事拆成用户数、人均订单、每单金额和抽成比例。先算营收，再写出要让估值成立所需的利润率。',
    url: 'https://cup.columbia.edu/book/narrative-and-numbers/9780231542746/',
    access: '出版社介绍',
    unit: 4
  },
  {
    title: 'Principles of Finance',
    author: 'Julie Dahlquist、Rainford Knight',
    group: '起步',
    question: '一年后有望收到的一百元，今天值多少钱？',
    guide: '在教材中查找货币时间价值。将一年后的同一笔钱分别按 3% 和 8% 的年折现率折回今天，比较结果，再讨论两种假设各自意味着什么。',
    url: 'https://openstax.org/books/principles-finance/pages/preface',
    access: '免费教材',
    unit: 4
  },
  {
    title: '投资最重要的事',
    author: '霍华德·马克斯',
    group: '组合',
    question: '股价跌去三成，什么情况下损失可能无法挽回？',
    guide: '连读第五至第七章，分别写下企业经营恶化、自己急需现金和市场暂时悲观的例子。标出你能提前控制的因素，再想想哪些只能承受。',
    url: 'https://cup.columbia.edu/book/the-most-important-thing/9780231153683/',
    access: '出版社目录',
    unit: 5
  },
  {
    title: 'The Little Book of Common Sense Investing',
    author: '约翰·博格',
    group: '组合',
    question: '一家人持有全部股票，互相交易后全家能多赚多少钱？',
    guide: '读第一章的家族寓言。画三栏，分别记企业产生的钱、亲戚之间转手的钱和付给中介的钱。把全家账本合并，看哪些钱相互抵消。',
    url: 'https://johncbogle.com/wordpress/wp-content/uploads/2007/03/chapter%20one.pdf',
    access: '免费首章 PDF',
    unit: 6
  },
  {
    title: '漫步华尔街',
    author: '伯顿·马尔基尔',
    group: '组合',
    question: '选股赚了钱，怎样知道是否值得自己花这份精力？',
    guide: '给一组模拟持仓选一个投资范围相近的指数。用相同起止日期，计入股息、费用和资金进出，再比较收益、最大跌幅和投入的时间。',
    url: 'https://wwnorton.co.uk/books/9781324051138-a-random-walk-down-wall-street-b861db9e-37ad-4aa9-ae33-cbfab86f2f37',
    access: '出版社介绍',
    unit: 6
  },
  {
    title: 'The Big Secret for the Small Investor',
    author: '乔尔·格林布拉特',
    group: '组合',
    question: '按同一套规则挑便宜股票，交易费用会吃掉多少优势？',
    guide: '把作者的主张写成一个可检验的问题。给两种模拟组合相同的本金，分别记录持仓集中度、换手和费用，观察哪些条件会让结果反转。',
    url: 'https://www.penguinrandomhouse.com/books/71152/the-big-secret-for-the-small-investor-by-joel-greenblatt/',
    access: '出版社介绍',
    unit: 6
  },
  {
    title: 'Thinking in Bets',
    author: '安妮·杜克',
    group: '心理',
    question: '一次猜中涨跌能证明当初的判断合理吗？',
    guide: '挑一条过去的公司公告，遮住后来的股价。只凭当时能查到的事实写下一次判断和可能出错的地方，再揭开结果，分别评价推理与运气。',
    url: 'https://www.penguinrandomhouse.com/books/552885/thinking-in-bets-by-annie-duke/',
    access: '出版社介绍',
    unit: 8
  },
  {
    title: '1929',
    author: '安德鲁·罗斯·索尔金',
    group: '历史',
    question: '站在股市崩盘前一天，哪些危险信号当时已经看得见？',
    guide: '边读边做两列笔记，左边记当时公开的信息，右边记事后才知道的事实。遮住右栏，再解释当时的人为什么可能继续相信繁荣。',
    url: 'https://www.penguinrandomhouse.com/books/665634/1929-by-andrew-ross-sorkin/9780593912089/',
    access: '出版社介绍',
    unit: 2
  },
  {
    title: 'The Go-Go Years',
    author: '约翰·布鲁克斯',
    group: '历史',
    question: '美国上世纪六十年代的成长股热潮中，股价和生意一起变好了吗？',
    guide: '选一段成长股热潮的描述，标出其中可查的经营事实和人们对未来的期待。假设公司只实现一半增长，想一想谁承受了高报价的代价。',
    url: 'https://www.penguinrandomhouse.com/books/18946/the-go-go-years-by-john-brooks-and-michael-lewis/',
    access: '有声书介绍',
    unit: 2
  },
  {
    title: '有知有行投资第一课',
    author: '孟岩、张潇雨',
    group: '起步',
    question: '如果一家公司赚钱，作为股东的你一定赚钱吗？',
    guide: '选读第八、九、十二讲，给同一家企业设两个买入价格，比较同额分红对应的回报率。平台也提供基金销售服务，产品信息要另行查证。',
    url: 'https://youzhiyouxing.cn/curriculum/lessons',
    access: '商业平台课程',
    unit: 1
  },
  {
    title: '读懂上市公司定期报告',
    author: '上海证券交易所',
    group: '公司',
    question: '年报里除了利润表，还能在哪里找到公司遇到的困难？',
    guide: '打开上交所 2022 年发布的问答手册，先读非财务篇。拿一份年报练习，找出管理层提到的一项风险，再去财务报表查有没有对应迹象。',
    url: 'https://edu.sse.com.cn/best/article/gsxlsc/c/5699162.shtml',
    access: '免费投教手册',
    unit: 3
  },
  {
    title: 'The Arithmetic of Active Management',
    author: '威廉·夏普',
    group: '组合',
    question: '在同一个市场中，主动投资者合起来能比市场多赚多少？',
    guide: '假设一部分资金完全按市值持有整个市场，剩余资金主动投资。先按金额算两组扣费前的平均收益，再让主动组多付费用，看看差额来自哪里。',
    url: 'https://web.stanford.edu/~wfsharpe/art/active/active.htm',
    access: '免费原文',
    unit: 6
  },
  {
    title: '上海证券交易所交易规则（2026 年修订）',
    author: '上海证券交易所',
    group: '起步',
    question: '一笔限价委托提交成功，为什么还可能无法成交？',
    guide: '在附件一搜索限价申报、成交和盘后固定价格交易，对比三处条件。再看附件三的暂缓实施条文，查规则时同时确认板块和生效日期。',
    url: 'https://www.sse.com.cn/lawandrules/sselawsrules2025/stocks/exchange/c/c_20260424_10816482.shtml',
    access: '免费规则原文',
    unit: 7
  },
  {
    title: '关于防范非法证券期货活动风险提示',
    author: '浙江证监局',
    group: '心理',
    question: '有人展示量化收益截图，接着让你下载软件，先查什么？',
    guide: '读完“三查三不”，给一条虚构荐股消息圈出资质、下载渠道和收款账户三个疑点。避开对方提供的链接，到监管机构官网独立核验。',
    url: 'https://www.csrc.gov.cn/zhejiang/c105670/c7619420/content.shtml',
    access: '免费风险提示',
    unit: 8
  }
];

const VOICES = [
  {
    name: '沃伦·巴菲特',
    quote: '把注意力放在你考虑购买的资产将来能产出什么。',
    credit: '伯克希尔 2013 年股东信，PDF 第 16 至 17 页，译文',
    story: '1986 年，巴菲特花了 28 万美元买下一座 400 英亩的农场。他向爱好农耕的儿子打听玉米和大豆的产量，以及种植要花多少钱。他可以熬过歉收的年份。换成商船也是一样，先算每趟航程能留下多少，再问其中有多少会分给股东。',
    url: 'https://www.berkshirehathaway.com/letters/2013ltr.pdf#page=16',
    unit: 1
  },
  {
    name: '本杰明·格雷厄姆',
    quote: '价格是你付出的，价值是你得到的。',
    credit: '巴菲特在伯克希尔 2008 年股东信中转述，PDF 第 4 页，译文',
    story: '巴菲特在信里提起导师的这句话，也在第 15 页承认自己犯了错。他在油气价格接近高点时买了大量康菲石油股票，没料到随后能源价格大跌。给周期性公司估值时，试着把景气高峰的利润换成平常年份的水平，再看原报价。',
    url: 'https://www.berkshirehathaway.com/letters/2008ltr.pdf#page=4',
    unit: 2
  },
  {
    name: '彼得·林奇',
    quote: '如果只能追踪一项数据，就看盈利，前提是这家公司有盈利。',
    credit: '《彼得·林奇的成功投资》2000 年千禧版序言，出版社节选，译文',
    story: '1997 年感恩节，林奇在朋友帮助下从亚马逊买了四本小说送给妻子。常从购物中发现投资线索的他，却忽略了这家没有实体商场门店的公司。他在序言里回顾这次错过，也提醒读者，遇到亏损企业时，常用的市盈率就难以派上用场。',
    url: 'https://www.simonandschuster.com/books/One-Up-On-Wall-Street/Peter-Lynch/9780743200400',
    unit: 3
  },
  {
    name: '阿斯沃斯·达摩达兰',
    quote: '每个故事都能对应到数字。',
    credit: '《现金流折现估值的十个误区》2016 年讲义，第 17 页标题意译，案例见第 24 页',
    story: '达摩达兰把投资人比尔·格利对优步的看法带进课堂。他假设市场规模相同，优步都占四成份额，一种情形下平台收取车费的 20%，另一种只收 10%。两种估值相差近一倍。你会用什么证据判断平台能保住抽成？',
    url: 'https://pages.stern.nyu.edu/~adamodar/pdfiles/country/DCFmythsCFA2016.pdf#page=17',
    unit: 4
  },
  {
    name: '霍华德·马克斯',
    quote: '永久性损失与价格波动有很大差别。',
    credit: '《再谈风险》2014 年备忘录，PDF 第 1 页，译文',
    story: '马克斯在书中用三章讨论风险，后来又专门写了一封备忘录。他指出两条可能的损失路径，一是市场暂时下跌时自己急用钱，被迫低价卖出，二是企业经营出了无法修复的问题。前一种需要提前安排用钱时间，后一种需要重查投资依据。',
    url: 'https://www.oaktreecapital.com/docs/default-source/memos/2014-09-03-risk-revisited.pdf#page=1',
    unit: 5
  },
  {
    name: '哈里·马科维茨',
    quote: '当然，我们谁也不知道证券收益真正的概率分布。',
    credit: '《投资组合理论的基础》1990 年诺奖演讲，PDF 第 2 页，译文',
    story: '马科维茨读威廉斯的《投资价值理论》时想到，若只看预期回报，把钱全投给预期最高的那家公司就行了。可人为什么还会分散持有？他把整个组合的风险一起纳入考虑。两家船公司若走同一条航线，遇到风暴时就可能同时受损。',
    url: 'https://www.nobelprize.org/uploads/2018/06/markowitz-lecture.pdf#page=2',
    unit: 6
  },
  {
    name: '约翰·博格',
    quote: '先站稳，别急着做点什么。',
    credit: '《The Little Book of Common Sense Investing》2007 年第一章，第 5 页，意译',
    story: '博格改写了巴菲特讲过的一则寓言。一个家族拥有美国所有股票，亲戚们想比别人赚得更多，开始互相买卖，次次都给中介付钱。企业照常经营，全家能留下的收益却少了。下单前，先算一次买入再卖出要付多少钱。',
    url: 'https://johncbogle.com/wordpress/wp-content/uploads/2007/03/chapter%20one.pdf#page=5',
    unit: 7
  },
  {
    name: '丹尼尔·卡尼曼',
    quote: '人们会按相对某个参照点的得失来选择。',
    credit: '《有限理性的地图》2002 年诺奖演讲，PDF 第 13 至 14 页，问题二与三，意译',
    story: '卡尼曼的两道题可以这样改写。手里有 1000 元，保持原样，还是各有一半机会赚 150 元或亏 100 元？手里有 1100 元，确定亏 100 元，还是各有一半机会赚 50 元或亏 200 元？两题的最终金额和概率完全相同。换了描述，你会不会改选？',
    url: 'https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf#page=13',
    unit: 8
  }
];
