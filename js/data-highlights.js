/* ==========================================================================
   模块 1 数据：标色高频考点速览（保命区）
   严格依据老师 20 份授课课件中提取的非黑色字体（红/蓝/绿/黄）整理
   每条采用「教材原话 + 一句话大白话 + 生活/工程类比」三段式呈现
   ========================================================================== */

window.COURSE_CHAPTERS = [
  { id: 'ch1', num: '第1章', title: '绪论', files: ['第1章 1.pdf (29p)', '第1章 2.pdf (60p)', '第1章 3a.pdf (26p)', '第1章 3b.pdf (43p)'], pages: 158, tag: '高分大题区' },
  { id: 'ch2', num: '第2章', title: '矿床类型', files: ['第2章 1a.pdf (42p)', '第2章 1b.pdf (48p)'], pages: 90, tag: '勘查类型重难点' },
  { id: 'ch3', num: '第3章', title: '矿产勘查技术方法', files: ['第3章 1.pdf (68p)', '第3章 2.pdf (54p)', '第3章 3.pdf (69p)'], pages: 191, tag: '选择简答密集区' },
  { id: 'ch4', num: '第4章', title: '矿产预测理论与方法', files: ['第4章 1.pdf (35p)', '第4章 2新.pdf (109p)', '第4章 3.pdf (28p)'], pages: 172, tag: '理论与论述核心' },
  { id: 'ch5', num: '第5章', title: '矿体地质研究', files: ['第5章 1.pdf (36p)', '第5章 2.pdf (40p)', '第5章 3.pdf (42p)'], pages: 118, tag: '计算题主战场' },
  { id: 'ch6', num: '第6章', title: '勘查工程系统', files: ['第6章 1.pdf (67p)', '第6章 2.pdf (63p)', '第6章 3.pdf (51p)'], pages: 181, tag: '工程部署与计算' },
  { id: 'ch7', num: '第7章', title: '矿产质量研究和取样', files: ['第7章 1.pdf (71p)', '第7章 2.pdf (86p)'], pages: 157, tag: '采样加工必考点' }
];

window.HIGHLIGHTS_DATA = [
  // ===================== 第 1 章 绪论 =====================
  {
    id: 'hl-1-1',
    chapter: 'ch1',
    title: '矿产勘查的性质、基本矛盾与“地质-技术-经济”五条件',
    source: '第1章 2.pdf · P4-8, P28-30',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '矿产勘查兼具<span class="hl-red">科学实践</span>和<span class="hl-red">社会生产实践</span>双重性质，研究对象主要是<span class="hl-red">工业矿体</span>。其基本矛盾是：<span class="hl-blue">矿床产出的局限性、矿体变化的复杂性与人们对其勘查范围和观察研究的有限性的矛盾</span>。勘查生产活动必须在<span class="hl-red">地质上可能，技术上可行，经济上合理，环境上允许，社会上必须</span>的条件下实现。',
    plain: '找矿既要讲科学规律，又要算经济账；最大的痛点是“地下矿藏又隐蔽又复杂，但我们打钻挖坑的预算和视野有限”，而且只有能赚钱、合法合规、环保达标的矿体才算工业矿体。',
    analogy: '就像给病人做微创检查：病情藏在体内复杂多变，但不能为了看清病情把全身都切开（预算与破坏有限），必须用最少的检查手段精准定位病灶。老师还形象概括了勘查三重境界：盲人摸象 → 管中窥豹 → 胸有成竹。'
  },
  {
    id: 'hl-1-2',
    chapter: 'ch1',
    title: '我国矿产资源概况与四大分布特点（数字高频挖空）',
    source: '第1章 1.pdf · P15-16 / 第1章 2.pdf · P12, 14, 20',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '截至2022年底，我国已发现矿产<span class="hl-red">173种</span>（能源13、金属59、非金属95、水气6），有探明储量的<span class="hl-red">155种</span>。四大分布特点：①<span class="hl-blue">总量大，但人均相对不足</span>（不足世界58%）；②<span class="hl-blue">大宗矿产多半储量不足</span>；③<span class="hl-blue">质量相差悬殊</span>（贫矿多富矿少、共伴生多单一少、难选多易选少、中小多大型少）；④<span class="hl-blue">分布不均衡</span>（煤集中新晋陕蒙>60%，铁集中辽冀晋川60%）。现有储量仅<span class="hl-red">~60%可开发利用</span>，仅<span class="hl-red">~35%可采出</span>。重要矿产对外依存度<span class="hl-red">&gt;50%</span>，战略性矿产<span class="hl-red">&gt;70%</span>。',
    plain: '中国矿产种类全、总量大，但摊到每个人头上少，且“贫、杂、难、散、小”，真正能挖出来赚钱的比例不高，大宗战略矿产高度依赖进口。',
    analogy: '好比家里仓库货架种类齐全（173种），但人口多一分就不够，而且好肉少骨头多（贫矿难选），还全堆在少数几个偏远角落里。'
  },
  {
    id: 'hl-1-3',
    chapter: 'ch1',
    title: '矿产勘查学四大研究方法（核心地位区分）',
    source: '第1章 2.pdf · P23, P31-45',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '四大研究方法：①<span class="hl-red">地质观察研究法</span>（贯穿始终，是取得规律性认识的<span class="hl-blue">基本方法、最好方法</span>，具有<span class="hl-red">决定性作用</span>，须防主观臆想与机械罗列两种偏向）；②<span class="hl-blue">勘查统计分析法</span>（不能完全代替地质观察，脱离地质基础必致错误）；③<span class="hl-blue">勘查模型类比法</span>（目前<span class="hl-blue">应用最广、最主要</span>，各阶段均可应用，模型须灵活可变）；④<span class="hl-blue">技术经济评价法</span>（勘查过程实质是反复不断评价筛选的过程，贯穿始终）。',
    plain: '找矿靠四招：亲眼看石头（最根本）、用数学算规律（做辅助）、照着成熟矿床抄作业但别死抄（最常用）、时刻算能不能赚钱（做决策）。',
    analogy: '像老中医看病：望闻问切（地质观察）是根本，化验单统计（统计分析）是辅助，对照经典医案（模型类比）最常用，算治疗成本与疗效（技术经济评价）决定做不做手术。'
  },
  {
    id: 'hl-1-4',
    chapter: 'ch1',
    title: '矿产勘查五大基本原则',
    source: '第1章 2.pdf · P47-51',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '五大原则：①<span class="hl-red">因地制宜原则</span>（<span class="hl-blue">最基本、最重要</span>，实事求是，由矿床复杂多变决定）；②<span class="hl-red">循序渐进原则</span>（<span class="hl-red">由粗到细、由表及里、由浅入深、由已知到未知</span>，不可任意超越阶段）；③<span class="hl-red">全面研究原则</span>（地质、技术、经济全面研究）；④<span class="hl-red">综合评价原则</span>（综合利用共伴生有益组分，使贫矿变工业矿床）；⑤<span class="hl-red">经济合理原则</span>（用最少人力物力财力和较短时间获取最大效益）。',
    plain: '五句话搞定：看菜下碟（因地制宜）、步步为营不跳级（循序渐进）、全方位体检（全面研究）、副产品一起收（综合评价）、省钱高效（经济合理）。',
    analogy: '装修房子：按户型实际定制（因地制宜），先水电后瓦木再油漆不跳步（循序渐进），兼顾美观实用预算（全面研究），边角料也做成储物格（综合评价），控制总预算（经济合理）。'
  },
  {
    id: 'hl-1-5',
    chapter: 'ch1',
    title: '勘查三阶段划分与各阶段核心任务（GB/T 17766-2020）',
    source: '第1章 2.pdf · P54-59（课后大作业）',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '划分两大原则：①反映从勘查到开发全过程的客观规律；②与矿山建设程序相适应。现行划分为<span class="hl-red">普查、详查、勘探</span>三阶段：<br>• <span class="hl-amber">普查</span>：<span class="hl-blue">稀疏</span>工程控制，<span class="hl-red">初步查明</span>地质特征与选冶性能，<span class="hl-red">初步了解</span>开采技术条件；开展<span class="hl-red">概略研究</span>，估算<span class="hl-red">推断资源量</span>。<br>• <span class="hl-amber">详查</span>：<span class="hl-blue">系统</span>工程控制，<span class="hl-red">基本查明</span>地质/选冶/开采条件；开展概略研究估算<span class="hl-red">推断+控制资源量</span>；也可做预可研/可研估算<span class="hl-red">可信储量</span>。<br>• <span class="hl-amber">勘探</span>：<span class="hl-red">加密</span>工程控制与<span class="hl-red">深入</span>试验，<span class="hl-red">详细查明</span>各项条件；估算<span class="hl-red">推断+控制+探明资源量</span>，做预可研/可研估算<span class="hl-red">可信+证实储量</span>。',
    plain: '三阶段逐级加密、逐级花钱：普查是“稀疏探路找矿苗”（出推断资源量），详查是“系统排查摸家底”（出控制资源量/可信储量），勘探是“加密摸透准备建矿”（出探明资源量/证实储量）。',
    analogy: '如同相亲到结婚：普查=初筛看合不合眼缘（稀疏了解），详查=正式恋爱摸清性格家境（系统了解），勘探=婚前深度体检规划买房预算（加密查明、签字建矿）。'
  },
  {
    id: 'hl-1-6',
    chapter: 'ch1',
    title: '旧标准（GB/T 17766-1999）三维分类与三位数编码含义',
    source: '第1章 3a.pdf · P11-26 / 第1章 3b.pdf · P1-16',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1999旧标准依据<span class="hl-red">地质可靠程度</span>（探明/控制/推断/预测，对应勘探/详查/普查/预查）、<span class="hl-red">可行性评价</span>（概略/预可研/可研）和<span class="hl-red">经济意义</span>（经济/边际经济/次边际经济/内蕴经济/经济意义未定）构成三维框架，共3大类16种类型（储量3种、基础储量6种、资源量7种）。<br>三位数编码如(111)：<span class="hl-red">第1位=经济意义</span>（1经济、2M边际、2S次边际、3内蕴），<span class="hl-red">第2位=可行性评价</span>（1可研、2预可研、3概略），<span class="hl-red">第3位=地质可靠程度</span>（1探明、2控制、3推断、4预测）；后缀 <span class="hl-blue">b</span> 表示<span class="hl-red">未扣除</span>设计采矿损失的基础储量。',
    plain: '旧编码就是“三位身份证号”：第一位看赚不赚钱，第二位看算账算到哪一步，第三位看地质摸得清不清；数字越小越靠谱，带 b 就是“毛重还没扣损耗”。',
    analogy: '就像买房评估代码：111=地段赚钱(1)+精算过首付月供(1)+实地量过套内面积(1)，且已扣除公摊（实际套内）；111b 则是还没扣公摊的建筑面积。'
  },
  {
    id: 'hl-1-7',
    chapter: 'ch1',
    title: '现行标准（GB/T 17766-2020）资源量/储量分类及新旧转换',
    source: '第1章 3b.pdf · P17-26（课后大作业）',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '现行标准精简为两大类五小类：<br>1. <span class="hl-red">资源量</span>（经概略研究、预期可经济采出）：<span class="hl-blue">推断资源量</span>（稀疏工程+外推部分）、<span class="hl-blue">控制资源量</span>（系统工程）、<span class="hl-blue">探明资源量</span>（加密工程）。<br>2. <span class="hl-red">储量</span>（探明/控制资源量中经预可研/可研、考虑损失贫化与<span class="hl-green">转换因素</span>后可经济采出的部分）：<span class="hl-blue">可信储量</span>（基于控制资源量“天生”，或转换因素不确定时由探明资源量“降级”）和<span class="hl-blue">证实储量</span>（基于探明资源量）。<br>3. <span class="hl-red">新旧转换</span>：旧储量 111→证实，121→证实（或降级可信），122→可信；旧基础储量 111b/121b/2M11/2M21→探明资源量，122b/2M22→控制资源量；旧资源量 2S11/2S21/331→探明，2S22/332→控制，333→推断。',
    plain: '老师课件神比喻：资源量=地质学家说地下可能有100万吨铜；储量=采选工程师+会计师算完成本和铜价后，确认其中有70万吨挖出来能赚钱！注意：推断资源量不能直接转储量，且矿价大跌时储量可逆转为资源量。',
    analogy: '资源量是你鱼塘里估算的1000斤鱼；储量是扣掉抓鱼的人工、网费、漏网损耗后，真正能卖钱赚利润的那700斤鱼。'
  },
  {
    id: 'hl-1-8',
    chapter: 'ch1',
    title: '矿业权与矿产资源所有权的关系与四大区别',
    source: '第1章 3b.pdf · P28-38',
    colorTag: 'blue',
    colorLabel: '老师标蓝重点',
    importance: 3,
    original: '<span class="hl-red">矿业权</span>分为<span class="hl-blue">探矿权</span>和<span class="hl-blue">采矿权</span>，是从矿产资源所有权派生出来的<span class="hl-blue">他物权</span>，只有<span class="hl-red">使用和收益权</span>（无处分权），具有排他性和主体唯一性。<span class="hl-red">矿产资源所有权</span>属国家唯一所有（国务院行使），含占有、使用、收益、处分四权能，属<span class="hl-blue">自物权</span>。<br><span class="hl-red">四大区别</span>：①权利主体不同（自然人/法人 vs 国家）；②可流转性不同（<span class="hl-blue">限制流通物</span> vs <span class="hl-blue">禁止流通物</span>）；③取得方式不同（申请审批登记有偿取得 vs 宪法规定）；④灭失原因不同（法律/行政行为及期限届满 vs 仅因自然灭失和人工利用事实）。',
    plain: '地下所有的矿永远归国家（房东），矿业公司拿到的探矿权/采矿权只是带期限的“租赁经营权”（租客），可以按规定转租（限制流通），但绝不能把国家矿山本身卖掉（无处分权）。',
    analogy: '就像国家是商铺房东（拥有自物权，能处分），矿企是持证租客（他物权），在合同范围和租期内可以装修营业赚钱，租期到了权利就收回。'
  },

  // ===================== 第 2 章 矿床类型 =====================
  {
    id: 'hl-2-1',
    chapter: 'ch2',
    title: '矿床成因类型分类史与教材四分法（理论）',
    source: '第2章 1a.pdf · P4-11',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 2,
    original: '历史演进：①<span class="hl-red">W.林格仑</span>（1906/1911）最早最系统，按物化作用分机械/化学两大类，建立在“<span class="hl-blue">岩浆一源论</span>”上；②<span class="hl-red">尼格里</span>（1929）火山-深度分类；③<span class="hl-red">斯奈德洪</span>（1941）按共生组合分岩浆/沉积/变质三大类；④<span class="hl-red">谢家荣</span>（1961）首次提出<span class="hl-red">成矿物质多来源</span>（地面、地下水、硅铝层康拉德面、硅镁层莫霍面）。<br>教材采用（袁见齐等，1984）一级划分四大类：<span class="hl-red">内生矿床、外生矿床、变质矿床、叠生矿床</span>（层控矿床）；二级按主要成矿作用系列，四级按矿石建造。',
    plain: '早期国外学者以为矿都是岩浆变出来的（岩浆一源论），后来中国院士谢家荣打破局限，提出矿质有地壳、地幔、地下水、地表多种来源；现在考试记牢四大成因大类：内生、外生、变质、叠生。',
    analogy: '把矿床按“出生方式”分户口：内生是地球内部热锅炖出来的，外生是地表风吹日晒搬运堆出来的，变质是高温高压回炉重造的，叠生是先沉积后又被热液叠加上料的“二次加工”。'
  },
  {
    id: 'hl-2-2',
    chapter: 'ch2',
    title: '矿床工业类型的概念与主要矿种代表实例（应用）',
    source: '第2章 1a.pdf · P14-42',
    colorTag: 'blue',
    colorLabel: '老师标蓝重点',
    importance: 2,
    original: '<span class="hl-red">矿床工业类型</span>是在成因类型基础上，从<span class="hl-blue">工业利用</span>角度划分的、作为某种矿产主要来源和主要找矿对象的类型，一般按<span class="hl-red">矿种</span>研究。<br>高频标蓝工业类型及典型实例：①<span class="hl-blue">铁矿</span>：受变质铁硅建造（鞍山）、接触交代矽卡岩型（大冶）、陆相火山-侵入玢岩型（梅山）、岩浆晚期分异（攀枝花）；②<span class="hl-blue">铜矿</span>：斑岩型（德兴、玉龙）、矽卡岩型（铜官山、铜录山）；③<span class="hl-blue">金矿</span>：破碎带蚀变岩型（焦家式）、含金石英脉型（五龙、金厂峪）、矽卡岩型、微细浸染型（卡林型）；④<span class="hl-blue">铅锌矿</span>：碳酸盐岩型MVT（凡口）、SEDEX型（厂坝）、矽卡岩型（水口山）、海相火山岩VMS型（小铁山、锡铁山）；⑤<span class="hl-blue">钼矿</span>：斑岩型（金堆城）、矽卡岩型（杨家杖子、柿竹园）。',
    plain: '成因类型偏重“矿怎么长成的”（理论），工业类型偏重“哪种矿最值钱、最值得国家砸钱找”（应用）。重点背下每种金属最核心的1~2个王牌工业类型与矿区名！',
    analogy: '就像植物学按科属分类（成因类型），而农业直接按“主粮作物：水稻、小麦、玉米”（工业类型）来抓重点生产。'
  },
  {
    id: 'hl-2-3',
    chapter: 'ch2',
    title: '矿床勘查类型的概念、目的与五大划分依据（本章重难点）',
    source: '第2章 1b.pdf · P2, P8, P47',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '<span class="hl-red">目的</span>：为合理选择<span class="hl-blue">勘查技术方法</span>、<span class="hl-blue">确定勘查工程间距</span>和技术参数提供依据。<br><span class="hl-red">五大划分依据</span>：①<span class="hl-blue">矿体规模的大小</span>（大/中/小）；②<span class="hl-blue">主矿体形态的变化程度</span>（简单/中等/复杂）；③<span class="hl-blue">主矿体厚度的稳定性</span>（稳定/较稳定/不稳定）；④<span class="hl-blue">矿体受构造和脉岩影响程度</span>（小/中/大）；⑤<span class="hl-blue">矿体中主要有用组分的分布均匀程度</span>（均匀/较均匀/不均匀）。',
    plain: '老师课件原话太通俗了：“矿床勘查类型，就是按‘勘查难度’给矿床‘分班’！”从大不大、形怪不怪、厚稳不稳、断层乱不乱、品位匀不匀这 5 个维度打分，分成Ⅰ简单班、Ⅱ中等班、Ⅲ复杂班。',
    analogy: '就像给学生按基础分快慢班，难度越高（Ⅲ类复杂型），就需要派越密集的辅导老师（越密的钻孔/坑道间距）才能把矿体摸透。'
  },
  {
    id: 'hl-2-4',
    chapter: 'ch2',
    title: '矿床勘查类型的五条确定原则',
    source: '第2章 1b.pdf · P9-11, P45',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '五条原则：①<span class="hl-blue">追求最佳勘查效益原则</span>；②<span class="hl-blue">从实际出发原则</span>（各因素变化不均衡时，以<span class="hl-red">增大矿床勘查难度的主导因素</span>为主要依据，如攀枝花铁矿规模大型但受断层破坏定为Ⅱ类）；③<span class="hl-blue">以主矿体为主原则</span>（主矿体指占资源/储量<span class="hl-red">60%以上</span>的一个或几个主要矿体）；④<span class="hl-blue">类型三分，允许过渡原则</span>（Ⅰ、Ⅱ、Ⅲ类之间允许过渡型及更复杂型）；⑤<span class="hl-blue">在实践中验证并及时修正原则</span>。',
    plain: '给矿床分班的5条铁律：算效益、抓短板（哪个因素最坑爹就听它的）、抓大头（占60%以上的主矿体）、允许中间过渡班、边打钻边动态调班。',
    analogy: '就像木桶效应：攀枝花铁矿体个头很大（像Ⅰ类），但断层把矿切碎了（短板），分班时不能光看个头，必须按“短板”降级划为Ⅱ类。'
  },
  {
    id: 'hl-2-5',
    chapter: 'ch2',
    title: '铜铅锌银镍钼“类型系数”权重分配与Ⅰ/Ⅱ/Ⅲ类判别标准',
    source: '第2章 1b.pdf · P21-29（DZ/T 0214-2020）',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '为量化五因素影响，提出<span class="hl-red">类型系数</span>，总满分 3.0：<span class="hl-red">矿体规模</span>占<span class="hl-blue">30%</span>（大0.9 / 中0.4~0.8 / 小0.1~0.3）；<span class="hl-blue">形态复杂程度</span>占<span class="hl-blue">20%</span>（简0.6 / 中0.3~0.5 / 复0.1~0.2）；<span class="hl-blue">厚度稳定程度</span>占<span class="hl-blue">20%</span>（稳0.6 / 较稳0.3~0.5 / 不稳0.1~0.2）；<span class="hl-blue">有用组分均匀程度</span>占<span class="hl-blue">20%</span>（匀0.6 / 较匀0.3~0.5 / 不匀0.1~0.2）；<span class="hl-blue">构造影响程度</span>占<span class="hl-blue">10%</span>（小0.3 / 中0.2 / 大0.1）。<br>五因素类型系数之和：<span class="hl-red">Ⅰ类 2.5~3.0</span>，<span class="hl-red">Ⅱ类 1.7~2.4</span>，<span class="hl-red">Ⅲ类 0~1.6</span>（过渡型：2.3~2.6 为Ⅰ-Ⅱ，1.5~1.8 为Ⅱ-Ⅲ）。',
    plain: '记住“3-2-2-2-1”的加权打分制（满分3.0分）：个头最重占30%（0.9分），形态/厚度/品位各占20%（0.6分），构造最轻占10%（0.3分）。分数越高矿床越简单（Ⅰ类），分数越低越复杂难勘（Ⅲ类）！',
    analogy: '就像综合素质评定满分3.0：总分2.5以上是“省心学霸矿”（Ⅰ类），1.7~2.4是“中等生”（Ⅱ类），1.6以下就是“疑难杂症矿”（Ⅲ类）。'
  },
  {
    id: 'hl-2-6',
    chapter: 'ch2',
    title: '岩金与铁锰矿床的厚度/品位变化系数临界值对比',
    source: '第2章 1b.pdf · P12-16, P32-38',
    colorTag: 'blue',
    colorLabel: '老师标蓝重点',
    importance: 2,
    original: '• <span class="hl-blue">岩金矿床</span>：规模大>500m、中200~500m、小<200m；厚度变化系数稳定<span class="hl-blue">&lt;80%</span>、较稳<span class="hl-blue">80~130%</span>、不稳<span class="hl-blue">&gt;130%</span>；品位变化系数均匀<span class="hl-blue">&lt;100%</span>、较匀<span class="hl-blue">100~160%</span>、不匀<span class="hl-blue">&gt;160%</span>。<br>• <span class="hl-blue">铁锰矿床</span>：规模大走向>1000m、延深>500m；厚度变化系数简单<span class="hl-blue">Vm&lt;50%</span>、中等<span class="hl-blue">50~100%</span>、复杂<span class="hl-blue">&gt;100%</span>；品位变化系数均匀<span class="hl-blue">Vc&lt;50%</span>（平滑型，<5%）、较匀<span class="hl-blue">50~100%</span>、不匀<span class="hl-blue">&gt;100%</span>（尖峰/多峰，>11%）。',
    plain: '铁矿天生规整，所以评判标准严格（50%、100%为界）；金矿天生神出鬼没、变化剧烈，所以容忍度高得多（厚度80/130%，品位100/160%为界）。',
    analogy: '铁矿像大块头货车（允许偏差小），金矿像撒在蛋糕里的金箔碎（本来就不匀，标准放宽一倍）。'
  },

  // ===================== 第 3 章 矿产勘查技术方法 =====================
  {
    id: 'hl-3-1',
    chapter: 'ch3',
    title: '六大勘查技术方法与地质测量法四大特点及三类比例尺',
    source: '第3章 1.pdf · P9-22',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '按原理分为六大类：<span class="hl-blue">地质测量法、重砂测量法、地球化学测量法、地球物理测量法、遥感地质测量法、探矿工程法</span>。<br><span class="hl-red">地质测量法</span>四大特点：①<span class="hl-red">基础性</span>（最基础，无论何种矿产都要填图）；②<span class="hl-red">综合性</span>；③<span class="hl-red">直观性与可靠性</span>；④<span class="hl-red">应用性</span>（可直接找矿）。<br>比例尺分类：<span class="hl-red">小比例尺</span>（<span class="hl-blue">1:100万~1:50万</span>，空白区）；<span class="hl-red">中比例尺</span>（<span class="hl-blue">1:20万~1:5万</span>，其中1:5万要找到地表所有出露矿点，注：1:10万不在国家骨干序列）；<span class="hl-red">大比例尺</span>（<span class="hl-blue">1:1万或更大</span>，矿区内解剖及寻找隐伏矿体）。',
    plain: '六大手段各显神通，但“地质填图”是永远的地基：从看全省大地图（小比例尺），到扫成矿远景区（中比例尺），再到进矿区精细画图找深部盲矿（大比例尺）。',
    analogy: '找矿就像搜救：先看卫星全景图（遥感/小比例尺），再派无人机扫描（物化探/中比例尺），最后搜救队徒步排查和挖掘确认（大比例尺地质+探矿工程）。'
  },
  {
    id: 'hl-3-2',
    chapter: 'ch3',
    title: '重砂矿物定义、机械分散晕 vs 分散流及分布三规律',
    source: '第3章 1.pdf · P24-36',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '矿源母体风化后保留的稳定砂矿物，当<span class="hl-blue">比重大于</span><span class="hl-red">3</span>时称为<span class="hl-red">重砂矿物</span>（如自然金、自然铂、金刚石、磁铁矿、锡石、黑/白钨矿、辰砂等）。<br>• <span class="hl-red">机械分散晕</span>：<span class="hl-blue">原地/近原地，短距离，残积层+坡积层</span>；<br>• <span class="hl-red">机械分散流</span>：<span class="hl-blue">异地/水系，较远距离，冲积层</span>。两者核心差别在于<span class="hl-red">搬运距离和最终沉积位置</span>。<br>分布规律：①形态受矿体产状与地形控制（等轴→扇形，顺等高线→梯形，垂等高线→窄扇形）；②含量距母体越近越高（坡积<5m时由地表向下增高）；③距母体越近粒度越大、磨圆度越差（呈棱角状），越远则粒度小、呈浑圆状。',
    plain: '比重大于3、风吹雨打烂不掉的矿物叫重砂。停在山坡老家附近的叫“分散晕”，被河水冲进河道里的叫“分散流”。逆着水系找：颗粒越粗、棱角越尖、含量越高，就离真正的原生老矿越近！',
    analogy: '就像破案追面粉脚印：脚印越密、块头越大、轮廓越清晰（棱角状），说明凶手老巢（原生矿体）就在眼前。'
  },
  {
    id: 'hl-3-3',
    chapter: 'ch3',
    title: '重砂取样三布置（水系/水域/测网）、灰砂与成果图四表示法',
    source: '第3章 1.pdf · P38-64',
    colorTag: 'blue',
    colorLabel: '老师标蓝重点',
    importance: 3,
    original: '布置三法：①<span class="hl-blue">水系法</span>（大河稀、小河密，上游密下游稀，垂走向密平走向稀）；②<span class="hl-blue">水域法</span>（布在<span class="hl-red">主流与支流汇合处的上游</span>，逆流逐级剔除无矿水域、追索有矿水域）；③<span class="hl-blue">测网法</span>（<span class="hl-blue">线距小于晕长一半，点距小于晕宽一半</span>）。<br>采样4法：浅坑法（原始重20~30kg，保证得<span class="hl-blue">20g灰砂</span>——重矿物占1/2以上）、刻槽法（阶地50cm分段）、浅井法、砂钻法。<br>成果图4法：<span class="hl-blue">圈式法</span>（常用，1:5万直径5mm，1:20万3mm，可同时表多种矿物）、<span class="hl-blue">符号法</span>（野外草图，单一/少量矿种）、<span class="hl-blue">带式法</span>（砂矿普查）、<span class="hl-blue">等值线法</span>（大比例尺单矿物）。异常评价5要素：含量、标型特征、共生组合、搬运距离（锡石5~8km、自然金可达数百km）、空间分布。',
    plain: '水域法最聪明：专门在河岔口往上游一点采，左支流有矿右支流没矿，直接砍掉右半边山头，像二分法一样精准锁定矿源！',
    analogy: '水域法就是排查自来水管漏水：在每个三通阀门上游测水压，没异常的支管直接排除，顺着有异常的支管一路追到漏水点。'
  },
  {
    id: 'hl-3-4',
    chapter: 'ch3',
    title: '地球化学测量（化探）：原生晕 vs 次生晕与六类常规方法',
    source: '第3章 2.pdf · P4-24',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '<span class="hl-red">原生晕</span>：成岩成矿作用在<span class="hl-blue">矿体附近围岩</span>中形成的局部地球化学异常；<span class="hl-red">次生晕</span>：表生破坏迁移在<span class="hl-blue">疏松覆盖物</span>中形成的异常。晕的范围<span class="hl-red">远大于矿体</span>，故可用于找盲矿/隐伏矿。<br>六大常规化探：①<span class="hl-blue">岩石测量法</span>（原生晕，全阶段，找盲矿）；②<span class="hl-blue">土壤测量法</span>（次生晕，普查，松散覆盖区）；③<span class="hl-blue">水系沉积物测量法</span>（分散流，区域化探主要方法，1:20万~1:2.5万）；④<span class="hl-blue">水化学测量法</span>（潮湿、水网密水量小，找深盲硫化物/盐类，深达200m）；⑤<span class="hl-blue">生物测量法</span>（植物叶/地衣/微生物，大比例尺，深11~15m至50m）；⑥<span class="hl-blue">气体测量法</span>（Hg/油气/放射性）。<br>注意：<span class="hl-blue">发现化探异常不等于找到矿</span>，必须建立<span class="hl-red">找矿异常模式</span>去伪存真。',
    plain: '矿体就像一块浓香的臭豆腐，成矿时味道渗进周围岩石叫“原生晕”，风化后味道飘到泥土里叫“次生晕”，顺着水流冲走叫“分散流”。化探就是循着比矿体大得多的“元素香味”找矿，但注意别把非矿地质体误判成矿！',
    analogy: '就像缉毒犬循着极微量的气味分子（克拉克值级别）找到藏在箱底的违禁品，所以化探仪器灵敏度和样品防污染要求极高。'
  },
  {
    id: 'hl-3-5',
    chapter: 'ch3',
    title: '地球物理测量（物探）：目标物 vs 目的物、多解性与五大方法',
    source: '第3章 2.pdf · P35-50',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '利用岩矿石的<span class="hl-blue">密度、磁性、电性、弹性、放射性</span>物理性质差异探测物理场。对象分<span class="hl-blue">目标物</span>（与矿有关的地质体）与<span class="hl-blue">目的物</span>（矿体），须具备：①与围岩物性差异明显；②一定体积规模。<br>最大局限是<span class="hl-red">多解性</span>（如磁铁矿、基性/超基性岩体均可引起磁异常），克服措施：采用<span class="hl-blue">综合物探</span> + 加强<span class="hl-blue">地质解释（两次分类：先目标物分类、再目的物分类）</span> + 结合化探。<br>五大方法适用条件：<span class="hl-blue">重力</span>（密度差，研究深部构造/富铁矿）；<span class="hl-blue">磁法</span>（磁性差，效率高成本低，磁铁矿）；<span class="hl-blue">电法</span>（自然电场找硫化物、中间梯度找陡立高阻脉、激电法找浸染状/电阻率无明显差异金属矿、联合剖面找陡立薄良导体、电测深找平缓层状、充电法需矿体出露或工程揭露）；<span class="hl-blue">地震</span>（波阻抗差，精度高成本高，油气煤田构造）；<span class="hl-blue">放射性</span>（直接找铀等放射性矿）。',
    plain: '物探是给地球做“B超/CT/磁共振”，不直接摸石头，靠物理场反推地下。因为不同石头可能发出相似信号（多解性），不能单靠一种仪器瞎猜，要多种物探+化探+地质一起“会诊”。',
    analogy: '胸片上的阴影（物探异常）可能是结节、炎症或伪影（多解性），必须结合抽血化验（化探）和医生综合问诊（地质解释）才能确诊。'
  },
  {
    id: 'hl-3-6',
    chapter: 'ch3',
    title: '遥感地质测量特点与高光谱遥感核心优势',
    source: '第3章 3.pdf · P4-27',
    colorTag: 'blue',
    colorLabel: '老师标蓝重点',
    importance: 2,
    original: '遥感建立在<span class="hl-red">电磁辐射与地质体相互作用</span>机理上，四大特点：①大面积同步观测，视域宽广；②信息丰富技术先进；③定时定位观测，时效性强（动态监测）；④投入小综合效益高（中小比例尺）。<br><span class="hl-red">高光谱遥感</span>与常规遥感（波段宽>100nm、不连续、仅数个至十几个波段）的区别：分成<span class="hl-blue">几十至数百个窄波段</span>，波段宽<span class="hl-blue">&lt;10nm</span>，形成<span class="hl-green">连续完整</span>光谱曲线，覆盖可见光到热红外，能利用蚀变矿物特征吸收谷（如 2.2μm 附近 Al-OH 基团识别高岭石、白云母、明矾石等）实现<span class="hl-blue">半定量/定量识别矿物</span>。',
    plain: '普通遥感像粗略的7色滤镜，只能看个大概色调；高光谱遥感把光线切成了几百条极细的连续频道（<10nm），连地表哪种蚀变矿物（明矾石/高岭石/绿泥石）都能直接“验明正身”。',
    analogy: '普通相机只能看出“这片山发黄”，高光谱相机能精确分辨出是“明矾石的黄”还是“褐铁矿的黄”，堪称天空中的矿物光谱指纹识别仪。'
  },
  {
    id: 'hl-3-7',
    chapter: 'ch3',
    title: '探矿工程法：十大坑探工程与两大钻探工程核心参数',
    source: '第3章 3.pdf · P28-46',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '探矿工程最大优点是<span class="hl-blue">直接验证或观察矿体</span>。坑探工程需考虑日后<span class="hl-blue">开采利用可能性</span>：<br>• <span class="hl-amber">剥土(BT)</span>：浮土≤0.5~1m；<span class="hl-amber">探槽(TC)</span>：倒梯形，深≤3~5m，垂直走向布置；<span class="hl-amber">浅井(QJ)</span>：垂直向下深≤20m，缓倾布上盘、陡倾下拉石门/穿脉；<span class="hl-amber">平硐(PD)</span>：地表水平坑道，地形有利优先用；<span class="hl-amber">石门(SM)</span>：地表无出口、垂含矿岩系走向的水平坑道，连竖井与沿脉；<span class="hl-amber">沿脉(YM)</span>：矿体中沿走向水平坑道；<span class="hl-amber">穿脉(CM)</span>：垂走向穿过矿体的水平坑道；<span class="hl-amber">竖井(SJ)</span>：直通地表垂直深坑道，须布在<span class="hl-blue">矿体下盘</span>；<span class="hl-amber">斜井(XJ)</span>：地表有出口倾斜坑道，适用倾角<span class="hl-blue">&lt;45°</span>稳定矿体；<span class="hl-amber">暗井(AJ)</span>：地表无出口，垂直叫<span class="hl-red">天井</span>、倾斜叫<span class="hl-red">上山/下山</span>。<br>• <span class="hl-blue">钻探</span>：浅钻（≤100m垂直，异常验证）、岩心钻（300~1000m，可垂直或倾斜）。',
    plain: '记住空间方位绝不混：地表刮皮是剥土、挖沟是探槽、挖小坑是浅井；平着进山是平硐；地底下顺矿走叫沿脉、横切矿叫穿脉、联接主井到矿脉叫石门；垂直大电梯是竖井（必须建在下盘防塌！），斜坡电梯是斜井（<45°），地下不露头的垂直/斜通道叫暗井（天井/上山下山）。',
    analogy: '就像建地下商场：竖井/平硐是通向地面的主电梯和大门，石门是主通道，沿脉是沿商铺排布的长廊，穿脉是横穿商铺测宽度的支路，暗井是楼层间的内部扶梯。'
  },
  {
    id: 'hl-3-8',
    chapter: 'ch3',
    title: '影响勘查技术方法选择的三大因素（论述/简答高频）',
    source: '第3章 3.pdf · P49-68',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '三大因素：①<span class="hl-red">勘查工作阶段</span>（普查：1:20万~1:5万填图+航物探+水系沉积物+重砂+少量槽井/普查钻；详查：1:2.5万~1:2000填图+高精度地物探/井中物探+岩土化探+系统钻探+槽井/少量坑探；勘探：1:1万~1:1000填图+高精度地物探+岩石化探+钻探与坑探，切不可超越阶段）；②<span class="hl-blue">地质条件与矿产特征</span>（不同矿种/类型地质-物探-化探场不同；同矿种不同类型也不同，如内生金矿用地质+化探+电法，外生砂金用地质+重砂）；③<span class="hl-blue">自然地理条件</span>（高山区/高寒山区重航物探+遥感+水系沉积物+重砂；林区加生物化探；大面积平原覆盖区靠遥感+物探+水化/气化+普查钻；干旱区配遥感+物探+气化+探矿工程）。',
    plain: '选方法看三点：现在走到哪一步（阶段）、找什么矿和它的脾气（地质与矿产特征）、这地方好不好走有没有厚土盖着（自然地理）。',
    analogy: '就像出门挑交通工具：看走多远（阶段）、拉什么货（矿种特征）、路况是高原森林还是平原沙漠（自然地理）。'
  },

  // ===================== 第 4 章 矿产预测理论与方法 =====================
  {
    id: 'hl-4-1',
    chapter: 'ch4',
    title: '矿产预测的概念、成矿远景区三级尺度与找矿靶区',
    source: '第4章 1.pdf · P7-12',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '<span class="hl-red">矿产预测</span>是在成矿地质理论指导下，总结<span class="hl-blue">成矿模式</span>和<span class="hl-blue">找矿模式</span>，建立<span class="hl-blue">矿产预测准则</span>，圈定<span class="hl-blue">成矿远景区段</span>和优选<span class="hl-blue">成矿靶区</span>并提出部署意见。地质找矿已由直接找矿转为以间接推断为主的<span class="hl-red">理论找矿</span>。<br>按比例尺分：①预测区（<span class="hl-red">&lt;1:10万</span>）；②找矿有利地段（<span class="hl-red">1:5万~1:2.5万</span>）；③<span class="hl-red">找矿靶区</span>（<span class="hl-red">&gt;1:2.5万</span>，面积一般<span class="hl-blue">不超过40 km²</span>；大比例尺隐伏矿体靶区一般<span class="hl-red">≤1~2 km²</span>）。科学性四表现：认识已知矿床为<span class="hl-red">基础</span>，总结区域成矿规律为<span class="hl-red">前提</span>，地物化遥<span class="hl-red">最佳组合</span>，找矿与经济效益为<span class="hl-red">关键</span>。',
    plain: '地表的露头矿早被挖差不多了，现在靠理论与多源信息“缩小包围圈”，像放大镜一级级聚焦，最终圈出面积不大但含矿概率极高的靶区去打钻验证。',
    analogy: '就像用导航搜餐厅：先选城市（预测区）→ 再定商圈（有利地段）→ 最后锁定具体街区门牌号（找矿靶区）。'
  },
  {
    id: 'hl-4-2',
    chapter: 'ch4',
    title: '矿产预测三大基本理论（相似类比 / 地质异常致矿 / 组合控矿）',
    source: '第4章 1.pdf · P14-29',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1. <span class="hl-red">相似类比理论</span>：“相似地质环境和成矿条件形成相似矿床”，用“将今论古、由已知到未知”，范围称<span class="hl-red">地质场/地质域</span>，类比四大内容：背景、条件、矿化信息、成矿规律。<br>2. <span class="hl-red">地质异常致矿理论（求异理论）</span>（赵鹏大）：地质异常是与周围背景存在明显差异的地质现象。<span class="hl-red">相似类比只能找同类型同规模或更小矿床，不能找新类型或超大型矿床</span>；大型/超大型矿床必伴随迥然不同的地质异常！按空间形态分为<span class="hl-blue">体型（成分定量，岩性/岩相/结构构造定性）、面型（结构面）、线型（交线→通道）、点型（交点→岩体/矿体定位）</span>；矿床形成往往与<span class="hl-red">综合地质异常</span>密切相关。<br>3. <span class="hl-red">地质条件组合控矿理论</span>：确切含义是“<span class="hl-red">构造-物质组合控矿理论</span>”，组合既指成矿条件组合，也指地物化遥信息组合。',
    plain: '找矿三大心法：①求同（相似类比：照猫画虎找常规矿）；②求异（地质异常：专门盯“反常之处”找大矿、怪矿，体面线点交汇处最出大矿）；③求合（组合控矿：单靠一个条件不成矿，必须是有利构造+成矿物质+多源异常叠在一起）。',
    analogy: '求同是按往年真题找原题，求异是抓出题人反常的“压轴新题型”，求合是把多个隐藏线索拼成完整证据链。'
  },
  {
    id: 'hl-4-3',
    chapter: 'ch4',
    title: '矿产预测六大基本准则',
    source: '第4章 1.pdf · P30-34',
    colorTag: 'blue',
    colorLabel: '老师标蓝重点',
    importance: 3,
    original: '①<span class="hl-blue">最小风险、最大含矿带准则</span>（面上铺开缩小靶区 + 由点到面解剖已知建模型）；②<span class="hl-blue">循序渐进准则</span>（比例尺<span class="hl-red">由小到大</span>：1:50万~100万 → 1:10万~20万 → 1:5万或更大）；③<span class="hl-blue">综合预测准则</span>（以地质研究为基础，地物化遥综合 + 共生矿种综合）；④<span class="hl-blue">统一标准准则</span>（各阶段任务、标志、对象、方法、目的统一）；⑤<span class="hl-blue">尺度水平对等准则</span>（基础图件比例尺一致、变量选取变换一致）；⑥<span class="hl-blue">优化评价准则</span>（以<span class="hl-red">最小面积、最大成功率</span>圈定并筛选最浓集靶区）。',
    plain: '预测不能拍脑袋：必须按小→中→大比例尺层层推进，所有叠加图层比例尺必须对齐（对等），把各种手段和伴生矿一起算（综合），最后挑出面积最小、中奖率最高的靶区！',
    analogy: '口诀记六准则：“风循综，统尺优”——先定低风险大方向，循序渐进综合判，统一标准对等尺，优中选优圈靶区。'
  },
  {
    id: 'hl-4-4',
    chapter: 'ch4',
    title: '矿产预测三层次划分与各阶段任务要求（课后大作业）',
    source: '第4章 2新.pdf · P3-39（课后大作业）',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '三层次递进：<br>1. <span class="hl-red">小比例尺（区域预测）</span>：<span class="hl-blue">1:50万~1:100万</span>（Ⅱ、Ⅲ级成矿区带，面积100~500 km²，单预测区<400 km²），重点放在面上，划分有远景/远景不明成矿带并圈 A/B/C 类远景区。<br>2. <span class="hl-red">中比例尺（矿田预测）</span>：<span class="hl-blue">1:10万~1:20万</span>（Ⅲ、Ⅳ级成矿区带，30~50 km²），承前启后，遵循“<span class="hl-red">区域展开、重点突破；带中选点，联点成片，点面结合</span>”，圈出矿带/矿区及单个矿田。<br>3. <span class="hl-red">大比例尺（矿田/矿床与隐伏矿体预测）</span>：分两级——①<span class="hl-blue">预测矿田及矿床（1:5万）</span>：面上展开、已有资料二次开发，预测区<span class="hl-red">≤10 km²</span>；②<span class="hl-blue">预测隐伏矿体（1:2.5万~1:1万或更大）</span>：点上解剖、高精度实测+<span class="hl-red">必须实测地质-物探-化探综合剖面</span>+靠<span class="hl-blue">原生晕垂直分带</span>定深，靶区<span class="hl-red">≤1~2 km²</span>，并必须提交<span class="hl-blue">验证工程设计</span>（检验预测成功的唯一标准）。',
    plain: '三级跳逐级缩圈：小比例尺圈“省市级远景区(<400 km²)”，中比例尺圈“矿田/矿区”，大比例尺先1:5万圈≤10 km²再1:1万实测综合剖面圈≤1~2 km²并直接画钻孔位置验证！',
    analogy: '像导弹三级制导：初段粗瞄成矿带（小比例尺），中段锁定矿田（中比例尺），末段高精度实测剖面+原生晕定深，精准引导钻头击中隐伏盲矿（大比例尺）。'
  },
  {
    id: 'hl-4-5',
    chapter: 'ch4',
    title: '四大成矿规律：时间演化四特点、空间分布三特征、物质四来源与成矿系列',
    source: '第4章 2新.pdf · P41-108',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1. <span class="hl-red">时间规律</span>：我国六大成矿期（前寒武纪最长、加里东、海西、印支、<span class="hl-red">燕山期是我国最重要内生成矿期</span>、喜马拉雅期）。地壳成矿演化四特点：<span class="hl-blue">多阶段性、继承性、长期性与短期性（脉动式）、方向性</span>（不可逆、螺旋式发展；早期亲玄武岩/亲铁元素Fe-Ti-Ni-Co浓度克拉克值10~100 → 晚期亲花岗岩/亲硫元素Sb-Hg-Ag-Bi达10000~100000）。<br>2. <span class="hl-red">空间规律</span>：①<span class="hl-blue">丛聚性</span>（矿集区→指导“就矿找矿”，范围大于矿田小于成矿带）；②<span class="hl-blue">带状分布</span>（三大全球成矿带：环太平洋、特提斯-喜马拉雅、古亚洲；区域/矿体/元素分带）；③<span class="hl-blue">等距性</span>（直线/曲线等距，受多序次构造控制，如阴山-天山、秦岭-昆仑、南岭三条纬向带）。<br>3. <span class="hl-red">物质来源</span>：成矿元素+流体，四大来源（<span class="hl-red">上地幔</span>原始岩浆、<span class="hl-red">地壳</span>矿源层/重熔岩浆热液、<span class="hl-red">地表</span>风化沉积、<span class="hl-red">宇宙</span>陨石冲击），多为<span class="hl-red">混合多来源</span>。<br>4. <span class="hl-red">共生规律与成矿系列</span>：程裕淇(1979)提出<span class="hl-red">成矿系列</span>——具有<span class="hl-blue">统一成矿过程、时空密切联系、成因上有内在联系</span>的矿床组合，突破单一矿床局限。',
    plain: '矿床不是随机乱扔的，它有四大铁律：时间上挑“好时代”扎堆且单向进化（越往后富集倍数越高）；空间上爱扎堆（矿集区）、拉成带（成矿带）、排排坐（等距性）；原料来自地幔/地壳/地表/宇宙且常混搭；兄弟矿床同出一门叫“成矿系列”。',
    analogy: '成矿系列就像“同一家工厂同一套流水线出来的系列产品”（比如斑岩铜矿+外围矽卡岩铁铜+远端铅锌银），找到其中一个就能顺藤摸瓜找全套！'
  },
  {
    id: 'hl-4-6',
    chapter: 'ch4',
    title: '成矿模型的概念、三大分类与建立的六项内容',
    source: '第4章 3.pdf · P5-22',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '<span class="hl-red">成矿模型</span>是对<span class="hl-red">一对（一组）相似矿床</span>基本特征的系统整理，是对<span class="hl-red">形成过程、时空分布特点和找矿标志</span>的高度概括，模型<span class="hl-blue">无所谓真假，价值在于适用性和有效性</span>。<br>三大分类：①<span class="hl-red">矿床描述性模型</span>（又称经验/存在/找矿模型：含地质环境+矿床特征描述，<span class="hl-blue">无确切成因含义</span>）；②<span class="hl-red">矿床成因模型</span>（又称理论/概念找矿：着重成矿作用过程及演化，<span class="hl-blue">有明显成因含义</span>，更具实用性）；③<span class="hl-red">矿床品位-吨位模型</span>（坐标图统计拟合，帮助确定<span class="hl-red">勘查目标</span>）。<br>建立的<span class="hl-blue">六项内容</span>：①地质背景；②内部特征；③外部特征；④成因特征；⑤地物化遥综合找矿信息；⑥成矿控制因素。',
    plain: '成矿模型就是给一类矿床画的“标准画像+成长说明书”：描述性模型只管“长什么样”（不问为什么），成因模型讲清“怎么长成的”，品位-吨位模型用数据曲线告诉你“这类矿一般能挖出多大个头、多高品位”。',
    analogy: '描述性模型像通缉令上的素描外貌特征，成因模型像犯罪心理与作案动机剖析，品位-吨位模型像涉案金额统计分布图。'
  },

  // ===================== 第 5 章 矿体地质研究 =====================
  {
    id: 'hl-5-1',
    chapter: 'ch5',
    title: '矿体地质 vs 矿床地质的区别与研究核心（矿体变化性）',
    source: '第5章 1.pdf · P4-13',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '<span class="hl-red">矿体地质</span>以矿体为研究对象，中心问题是<span class="hl-blue">矿体的变化性</span>（含<span class="hl-blue">变化性质、变化程度、变化因素</span>三方面）。<br>与<span class="hl-red">矿床地质</span>区别：矿床学侧重<span class="hl-blue">物质成分、结构构造及成矿条件</span>，旨在阐明<span class="hl-green">成因规律</span>；勘查学矿体地质侧重<span class="hl-blue">外部形态标志（厚度、形态、产状、规模）</span>与<span class="hl-blue">内部结构标志（品位、品级、类型、夹石）</span>，旨在阐明<span class="hl-green">变化规律</span>。<br>规律对比：<span class="hl-blue">贵/稀有/有色金属</span>的内部结构变化 <span class="hl-red">&gt;</span> 外部形态变化（最大变化标志是<span class="hl-red">品位</span>）；<span class="hl-blue">黑色金属/风化沉积矿</span>的内部变化 <span class="hl-red">&lt;</span> 外部变化（最大变化标志是<span class="hl-blue">厚度形态产状规模</span>）；内生/变质变化 <span class="hl-red">&gt;</span> 外生；裂隙充填 <span class="hl-red">&lt;</span> 交代矿床。',
    plain: '矿床地质研究“前世今生怎么形成的”，矿体地质研究“这个矿块厚不厚、歪不歪、品位跳不跳，好不好打钻和开采”。找有色贵金属盯紧品位跳动，找铁矿沉积矿盯紧厚度形态拐弯！',
    analogy: '矿床地质像研究一块牛肉是怎么养大的，矿体地质像切肉前精准测量这块肉的肥瘦分布（内部品位）和形状大小（外部形态）。'
  },
  {
    id: 'hl-5-2',
    chapter: 'ch5',
    title: '矿体变化性质的两大类型与变化程度的三大要素',
    source: '第5章 1.pdf · P14-20, P31-35',
    colorTag: 'blue',
    colorLabel: '老师标蓝重点',
    importance: 2,
    original: '卡里斯托夫(1956)将变化性质分两类：①<span class="hl-blue">规则的/坐标性变化</span>（有方向性、平稳性，典型标志是<span class="hl-blue">矿体厚度</span>）；②<span class="hl-blue">偶然的/不规则变化</span>（无规律急剧跳跃，典型标志是<span class="hl-red">有色/稀有/贵金属品位</span>）；实际矿体往往是两者<span class="hl-blue">叠加</span>。<br><span class="hl-red">矿体变化程度</span>包含三个量：<span class="hl-blue">变化幅度</span>（偏离均值的离散度）、<span class="hl-blue">变化速度</span>（相邻点变化快慢）、<span class="hl-blue">变化范围</span>（统计空间域大小）。<br>控制因素：外部形态主受<span class="hl-blue">构造因素</span>及交代作用控制；内部结构受<span class="hl-blue">原生因素</span>（矿化强度、阶段叠加、原生分带、局部构造岩性）和<span class="hl-blue">次生因素</span>（氧化淋滤、次生富集）控制。',
    plain: '矿体数据沿着一条线走，要么平缓递增递减（规则变化，如厚度），要么像心电图上蹿下跳（偶然变化，如金品位）。要完整描述“跳得有多厉害”，必须同时看幅度（跳多高）、速度（隔几步跳一次）和范围（在多大矿段内算的）。',
    analogy: '就像看股市K线：大牛市大熊市的大斜坡是“规则趋势”，每天早盘尾盘的剧烈抖动是“偶然随机”，合起来就是矿体品位曲线。'
  },
  {
    id: 'hl-5-3',
    chapter: 'ch5',
    title: '变化性质定量表征：统计分布曲线与变化性指数 t',
    source: '第5章 2.pdf · P6-19',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1. <span class="hl-red">统计分布曲线</span>：各因素影响差不多→<span class="hl-blue">正态分布</span>（如均匀沉积铁矿）；受个别富集因素突出影响→<span class="hl-blue">对数正态分布</span>（多数内生有色/稀有金属、微量元素）；单一成矿→<span class="hl-blue">单峰简单分布</span>；多期叠加→<span class="hl-green">双峰/多峰混合分布</span>。<br>2. <span class="hl-red">变化性指数</span>：$t = \\frac{M}{n-2}$（$M$为自然分布曲线中相邻上升下降“符号”变化次数，$n$为样品数）。分类：<span class="hl-blue">0.0~0.2 规则</span>；<span class="hl-blue">0.3~0.5 明显方向性</span>；<span class="hl-blue">0.5~0.7 不明显方向性</span>；<span class="hl-blue">0.8~1.0 不规则</span>。<br>局限：<span class="hl-blue">只反映变化性质和变化速度，不能反映变化幅度</span>。',
    plain: '画柱状图看几座山峰就能猜成矿有几期；算变化性指数 t 就像数折线图拐了多少个弯（M次），除以最大可能拐弯数(n-2)，越接近1说明拐弯越频繁越杂乱，但它不管每次拐弯高低落差有多大！',
    analogy: '一条高频小锯齿路和一条高频深山谷路，拐弯次数 M 一样，t 值就一样——所以 t 只管“颠得频不频”，不管“坑有多深”。'
  },
  {
    id: 'hl-5-4',
    chapter: 'ch5',
    title: '滑动平均平差曲线与局部/总体相依系数（C₁、C₂）（核心计算）',
    source: '第5章 2.pdf · P23-39（含例题与大作业）',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1. <span class="hl-red">平差曲线法</span>：用等权滑动平均 $y\'=\\frac{1}{2m+1}\\sum_{i=-m}^{m} y_i$ 消除局部随机干扰（$m$一般取1或2，很少超3；<span class="hl-red">二次平差曲线</span>即可反映总体趋势）。优缺点：能排除局部随机显露总体趋势，但<span class="hl-blue">只能定性不能定量</span>。<br>2. <span class="hl-red">相依系数法（定量）</span>：$C_1 = \\frac{m}{n-2}$（局部相依系数，看原始曲线上某点是否介于相邻两点之间呈单调），$C_2 = \\frac{M}{n-2}$（总体相依系数，看<span class="hl-blue">二次平差序列</span>的单调点数）。<span class="hl-red">相依系数越大，规律性越强</span>（0.9~1完全相依、0.7~0.9基本、0.5~0.7大致、0.3~0.5不相依、<0.3完全不相依），结合 $C_1, C_2$ 查表5-4评定Ⅰ~Ⅴ类变化性质。',
    plain: '原始品位上蹿下跳看不清走势，就拿相邻3个数求平均（三点滑动平差），滚两遍（二次平差）曲线就丝滑了！接着数中间 (n-2) 个点里有多少个点乖乖夹在左右两邻居中间（不突兀折返），占比高就是相依性强、规律性好。',
    analogy: '就像股票软件里的“5日均线”：日K线上下乱跳（原始值），画个平滑均线（二次平差）就能看清大盘是稳步上涨还是纯属瞎震荡。'
  },
  {
    id: 'hl-5-5',
    chapter: 'ch5',
    title: '变化程度五大定量指标（均方差/变化系数、二级差J、含矿系数Kp、矿化强度Ic、边界模数μk）',
    source: '第5章 3.pdf · P4-35',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1. <span class="hl-red">均方差</span> $\\sigma_x$（小样本 <span class="hl-red">n&lt;25~50 分母用 n-1</span>）衡量绝对离散；<span class="hl-red">变化系数</span> $V = \\frac{\\sigma_x}{\\bar{x}}\\times 100\\%$ 消除均值大小影响，反映<span class="hl-blue">偶然变化复杂程度</span>，但<span class="hl-green">不能反映空间排列顺序/方向性变化</span>。<br>2. <span class="hl-red">二级差平均数与变化指标</span>：$\\Delta\'\'_{cp}=\\frac{\\sum|\\Delta\'\'_i x|}{n-2}$，$J=\\frac{\\Delta\'\'_{cp}}{\\bar{x}}$，反映<span class="hl-red">方向性变化</span>（等距线性变化时为0），但受<span class="hl-blue">点距不等</span>影响大。<br>3. <span class="hl-red">含矿系数</span> $K_p=L_p/L_0$（线/面/体，0~1）反映<span class="hl-red">矿化连续性</span>（1连续、0.7~1微间断、0.4~0.7间断、<0.4极间断）；边界品位越低，连续性越好。<br>4. <span class="hl-red">矿化强度指数</span> $I_c=\\bar{c}_i/\\bar{c}$ 反映局部相对富集程度，评价须结合<span class="hl-blue">矿化广度</span>。<br>5. <span class="hl-red">矿体边界模数</span> $\\mu_k=L_0/L_k \\in (0,1]$（等面积圆/矩形/椭圆周长÷实际周长）反映<span class="hl-red">外形复杂程度</span>，<span class="hl-blue">模数越小越复杂，越大越简单</span>；缺点是不同断面差异大且不能反映凹凸频率。',
    plain: '五个定量尺子各量一维度：①变化系数V比不同矿种谁更跳（但不认顺序）；②变化指标J专门治V不认顺序的毛病；③含矿系数Kp量“矿体断不断”；④矿化强度Ic量“哪段更肥”；⑤边界模数μk量“矿体边界弯不弯”。',
    analogy: '同样是1、3、5、7、9这几个数，按顺序排和打乱排，方差和变化系数V完全一样！这时候必须掏出二级差J，按顺序排J=0，乱排J直接飙升，一眼识破！'
  },

  // ===================== 第 6 章 勘查工程系统 =====================
  {
    id: 'hl-6-1',
    chapter: 'ch6',
    title: '矿体三类延展形态与勘查工程布置四原则、选择八要点',
    source: '第6章 1.pdf · P5-16',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '矿体三形态：①<span class="hl-red">一向延长</span>（一长两短，筒状/陡厚柱状→<span class="hl-blue">水平断面图</span>）；②<span class="hl-red">两向延长</span>（两长一短，层/似层/脉/扁豆状，厚度是最大变化方向→<span class="hl-blue">垂直走向勘查剖面</span>）；③<span class="hl-red">三向延长</span>（等轴/块状，如斑岩铜钼→<span class="hl-blue">两组互相垂直勘探网</span>）。<br><span class="hl-red">布置四原则</span>：①一定间距，由浅入深、由已知到未知、由稀到密，互相联系印证；②尽量<span class="hl-red">垂直走向</span>布置沿厚度截穿；③充分利用原有工程；④区别对待不同地段深度，有疏有密。<br><span class="hl-red">工程选择要点</span>：普查以<span class="hl-red">探槽、浅井</span>为主配少量钻探，详查勘探以<span class="hl-red">钻探、坑探</span>为主；<span class="hl-red">Ⅰ类</span>用钻探即可，<span class="hl-red">Ⅱ、Ⅲ类</span>需钻+坑结合；地形切割强用平硐、平缓用钻探；筒状及极复杂用坑探；坑探以沿脉为主、配穿脉。',
    plain: '矿体像萝卜（一向延长）就横着切片（水平断面），像薄饼（两向延长）就垂直切条（勘探线），像大土豆（三向延长）就拉方格网（勘探网）。越简单的矿靠钻机就能搞定，越复杂越得挖坑道钻进去亲眼看。',
    analogy: '切一根胡萝卜看截面最清楚（水平断面），切一张千层饼要垂直切（垂直走向剖面），检查一个大西瓜则要十字交叉下刀（勘探网）。'
  },
  {
    id: 'hl-6-2',
    chapter: 'ch6',
    title: '四种总体布置形式：勘探线 vs 勘探网（四网型）vs 水平勘探 vs 灵活布置',
    source: '第6章 1.pdf · P17-40',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1. <span class="hl-red">勘探线</span>（最基本）：垂走向铅垂剖面，走向改变<span class="hl-blue">&gt;15°</span>可分区段布置；先布在<span class="hl-blue">中部</span>最有远景地段再外扩；移动一般<span class="hl-blue">≤10m</span>；编号按勘探最密间距，<span class="hl-green">中央0线，两侧分奇偶号</span>，普查预留线号。<br>2. <span class="hl-red">勘探网</span>：两组线交点布网，与勘探线的<span class="hl-red">核心区别</span>是<span class="hl-blue">工程必须垂直、只限于钻探和浅井、严格在交点上</span>（勘探线可灵活布水平/斜/垂直工程）。四网型：正方形（等向无明显边界如斑岩/风化壳，最常用）、长方形（沿一方向延伸变化不同）、菱形（省一半工程）、三角形（理论上同工程量效果好但实际少见）。<br>3. <span class="hl-red">水平勘探</span>：适用陡倾层/脉/筒/柱状，间距=<span class="hl-red">中段高度×穿脉间距</span>。<br>4. <span class="hl-red">灵活布置</span>：认识规律后有的放矢（如鞍山式铁矿布在褶皱轴部和形态转折点，不强求等距）。',
    plain: '勘探线就像“平行切片刀”，钻孔坑道斜的竖的都能往刀面上放；勘探网则是“规规矩矩的棋盘格”，只能在交叉点垂直往下打钻或挖浅井。中央定 0 线，左奇右偶（或东奇西偶），前期先隔着跳号打，后期加密直接填中间的预留号！',
    analogy: '勘探线编 0、1、3、5 / 2、4、6 就像提前给整栋楼留好门牌号：普查只盖 0、4、8 号，勘探再补 2、6 号，永远不会乱号！'
  },
  {
    id: 'hl-6-3',
    chapter: 'ch6',
    title: '合理勘查网密度、极限工程数量与确定工程间距的四大方法',
    source: '第6章 1.pdf · P42-66',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '工程间距 $S_0 = S/n$，表示法为走向距 $A$ × 倾向斜距 $B$（薄矿体穿底板、厚矿体穿中心线）。<br><span class="hl-red">合理勘查网密度</span>：误差在允许范围内的<span class="hl-red">最稀</span>网度。<span class="hl-red">极限工程数量</span>：精度-工程量曲线上<span class="hl-blue">梯度变化最大拐点</span>对应的工程数，超过即经济不合理。<br>影响因素4条：矿体地质特征、勘查阶段与储量级别、勘探技术手段（同级别<span class="hl-blue">坑道可略稀于钻探</span>）、水文地质条件。<br>确定4大方法：①<span class="hl-purple">类比法</span>（最常用，尤其勘查初期，参考规范但不能硬套）；②<span class="hl-blue">加密法</span>（先稀后密，加密前后形态与储量误差不超限则原网度合理）；③<span class="hl-blue">稀空法</span>（先密后放稀1~2倍对比）；④<span class="hl-blue">探采资料对比法</span>（开采后与开采前同块段对比）。验证注意事项：<span class="hl-blue">以小块段为主</span>、各种放稀网度一律与<span class="hl-blue">最密网度</span>对比！',
    plain: '打孔太稀会漏矿、太密白花冤枉钱，所以找那个“精度刚好够用且最省钱”的拐点（合理网度）。四种找间距的办法：类比法是抄邻居作业，加密法是先稀再补看变不变，稀空法是先密再抽掉一半看准不准，探采对比法是挖出来后“事后复盘”。',
    analogy: '就像像素分辨率：1080P 和 4K 肉眼已够清晰（拐点），再花十倍成本升到 16K 提升微乎其微（超过极限工程数量，性价比暴跌）。'
  },
  {
    id: 'hl-6-4',
    chapter: 'ch6',
    title: '钻探工程设计（直/斜/定向孔）、终孔要求与四大质量指标',
    source: '第6章 2.pdf · P4-23',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1. 地表探槽：用“V”字形法则定倾斜矿体槽位，入基岩<span class="hl-blue">0.3~0.5m</span>；地下穿脉穿过矿体<span class="hl-blue">2~3m</span>；竖井须布在<span class="hl-blue">下盘且地表移动带之外</span>、高于历年最高洪水位。<br>2. <span class="hl-red">钻孔类型</span>：<span class="hl-red">直孔</span>（矿体倾角<span class="hl-red">≤45°</span>）、<span class="hl-red">斜孔</span>（<span class="hl-red">45°~60°</span>）、<span class="hl-red">定向孔</span>（<span class="hl-red">&gt;60°</span>且片理发育或上缓下陡）；尽量从<span class="hl-blue">矿体上盘</span>穿过，与矿体表面夹角<span class="hl-blue">&gt;25°</span>。<br>3. <span class="hl-red">终孔深度</span>：边界清楚穿矿<span class="hl-blue">3~5m</span>，不清楚穿矿<span class="hl-blue">10~20m</span>，<span class="hl-blue">决不允许在矿化带中停钻</span>。<br>4. <span class="hl-red">质量要求</span>：①采取率：<span class="hl-blue">围岩≥70%</span>，<span class="hl-blue">矿体及顶底板3~5m≥80%</span>（厚大矿体连续5m不达标须补救否则报废）；②孔斜：钻进25m先测，后直孔每100m/斜孔每50m测一次；孔斜直孔<span class="hl-blue">≤2°</span>、斜孔<span class="hl-blue">≤3°</span>；见矿点垂勘探线偏离≤线距的<span class="hl-blue">1/5</span>；③孔深校正（递推法）；④简易水文观测与封孔。',
    plain: '钻孔角度按矿体陡缓选：45°以下打直孔，45~60°打斜孔，60°以上打会拐弯的定向孔。质量两条硬红线必背：围岩岩心采取率≥70%、矿体及顶底板3~5m≥80%；直孔弯曲≤2°、斜孔≤3°！',
    analogy: '就像穿刺活检：必须尽量垂直扎穿肿块（沿厚度），不能斜着蹭过去（夹角>25°），扎完还得穿过边界多进几毫米确认完全穿透（终孔3~5m），绝不能半路停针！'
  },
  {
    id: 'hl-6-5',
    chapter: 'ch6',
    title: '原始与综合地质编录、坑探展开方式与岩心钻编录计算（必考）',
    source: '第6章 2.pdf · P25-62 / 第6章 3.pdf · P3-36',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1. <span class="hl-red">地质编录</span>分<span class="hl-blue">原始地质编录</span>（直观感性认知：文字+素描/柱状图+样品标本）与<span class="hl-blue">综合地质编录</span>（系统深化飞跃：报告+地质图剖面图+储量表）。<br>2. <span class="hl-red">坑探展开方式</span>：探槽常用<span class="hl-red">一底一壁 + 坡度展开法</span>；浅井常用<span class="hl-red">四壁逆时针平行展开</span>；穿脉常用<span class="hl-red">压平法（压顶法）</span>（两壁外掀、顶板下压；旋转法少用），弯曲>15°分段素描；沿脉用壁/顶+掌子面。<br>3. <span class="hl-red">钻探岩心编录</span>：①编号：长度<span class="hl-blue">&gt;10cm岩心、&gt;5cm矿心</span>用<span class="hl-red">代分数</span>（整数=回次号，分母=本回次编号总块数，分子=第几块）；②<span class="hl-red">残留岩心上推</span>：完整岩心长>进尺时，本回次按100%计，超出部分上推，<span class="hl-blue">最多上推3个回次</span>；破碎成砂粉状<span class="hl-blue">不准上推</span>；③<span class="hl-red">换层孔深计算</span>：回次内无残留 $H=H_1+l_m/n$，有残留 $H=H_1-l_1+l_m/n$；回次间等于上回次止孔深；空回次取上止孔深+空回次进尺的 1/2；④<span class="hl-blue">岩心轴夹角</span>（标志面与岩心轴面夹角，量角器法测量）。',
    plain: '坑探编录就像把地下长方体盒子剪开摊平在方格纸上：探槽画一底一壁，浅井四面墙逆时针摊开，穿脉把天花板压平两壁掀开。钻探岩心最爱考两个计算：超出进尺的残留岩心往回推最多3个回次，回次内换层深度按采取率反算真实进尺！',
    analogy: '就像拆快递纸箱画展平图（坑道展开），以及吃一根夹心脆筒时断了一节（岩心磨损只剩80%），想算夹心换口味的准确位置，得把剩下的长度除以0.8还原真实深度！'
  },

  // ===================== 第 7 章 矿产质量研究和取样 =====================
  {
    id: 'hl-7-1',
    chapter: 'ch7',
    title: '矿产质量的相对性、三大影响因素与五大研究内容',
    source: '第7章 1.pdf · P4-20',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 2,
    original: '<span class="hl-red">矿产质量</span>具有<span class="hl-blue">相对性</span>，决定于<span class="hl-blue">国民经济需求</span>与<span class="hl-red">技术进步</span>（如锂云母过去当废渣，如今新能源+湿法提锂进步变为宝贵锂矿）。<br>三大影响因素：①<span class="hl-red">矿石化学成分及其含量特征</span>（<span class="hl-red">直接标准</span>，常用指标为<span class="hl-red">品位</span>：%、g/t、g/m³）；②<span class="hl-blue">矿物成分和结构构造</span>（制约选矿方法、粉碎程度、解离难易）；③<span class="hl-blue">物理技术工艺特性</span>。<br>五大研究内容：①有用/有害/伴生组分含量与赋存状态（自然界300多种含铁矿物仅4种具工业价值：磁铁矿、赤铁矿、菱铁矿、褐铁矿）；②矿物组分、共生组合、世代顺序；③矿石组构及嵌布特征；④技术物理性质（体重、抗压、松散等）；⑤矿石工艺性质（可选性、可冶炼性，如攀枝花正例 vs 齐大山反例）。',
    plain: '矿石好不好不是一成不变的：以前嫌锂云母太穷没人要，现在电动车爆发+提锂技术升级就成了香饽饽。查矿石质量要搞清5件事：含多少有效成分、长在什么矿物里、颗粒粗不粗好不好磨碎分离、有多重多硬、能不能经济地选冶出来。',
    analogy: '就像评价一批核桃的质量：不光看核桃仁占比（品位），还得看壳硬不硬、仁碎不碎好不好剥出来（嵌布与选冶工艺性能）。'
  },
  {
    id: 'hl-7-2',
    chapter: 'ch7',
    title: '矿产取样的核心问题、四步程序、三大原则与四种取样类型',
    source: '第7章 1.pdf · P23-30',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '取样的<span class="hl-red">核心问题是样品的代表性</span>。取样四程序：<span class="hl-blue">样品采集 → 样品加工处理 → 样品鉴定/分析/测试/试验 → 结果的检查、整理与评定</span>（简称“采、加、测、整”）。<br><span class="hl-red">取样三大原则</span>：①<span class="hl-red">完整性原则</span>（贯穿矿体全厚并向围岩延伸一定距离）；②<span class="hl-red">均匀性原则</span>（等距网格，沿<span class="hl-red">矿化变化最大方向</span>即厚度方向）；③<span class="hl-red">分别性原则</span>（不同自然矿石、矿化岩石分段分别单独取样）。<br>按目的分四种：①<span class="hl-blue">化学取样</span>（查成分、圈矿体、估储量）；②<span class="hl-blue">矿物取样</span>（岩矿鉴定，砂矿估算储量的基本方法）；③<span class="hl-blue">物理取样</span>（体重、湿度、抗压、非金属品级）；④<span class="hl-blue">工艺取样</span>（选冶试验）。',
    plain: '取样就怕“抽样抽偏了没有代表性”！记住三原则：全厚都采别漏边（完整）、沿着变化最大方向等距采（均匀）、不同矿石分家装袋绝不混装（分别）。',
    analogy: '就像体检抽血化验：程序是采血→离心处理→化验→出报告；三原则就是该查的项别漏（完整）、按标准部位采（均匀）、不同管子的抗凝血别混一起（分别）。'
  },
  {
    id: 'hl-7-3',
    chapter: 'ch7',
    title: '六种坑探采样法与钻探采样法（刻槽法细节+代表性/经济性排序）',
    source: '第7章 1.pdf · P31-70 / 第7章 2.pdf · P5-15',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1. <span class="hl-red">刻槽法（最常用）</span>：矩形断面（宽×深）；确定断面规格用类比法与试验法（<span class="hl-blue">共槽法/重叠刻槽</span>按面积合并、适于矿化极不均匀，广为采用；<span class="hl-blue">分槽法/并列刻槽</span>独立刻取、适于较均匀）；样长一般<span class="hl-blue">不大于最小可采厚度或夹石剔除厚度</span>；水平坑道采于高出底板<span class="hl-blue">1~1.4m腰线</span>，沿脉采掌子面/顶板；连续分段采样最后一段<span class="hl-green">&lt;1/2样长合并前一样，&gt;1/2单独成样</span>；<span class="hl-red">同一件样不得跨越不同矿种、矿层、自然类型或工业品级，顶底板必须各有一件控制样</span>。<br>2. 其他5法：<span class="hl-blue">剥层法</span>（薄脉/极不均匀/检查采样精度/取选矿大样）；<span class="hl-blue">全巷法</span>（数吨~数十吨，工艺/物理样及检查精度，最精确但最贵）；<span class="hl-blue">网格法/打块法</span>（矿石极坚硬难刻槽，15~50点重2~5kg）；<span class="hl-blue">攫取法/拣块法</span>（矿堆/矿车/选矿场唯一有效、商品取样最佳，缺点不能分段）；<span class="hl-blue">打眼法/炮眼法</span>（均匀块状/浸染状、矿厚>坑道断面可代坑道揭边界）。<br>3. <span class="hl-red">排序必背</span>：代表性 <span class="hl-red">全巷 &gt; 剥层</span>；经济简易度 <span class="hl-red">攫取 → 方格 → 刻槽 → 剥层 → 全巷</span>。<br>4. <span class="hl-blue">钻探采样</span>：大口径<span class="hl-blue">劈半法</span>（一半化验一半留存），小口径(45/59mm)全矿心作样；采取率低或有选择性磨损时补采矿粉。',
    plain: '坑探采样六兄弟各有绝活：刻槽是日常主力（记住共槽抗不均、腰线1~1.4m、尾段过半单立、绝不跨层！）；剥层和全巷是“昂贵的终极质检员”；石头太硬敲不动槽就用网格打块；矿堆矿车只能用绳网攫取法。',
    analogy: '就像验收一卡车苹果：全巷法=全车倒出来挨个查（最准最贵），剥层法=刮整面查，刻槽法=切一条标准长沟（性价比主力），网格法=按格子随机摸，攫取法=直接往果堆上铺网抓。'
  },
  {
    id: 'hl-7-4',
    chapter: 'ch7',
    title: '样品间距确定三法与切乔特公式（样品加工必考计算）',
    source: '第7章 2.pdf · P16-38',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1. <span class="hl-red">样品间距</span>：矿石质量变化很大时<span class="hl-red">不得超过2~4m</span>；矿化越均匀、厚度越稳、规模越大，间距<span class="hl-purple">越大</span>。确定三法：类比法、稀空法、<span class="hl-red">数学分析法</span> $L=\\frac{S}{N}$，$N=\\left(\\frac{tV}{P}\\right)^2$。<br>2. <span class="hl-red">样品加工</span>：原样数公斤~数十公斤 → 化验要求重<span class="hl-blue">50~200g</span>、粒径<span class="hl-blue">&lt;0.1mm</span>。只有当<span class="hl-red">样品破碎后粒径 = 有用矿物粒径</span>时才能单颗粒拌匀减误差。<br>3. <span class="hl-red">切乔特公式</span>：$Q = K d^2$（$Q$最小可靠质量 kg，$K$缩分系数，$d$最大颗粒直径 mm；铁锰铜铅锌 $K=0.1\\sim0.2$，脉金 $0.2\\sim1$，钼多用 $0.2$）。试验定 $K$ 法：固定 $d$ 变 $Q$ 或固定 $Q$ 变 $d$，取误差允许内<span class="hl-red">最小 K 值</span>。<br>4. <span class="hl-red">加工四工序</span>：<span class="hl-blue">破碎（粗25/中5~10/细1~5mm）→ 过筛 → 拌匀 → 缩减（四分法/二分法每次减半）</span>构成一个阶段；总缩减次数 $Q_1 \\ge 2^n Q_2 \\Rightarrow n \\le \\frac{\\log(Q_1/Q_2)}{\\log 2}$。样品合并三原则：按原重比例、同类型品级、同采样方法。',
    plain: '化验室只要 50~200 克面粉细(<0.1mm)的矿粉，但不能直接从几十斤大石头堆里随手抓一把——石头太粗直接缩减肯定抓偏！必须“磨细一点→拌匀→对半缩减→再磨细→再缩减”，每次磨到粒径 d 时最少要留多重，就靠切乔特公式 Q = Kd² 保底！',
    analogy: '就像把一大锅红豆八宝粥缩成一小勺尝甜度：颗粒太大时一勺可能全是水没豆子，必须先打碎（破碎过筛）搅匀（拌匀）再分一半（四分法），反复几轮就能保证最后一小勺跟整锅一个味！'
  },
  {
    id: 'hl-7-5',
    chapter: 'ch7',
    title: '四类化学分析、小/大体重测定、湿度与松散系数、五级选冶试验',
    source: '第7章 2.pdf · P43-68',
    colorTag: 'red',
    colorLabel: '老师标红必考',
    importance: 3,
    original: '1. <span class="hl-red">四类化学分析</span>：①<span class="hl-blue">基本分析</span>（主元素，数量最多，圈矿体估储量）；②<span class="hl-blue">组合分析</span>（伴生有益及有害组分，由基本分析副样合并）；③<span class="hl-blue">合理分析/物相分析</span>（确定元素赋存矿物相，分界线两侧采5~20个）；④<span class="hl-blue">全分析</span>（了解所有成分，宜在<span class="hl-red">勘查初期</span>做，每类1~2个、全矿区≤20个）。<br>2. <span class="hl-red">体重/湿度/松散系数</span>：<br>• <span class="hl-blue">小体重（涂蜡排水法）</span>：$D=\\frac{W}{V_1-V_2}$，$V_2=\\frac{W_1-W}{d}$（蜡密度 $d=0.93$），每品级测<span class="hl-green">20~50个</span>；因不含裂隙孔洞，故<span class="hl-blue">小体重 &gt; 大体重</span>，需用大体重（全巷法/样坑法≥0.125m³，每品级<span class="hl-green">1~2个</span>）校正。<br>• <span class="hl-blue">矿石湿度</span>：$B=\\frac{W_{sh}-W_g}{W_{sh}}\\times 100\\%$（分母为<span class="hl-red">湿重</span>！因体重多为湿体重而品位是干品位，估算储量须统一）。<br>• <span class="hl-blue">松散系数</span>：$K_s=V_s/V_y$（通常 <span class="hl-blue">1.2~1.6</span>，爆破后体积增大20%~60%）。<br>3. <span class="hl-red">五级选冶试验</span>（循序渐进不可逾越）：<span class="hl-blue">可选（冶）性试验 → 实验室流程试验 → 实验室扩大连续试验 → 半工业试验 → 工业试验</span>（前三勘查单位做，第四勘查与工业配合，第五工业部门做）。',
    plain: '化学分析分工明确：基本查主矿、组合查副矿与杂质、合理查矿物长啥相态、全分析初期摸全景。体重一定记牢“小体重偏大（没算大裂缝），大体重来纠偏”；湿度分母是湿重别写反；选冶试验从烧杯级别一步步放大到工厂试生产，绝不能跳级！',
    analogy: '小体重像从芝士里切出一块没气泡的实心小块称密度（必然偏重），大体重像整块带洞芝士称密度；选冶五级试验就像新菜研发：自家小试→定菜谱→连续出餐试做→试点门店试卖→全国连锁量产。'
  }
];
