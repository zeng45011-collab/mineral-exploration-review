/* ==========================================================================
   模块 4 数据：14 张章节内联真实立体地质插画 + 高清中文矢量标注
   采用「教科书级彩绘地质插画 + 精准 SVG 中文引线标注」混合架构，
   直接按 highlightId 嵌入对应章节知识点，一次看清文字、大白话与实景原理！
   ========================================================================== */

window.DIAGRAMS_DATA = [
  // ========================================================================
  // 第 1 章 · 图 1-1：勘查三阶段（普查→详查→勘探）真实三维立体演进图
  // ========================================================================
  {
    id: 'fig-ch1-stages',
    chapter: 'ch1',
    highlightId: 'hl-1-5',
    kind: 'photo-art',
    title: '图 1-1 · 勘查三阶段（普查 → 详查 → 勘探）工程密度由稀到密三维实景演进图',
    source: '第1章 2.pdf · P54-59（GB/T 17766-2020）',
    caption: '一眼看懂三阶段递进：左（普查）地表探槽+稀疏钻孔探矿苗，只出「推断资源量」；中（详查）系统钻孔均匀控矿体，出「推断+控制资源量（做预可研可估可信储量）」；右（勘探）加密钻网+竖井平巷全面摸透准备建矿，出「探明资源量+可信/证实储量」。',
    svg: `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <marker id="f1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,1.5 L8,5 L0,8.5 Z" fill="#2563EB"/>
        </marker>
        <filter id="f1-sh" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.10"/>
        </filter>
      </defs>
      <rect width="960" height="540" fill="#FFFFFF" rx="8"/>
      <image href="assets/diagrams/ch1-stages.jpg" x="0" y="10" width="960" height="520" preserveAspectRatio="xMidYMid meet"/>

      <!-- 顶部三阶段标题胶囊（精准悬于三个立体块体上方纯白留白区） -->
      <g filter="url(#f1-sh)">
        <rect x="44" y="18" width="256" height="50" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>
        <text x="172" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="#1E40AF">① 普查阶段 · 稀疏工程探路</text>
        <text x="172" y="59" text-anchor="middle" font-size="11.5" fill="#475569">初步查明地质/选冶 · 概略研究</text>
      </g>

      <line x1="306" y1="43" x2="344" y2="43" stroke="#2563EB" stroke-width="2.2" marker-end="url(#f1-arr)"/>

      <g filter="url(#f1-sh)">
        <rect x="352" y="18" width="256" height="50" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>
        <text x="480" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="#92400E">② 详查阶段 · 系统网度控矿</text>
        <text x="480" y="59" text-anchor="middle" font-size="11.5" fill="#475569">基本查明条件 · 概略/预可研</text>
      </g>

      <line x1="614" y1="43" x2="652" y2="43" stroke="#2563EB" stroke-width="2.2" marker-end="url(#f1-arr)"/>

      <g filter="url(#f1-sh)">
        <rect x="660" y="18" width="256" height="50" rx="10" fill="#DCFCE7" stroke="#059669" stroke-width="1.6"/>
        <text x="788" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="#065F46">③ 勘探阶段 · 加密钻探+坑道</text>
        <text x="788" y="59" text-anchor="middle" font-size="11.5" fill="#475569">详细查明全部条件 · 预可研/可研</text>
      </g>

      <!-- 底部三阶段成果胶囊（坐落在三个立体块体下方白边区） -->
      <rect x="44" y="484" width="256" height="38" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="172" y="508" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1E40AF">成果：推断资源量（不出储量）</text>

      <rect x="352" y="484" width="256" height="38" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="480" y="508" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400E">成果：推断+控制（可估可信储量）</text>

      <rect x="660" y="484" width="256" height="38" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="788" y="508" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065F46">成果：探明/控制/推断 + 证实/可信</text>
    </svg>`
  },

  // ========================================================================
  // 第 1 章 · 图 1-2：GB/T 17766-2020 资源量↔储量动态转换与 1999 新旧对照
  // ========================================================================
  {
    id: 'fig-ch1-reserves',
    chapter: 'ch1',
    highlightId: 'hl-1-7',
    kind: 'svg',
    title: '图 1-2 · GB/T 17766-2020 资源量 ↔ 储量动态转换与 1999 旧编码对照图',
    source: '第1章 3b.pdf · P16-26（课后大作业 1 必背图）',
    caption: '牢记三条铁律：① 推断资源量绝不可直接转储量；② 探明资源量在转换因素存在不确定性时走橙色虚线降级转「可信储量」；③ 1999 版所有带 b 的基础储量（111b/121b/122b/2M）在新标准中全部归入「矿产资源量」！',
    svg: `<svg viewBox="0 0 880 285" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <marker id="f12-arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,1.5 L8,5 L0,8.5 Z" fill="var(--svg-muted)"/>
        </marker>
        <marker id="f12-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,1.5 L8,5 L0,8.5 Z" fill="var(--svg-green)"/>
        </marker>
        <marker id="f12-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,1.5 L8,5 L0,8.5 Z" fill="var(--svg-amber)"/>
        </marker>
      </defs>
      <rect width="880" height="285" fill="var(--svg-bg)" rx="8"/>

      <!-- 地质可靠度纵轴 -->
      <line x1="42" y1="30" x2="42" y2="230" stroke="var(--svg-stroke-strong)" stroke-width="2" marker-end="url(#f12-arr-m)"/>
      <text x="26" y="130" font-size="11.5" font-weight="700" fill="var(--svg-muted)" transform="rotate(-90 26 130)" text-anchor="middle">地质可靠程度由低到高</text>

      <!-- 1999 旧分类列 -->
      <rect x="64" y="22" width="194" height="54" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <text x="161" y="43" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-muted)">1999 旧资源量</text>
      <text x="161" y="63" text-anchor="middle" font-size="12" font-family="var(--font-mono)" fill="var(--svg-text)">333</text>

      <rect x="64" y="96" width="194" height="56" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <text x="161" y="117" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-muted)">1999 基础储量/资源量</text>
      <text x="161" y="138" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)" fill="var(--svg-text)">122b · 2M22 · 2S22 · 332</text>

      <rect x="64" y="172" width="194" height="58" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <text x="161" y="193" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-muted)">1999 基础储量/资源量</text>
      <text x="161" y="214" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--svg-text)">111b·121b·2M11·2M21·331</text>

      <!-- 箭头 旧→新资源量 -->
      <line x1="258" y1="49" x2="296" y2="49" stroke="var(--svg-muted)" stroke-width="1.6" marker-end="url(#f12-arr-m)"/>
      <line x1="258" y1="124" x2="296" y2="124" stroke="var(--svg-muted)" stroke-width="1.6" marker-end="url(#f12-arr-m)"/>
      <line x1="258" y1="201" x2="296" y2="201" stroke="var(--svg-muted)" stroke-width="1.6" marker-end="url(#f12-arr-m)"/>

      <!-- 2020 新资源量列 -->
      <rect x="300" y="22" width="174" height="54" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
      <text x="387" y="45" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--svg-blue)">推断资源量</text>
      <text x="387" y="65" text-anchor="middle" font-size="11" fill="var(--svg-muted)">可靠度低（仅概略研究）</text>

      <rect x="300" y="96" width="174" height="56" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
      <text x="387" y="120" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--svg-blue)">控制资源量</text>
      <text x="387" y="140" text-anchor="middle" font-size="11" fill="var(--svg-muted)">可靠度较高</text>

      <rect x="300" y="172" width="174" height="58" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="387" y="196" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--svg-blue)">探明资源量</text>
      <text x="387" y="217" text-anchor="middle" font-size="11" fill="var(--svg-muted)">可靠度高</text>

      <!-- 禁止直接转换提示 -->
      <rect x="502" y="26" width="154" height="44" rx="8" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-dasharray="4 3"/>
      <text x="579" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-red)">✕ 不可直接转储量</text>
      <text x="579" y="62" text-anchor="middle" font-size="10.5" fill="var(--svg-red)">须加密升级为控制/探明</text>

      <!-- 双向转换箭与虚线降级箭 -->
      <line x1="476" y1="120" x2="672" y2="120" stroke="var(--svg-green)" stroke-width="2.2" marker-end="url(#f12-arr-g)"/>
      <line x1="672" y1="130" x2="479" y2="130" stroke="var(--svg-muted)" stroke-width="1.3" stroke-dasharray="3 3" marker-end="url(#f12-arr-m)"/>

      <line x1="476" y1="198" x2="672" y2="198" stroke="var(--svg-green)" stroke-width="2.2" marker-end="url(#f12-arr-g)"/>
      <line x1="672" y1="208" x2="479" y2="208" stroke="var(--svg-muted)" stroke-width="1.3" stroke-dasharray="3 3" marker-end="url(#f12-arr-m)"/>

      <path d="M476,184 C545,180 605,146 672,138" fill="none" stroke="var(--svg-amber)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#f12-arr-a)"/>

      <rect x="498" y="84" width="162" height="25" rx="12" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="579" y="101" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">预可研/可研 + 9大转换因素</text>
      <text x="579" y="168" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-amber)">转换因素存疑→虚线降级</text>

      <!-- 2020 新储量列 -->
      <rect x="678" y="96" width="180" height="56" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6"/>
      <text x="768" y="120" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--svg-green)">可信储量</text>
      <text x="768" y="140" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--svg-text)">旧对应: 122 (+降级121)</text>

      <rect x="678" y="172" width="180" height="58" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="768" y="196" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--svg-green)">证实储量</text>
      <text x="768" y="217" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--svg-text)">旧对应: 111 · 121</text>

      <text x="440" y="264" text-anchor="middle" font-size="11.2" fill="var(--svg-muted)">9 大转换因素 = 采矿 · 选冶 · 基础设施 · 经济 · 市场 · 法律 · 环境 · 社区 · 政策（条件恶化时储量可逆转回资源量）</text>
    </svg>`
  },

  // ========================================================================
  // 第 2 章 · 图 2-1：Ⅰ/Ⅱ/Ⅲ 勘查类型真实 3D 地质块体对比 + DZ/T 0214 权重标尺
  // ========================================================================
  {
    id: 'fig-ch2-types',
    chapter: 'ch2',
    highlightId: 'hl-2-5',
    kind: 'photo-art',
    title: '图 2-1 · 固体矿产 Ⅰ / Ⅱ / Ⅲ 勘查类型真实三维地质体对比与 DZ/T 0214 五因素权重',
    source: '第2章 1b.pdf · P12-29（DZ/T 0214-2020 表A.1）',
    caption: '看立体块体秒记“分数越高越简单”：左块Ⅰ类（2.5~3.0）厚大连续层状只需3口稀钻；中块Ⅱ类（1.7~2.4）波状膨胀狭缩+单条断层错动需中等钻网；右块Ⅲ类（0~1.6）碎成断续小透镜和分支细脉且多条断层切割，必须加密打钻并辅以坑探！',
    svg: `<svg viewBox="0 0 960 620" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <filter id="f2-sh" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.09"/>
        </filter>
      </defs>
      <rect width="960" height="620" fill="#FFFFFF" rx="8"/>
      <!-- 真实3D块体地质插画（原始1344x756 -> 960x540，置于 y=-18..522 让上下留白最紧凑） -->
      <image href="assets/diagrams/ch2-types.jpg" x="0" y="-12" width="960" height="520" preserveAspectRatio="xMidYMid meet"/>

      <!-- 顶部三类型精准标题胶囊 -->
      <g filter="url(#f2-sh)">
        <rect x="40" y="14" width="268" height="52" rx="10" fill="#DCFCE7" stroke="#059669" stroke-width="1.6"/>
        <text x="174" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#065F46">第Ⅰ类 · 简单（系数和 2.5~3.0）</text>
        <text x="174" y="55" text-anchor="middle" font-size="11.2" fill="#334155">厚大连续层状 · 稀疏网度（例铁400×200~400m）</text>

        <rect x="346" y="14" width="268" height="52" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>
        <text x="480" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#1E40AF">第Ⅱ类 · 中等（系数和 1.7~2.4）</text>
        <text x="480" y="55" text-anchor="middle" font-size="11.2" fill="#334155">波状起伏+局部断层错动 · 中等钻网</text>

        <rect x="652" y="14" width="268" height="52" rx="10" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.6"/>
        <text x="786" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#991B1B">第Ⅲ类 · 复杂（系数和 0~1.6）</text>
        <text x="786" y="55" text-anchor="middle" font-size="11.2" fill="#334155">断续透镜/分支细脉+多断层 · 密钻+坑探</text>
      </g>

      <!-- 底部 DZ/T 0214 五因素权重堆积条 -->
      <text x="32" y="486" font-size="13" font-weight="700" fill="#1E293B">DZ/T 0214-2020 勘查类型五因素权重标尺（满分 3.0 · 权重口诀：3 - 2 - 2 - 2 - 1）</text>
      <!-- 总宽 896px (x=32..928): 30%=268, 20%=177, 20%=177, 20%=177, 10%=89 -->
      <rect x="32" y="498" width="266" height="44" rx="7" fill="#2563EB"/>
      <text x="165" y="518" text-anchor="middle" font-size="12.5" font-weight="700" fill="#FFFFFF">① 矿体规模 · 30%</text>
      <text x="165" y="535" text-anchor="middle" font-size="10.8" fill="#DBEAFE">大0.9 / 中0.4~0.8 / 小0.1~0.3</text>

      <rect x="302" y="498" width="175" height="44" rx="7" fill="#059669"/>
      <text x="389" y="518" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">② 形态 · 20%</text>
      <text x="389" y="535" text-anchor="middle" font-size="10.5" fill="#D1FAE5">简0.6 / 中0.3~0.5 / 复0.1~0.2</text>

      <rect x="481" y="498" width="175" height="44" rx="7" fill="#D97706"/>
      <text x="568" y="518" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">③ 厚度 · 20%</text>
      <text x="568" y="535" text-anchor="middle" font-size="10.5" fill="#FEF3C7">稳0.6 / 较0.3~0.5 / 不0.1~0.2</text>

      <rect x="660" y="498" width="175" height="44" rx="7" fill="#7C3AED"/>
      <text x="747" y="518" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">④ 组分均匀 · 20%</text>
      <text x="747" y="535" text-anchor="middle" font-size="10.5" fill="#EDE9FE">匀0.6 / 较0.3~0.5 / 不0.1~0.2</text>

      <rect x="839" y="498" width="89" height="44" rx="7" fill="#DC2626"/>
      <text x="883" y="518" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">⑤ 构造10%</text>
      <text x="883" y="535" text-anchor="middle" font-size="10" fill="#FEE2E2">0.3 / 0.2 / 0.1</text>

      <rect x="32" y="556" width="896" height="46" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
      <text x="480" y="576" text-anchor="middle" font-size="12" font-weight="700" fill="#1E293B">切记别背反：系数和越高越简单！  Ⅲ类(复杂) 0~1.6  ｜  Ⅱ类(中等) 1.7~2.4  ｜  Ⅰ类(简单) 2.5~3.0</text>
      <text x="480" y="594" text-anchor="middle" font-size="11" fill="#64748B">过渡型：2.3~2.6 考虑 Ⅰ-Ⅱ 过渡；1.5~1.8 考虑 Ⅱ-Ⅲ 过渡；同一矿床不同矿体允许划定不同类型（主矿体 60% 原则）</text>
    </svg>`
  },

  // ========================================================================
  // 第 3 章 · 图 3-1：重砂机械分散晕（山坡立体剖面）与水系逆流汇合口追索图
  // ========================================================================
  {
    id: 'fig-ch3-placer',
    chapter: 'ch3',
    highlightId: 'hl-3-2',
    kind: 'svg',
    title: '图 3-1 · 重砂机械分散晕（山坡残坡积实景剖面）与水系逆流汇合口追索图',
    source: '第3章 1.pdf（重砂测量法）',
    caption: '牢记重砂找矿两大精髓：① 目的矿物必须“比重大 + 化学稳定耐磨”（金、锡、钨、金刚石等，易氧化硫化物不适用）；② 水系逆流追索每次遇支流汇合口都在【汇合口上游】分别取样，追踪至重砂突然消失且颗粒棱角分明处，立即上两侧山坡找原生矿！',
    svg: `<svg viewBox="0 0 920 420" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <linearGradient id="f31-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#EFF6FF"/><stop offset="100%" stop-color="#FFFFFF"/>
        </linearGradient>
        <linearGradient id="f31-rock1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D6CFC4"/><stop offset="100%" stop-color="#B9B1A5"/>
        </linearGradient>
        <linearGradient id="f31-rock2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#A8A29E"/><stop offset="100%" stop-color="#78716C"/>
        </linearGradient>
        <linearGradient id="f31-vein" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#DC2626"/><stop offset="50%" stop-color="#D97706"/><stop offset="100%" stop-color="#991B1B"/>
        </linearGradient>
        <linearGradient id="f31-halo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.72"/><stop offset="100%" stop-color="#FDE68A" stop-opacity="0.35"/>
        </linearGradient>
        <linearGradient id="f31-water" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#2563EB"/>
        </linearGradient>
        <marker id="f31-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,1.5 L8,5 L0,8.5 Z" fill="#2563EB"/>
        </marker>
        <marker id="f31-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,1.5 L8,5 L0,8.5 Z" fill="#DC2626"/>
        </marker>
      </defs>
      <rect width="920" height="420" fill="#FFFFFF" rx="8"/>

      <!-- 左侧立体山坡地层剖面 -->
      <rect x="18" y="18" width="434" height="384" rx="10" fill="url(#f31-sky)" stroke="#CBD5E1"/>
      <text x="34" y="42" font-size="13.5" font-weight="700" fill="#1E293B">A. 山坡风化立体剖面：原生矿 → 残坡积分散晕 → 河谷分散流</text>

      <!-- 山坡草坡轮廓线 -->
      <path d="M30,132 Q95,94 156,124 Q242,174 338,266 L436,274 L436,348 L30,348 Z" fill="url(#f31-rock1)" stroke="#78716C" stroke-width="1.2"/>
      <!-- 深层灰岩基岩层理 -->
      <path d="M30,248 Q165,232 295,274 L436,294 L436,348 L30,348 Z" fill="url(#f31-rock2)" opacity="0.65"/>
      <path d="M30,192 Q155,176 260,224" fill="none" stroke="#78716C" stroke-width="1" stroke-dasharray="6 4" opacity="0.6"/>
      <path d="M30,288 Q195,274 436,312" fill="none" stroke="#57534E" stroke-width="1" stroke-dasharray="6 4" opacity="0.5"/>
      <!-- 绿色山坡表层植被带 -->
      <path d="M30,132 Q95,94 156,124 Q242,174 338,266" fill="none" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>

      <!-- 原生矿体露头（具金属矿脉质感） -->
      <path d="M104,111 L136,118 L86,348 L54,348 Z" fill="url(#f31-vein)" stroke="#7F1D1D" stroke-width="1.8"/>
      <text x="95" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF" transform="rotate(-78 95 232)">原生矿体露头</text>

      <!-- 残积 + 坡积机械分散晕（顺坡由粗变细展宽） -->
      <path d="M92,107 Q128,94 162,126 Q256,184 348,266 L332,280 Q240,204 146,140 Q114,122 90,122 Z" fill="url(#f31-halo)" stroke="#D97706" stroke-width="1.2"/>

      <!-- 河谷冲积水体与河床砂砾 -->
      <path d="M336,266 Q388,292 436,272 L436,296 L336,296 Z" fill="#FDE68A" opacity="0.65"/>
      <path d="M342,268 Q388,285 436,272 L436,282 Q388,292 342,276 Z" fill="url(#f31-water)"/>
      <text x="392" y="260" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1D4ED8">河谷冲积层</text>

      <!-- 真实重砂颗粒演变（棱角大晶粒 → 半滚圆 → 细小滚圆颗粒） -->
      <g fill="#B45309" stroke="#FEF08A" stroke-width="0.8">
        <polygon points="122,112 130,108 131,118 121,119"/>
        <polygon points="154,132 162,129 160,138"/>
        <polygon points="196,162 203,160 202,167 195,168"/>
        <circle cx="242" cy="196" r="4"/>
        <circle cx="284" cy="230" r="3.4"/>
        <circle cx="322" cy="260" r="2.8"/>
        <circle cx="364" cy="283" r="2.4" fill="#D97706"/>
        <circle cx="394" cy="285" r="2.1" fill="#D97706"/>
        <circle cx="418" cy="283" r="1.9" fill="#D97706"/>
      </g>

      <!-- 清晰引线标注（置于纯白天空间，零遮挡） -->
      <line x1="132" y1="104" x2="178" y2="76" stroke="#475569" stroke-width="1.2"/>
      <rect x="180" y="62" width="180" height="24" rx="6" fill="#FEF3C7" stroke="#D97706"/>
      <text x="270" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">残积分散晕（粗粒 · 棱角尖锐）</text>

      <line x1="252" y1="194" x2="288" y2="148" stroke="#475569" stroke-width="1.2"/>
      <rect x="274" y="122" width="154" height="36" rx="6" fill="#FFFBEB" stroke="#F59E0B"/>
      <text x="351" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#B45309">坡积机械分散晕</text>
      <text x="351" y="152" text-anchor="middle" font-size="10.2" fill="#64748B">重力搬运顺坡展宽变细</text>

      <rect x="328" y="302" width="114" height="36" rx="6" fill="#EFF6FF" stroke="#3B82F6"/>
      <text x="385" y="318" text-anchor="middle" font-size="11" font-weight="700" fill="#1D4ED8">冲积机械分散流</text>
      <text x="385" y="332" text-anchor="middle" font-size="10" fill="#475569">细粒 · 磨圆度高</text>

      <rect x="30" y="360" width="408" height="30" rx="7" fill="#EFF6FF" stroke="#BFDBFE"/>
      <text x="234" y="379" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E40AF">找矿铁律：越近原生矿 → 重砂含量越高 · 颗粒越粗 · 棱角越尖！</text>

      <!-- 右侧：河谷水系俯视逆流追索实景图 -->
      <rect x="468" y="18" width="434" height="384" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="484" y="42" font-size="13.5" font-weight="700" fill="#1E293B">B. 水域法（河流重砂法）逆流汇合口逐级追索</text>

      <!-- 山脊等高线装饰背景 -->
      <path d="M490,95 Q555,70 610,108 M760,72 Q835,62 880,105 M500,295 Q560,275 590,328" fill="none" stroke="#E2E8F0" stroke-width="1.5" stroke-dasharray="4 4"/>

      <!-- 真实感蓝水系干流与支流 -->
      <path d="M645,78 C652,135 636,194 648,258 C654,296 644,332 638,354" fill="none" stroke="#60A5FA" stroke-width="7" stroke-linecap="round" opacity="0.5"/>
      <path d="M645,78 C652,135 636,194 648,258 C654,296 644,332 638,354" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-linecap="round"/>
      <!-- 东含矿支流 -->
      <path d="M812,120 C772,148 712,178 644,204" fill="none" stroke="#60A5FA" stroke-width="5.5" stroke-linecap="round" opacity="0.5"/>
      <path d="M812,120 C772,148 712,178 644,204" fill="none" stroke="#2563EB" stroke-width="2.2"/>
      <!-- 西无矿支流 -->
      <path d="M498,162 C542,190 594,224 646,256" fill="none" stroke="#93C5FD" stroke-width="4.5" stroke-linecap="round" opacity="0.55"/>
      <path d="M498,162 C542,190 594,224 646,256" fill="none" stroke="#3B82F6" stroke-width="1.8"/>
      <!-- 东次级无矿支流 -->
      <path d="M838,194 C792,186 756,178 726,170" fill="none" stroke="#93C5FD" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
      <path d="M838,194 C792,186 756,178 726,170" fill="none" stroke="#3B82F6" stroke-width="1.6"/>

      <!-- 水流方向箭头（左移避开干流文字，绝不重叠！） -->
      <line x1="612" y1="296" x2="608" y2="338" stroke="#2563EB" stroke-width="1.8" marker-end="url(#f31-arr-b)"/>
      <text x="540" y="322" font-size="11" font-weight="600" fill="#2563EB">水流向下 ↓</text>

      <!-- 红色逆流追索虚线 -->
      <path d="M664,342 C670,292 666,246 668,214 C708,196 746,172 780,148" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="6 3" marker-end="url(#f31-arr-r)"/>
      <text x="724" y="254" font-size="11.5" font-weight="700" fill="#DC2626">逆流追索方向 ↑</text>

      <!-- 采样点 1~5（全部清晰留白零重叠） -->
      <circle cx="644" cy="322" r="6.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>
      <text x="662" y="326" font-size="11" font-weight="700" fill="#1E293B">① 下游发现重砂异常</text>

      <circle cx="598" cy="226" r="6.5" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
      <text x="506" y="224" font-size="10.8" fill="#64748B">②a 西支(无)</text>
      <circle cx="645" cy="230" r="6.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>
      <text x="662" y="234" font-size="11" font-weight="700" fill="#1E293B">②b 干流(有)</text>

      <circle cx="646" cy="170" r="6.5" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
      <text x="550" y="168" font-size="10.8" fill="#64748B">③a 干流(无)</text>
      <circle cx="688" cy="186" r="6.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>
      <text x="702" y="212" font-size="11" font-weight="700" fill="#1E293B">③b 东支(有)</text>

      <circle cx="766" cy="180" r="6.5" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
      <text x="780" y="205" font-size="10.5" fill="#64748B">④a 南岔(无)</text>
      <circle cx="758" cy="152" r="6.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>
      <text x="664" y="134" font-size="11" font-weight="700" fill="#DC2626">④b 强异常</text>

      <circle cx="802" cy="126" r="6.5" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
      <text x="812" y="142" font-size="11" font-weight="700" fill="#64748B">⑤ 突然消失!</text>

      <!-- 原生矿目标椭圆 -->
      <ellipse cx="776" cy="84" rx="58" ry="20" fill="#FEE2E2" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="776" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991B1B">上坡锁定原生矿!</text>
      <line x1="776" y1="104" x2="778" y2="136" stroke="#DC2626" stroke-width="1.6"/>

      <!-- 底部图例 -->
      <rect x="484" y="360" width="402" height="30" rx="7" fill="#FFFFFF" stroke="#CBD5E1"/>
      <circle cx="504" cy="375" r="5" fill="#DC2626"/>
      <text x="516" y="379" font-size="11" fill="#1E293B">有重砂异常</text>
      <circle cx="592" cy="375" r="5" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
      <text x="604" y="379" font-size="11" fill="#1E293B">无异常</text>
      <text x="664" y="379" font-size="11" font-weight="700" fill="#2563EB">铁律：每次在汇合口上游采样</text>
    </svg>`
  },

  // ========================================================================
  // 第 3 章 · 图 3-2：地表与地下十大探矿工程真实山体剖面图（Nano Banana 博物馆级实景）
  // ========================================================================
  {
    id: 'fig-ch3-engineering',
    chapter: 'ch3',
    highlightId: 'hl-3-7',
    kind: 'photo-art',
    title: '图 3-2 · 地表轻型工程、地下重型坑探系统与斜钻探真实山体剖面图',
    source: '第3章 3.pdf（探矿工程法）',
    caption: '一张实景图记牢十大工程位置与铁律：① 浮土 <3m 挖探槽（入基岩0.3~0.5m），3~20m 挖浅井；② 当地侵蚀基准面以上打平硐（通地表、自流排水最省钱）；③ 基准面以下竖井必须布在【下盘稳固围岩】防压矿塌陷，再掘石门连矿体；④ 斜钻孔从上盘大角度（近垂直）穿切深部矿体！',
    svg: `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <filter id="f32-sh" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.14"/>
        </filter>
      </defs>
      <rect width="960" height="540" fill="#FFFFFF" rx="8"/>
      <image href="assets/diagrams/ch3-engineering.jpg" x="0" y="0" width="960" height="540" preserveAspectRatio="xMidYMid meet"/>

      <!-- ① 探槽（山顶浅覆土切入矿脉） -->
      <line x1="418" y1="54" x2="418" y2="122" stroke="#1E293B" stroke-width="1.6"/>
      <circle cx="418" cy="122" r="4" fill="#D97706" stroke="#FFFFFF" stroke-width="1.5"/>
      <g filter="url(#f32-sh)">
        <rect x="282" y="16" width="272" height="38" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>
        <text x="418" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400E">① 探槽（浮土 &lt;3m · 入基岩0.3~0.5m）</text>
        <text x="418" y="49" text-anchor="middle" font-size="10.5" fill="#64748B">垂直矿体走向开挖，揭露地表界线</text>
      </g>

      <!-- ② 浅井（右上坡厚浮土竖坑） -->
      <polyline points="484,186 558,92 598,92" fill="none" stroke="#1E293B" stroke-width="1.5"/>
      <circle cx="484" cy="186" r="4" fill="#D97706" stroke="#FFFFFF" stroke-width="1.5"/>
      <g filter="url(#f32-sh)">
        <rect x="598" y="72" width="176" height="38" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
        <text x="686" y="89" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400E">② 浅井（浮土 3~20m）</text>
        <text x="686" y="104" text-anchor="middle" font-size="10.2" fill="#64748B">探槽挖不动时垂直掘进</text>
      </g>

      <!-- ③ 平硐（左上山腰木支护水平坑道） -->
      <polyline points="315,204 268,128 242,128" fill="none" stroke="#059669" stroke-width="1.6"/>
      <circle cx="315" cy="204" r="4" fill="#059669" stroke="#FFFFFF" stroke-width="1.5"/>
      <g filter="url(#f32-sh)">
        <rect x="34" y="96" width="212" height="44" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="1.6"/>
        <text x="140" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065F46">③ 平硐（侵蚀基准面以上）</text>
        <text x="140" y="131" text-anchor="middle" font-size="10.5" fill="#475569">有地表出口 · 自流排水通风佳</text>
      </g>

      <!-- ④ 下盘竖井（左侧钢井架深井） -->
      <line x1="126" y1="190" x2="104" y2="190" stroke="#7C3AED" stroke-width="1.6"/>
      <circle cx="136" cy="190" r="4" fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.5"/>
      <g filter="url(#f32-sh)">
        <rect x="14" y="160" width="102" height="58" rx="8" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.6"/>
        <text x="65" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#6B21A8">④ 下盘竖井</text>
        <text x="65" y="194" text-anchor="middle" font-size="10" fill="#475569">布在下盘稳固</text>
        <text x="65" y="208" text-anchor="middle" font-size="10" fill="#475569">围岩防压矿!</text>
      </g>

      <!-- ⑤ 石门与穿脉/沿脉（底部左中） -->
      <line x1="258" y1="426" x2="258" y2="492" stroke="#7C3AED" stroke-width="1.6"/>
      <circle cx="258" cy="422" r="4" fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.5"/>
      <g filter="url(#f32-sh)">
        <rect x="74" y="492" width="320" height="36" rx="8" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>
        <text x="234" y="514" text-anchor="middle" font-size="12" font-weight="700" fill="#6B21A8">⑤ 石门（地下连竖井与矿体）→ 沿脉 / 穿脉</text>
      </g>

      <!-- ⑥ 倾斜工业矿体（底部右中） -->
      <line x1="564" y1="454" x2="564" y2="492" stroke="#DC2626" stroke-width="1.6"/>
      <circle cx="564" cy="454" r="4" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>
      <g filter="url(#f32-sh)">
        <rect x="436" y="492" width="256" height="36" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>
        <text x="564" y="514" text-anchor="middle" font-size="12" font-weight="700" fill="#991B1B">⑥ 倾斜铜矿体（左为下盘 · 右为上盘）</text>
      </g>

      <!-- ⑦ 斜钻机与深孔（右上坡两台履带钻机） -->
      <polyline points="628,194 692,150 718,150" fill="none" stroke="#2563EB" stroke-width="1.6"/>
      <circle cx="628" cy="194" r="4" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.5"/>
      <g filter="url(#f32-sh)">
        <rect x="718" y="130" width="224" height="44" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>
        <text x="830" y="148" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1E40AF">⑦ 斜钻孔（主力深部探矿）</text>
        <text x="830" y="165" text-anchor="middle" font-size="10.5" fill="#475569">上盘大角度（≥45°）穿切矿体</text>
      </g>

      <!-- ⑧ 河谷侵蚀基准面（右侧河谷） -->
      <line x1="816" y1="306" x2="848" y2="256" stroke="#0284C7" stroke-width="1.6"/>
      <circle cx="814" cy="308" r="4" fill="#0284C7" stroke="#FFFFFF" stroke-width="1.5"/>
      <g filter="url(#f32-sh)">
        <rect x="762" y="218" width="184" height="38" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
        <text x="854" y="235" text-anchor="middle" font-size="12" font-weight="700" fill="#0369A1">⑧ 当地侵蚀基准面</text>
        <text x="854" y="250" text-anchor="middle" font-size="10.2" fill="#475569">以上用平硐 · 以下用竖井</text>
      </g>
    </svg>`
  },

  // ========================================================================
  // 第 4 章 · 图 4-1：地质异常“体-面-线-点”四级控矿与攻深找盲三维立体块体图
  // ========================================================================
  {
    id: 'fig-ch4-prediction',
    chapter: 'ch4',
    highlightId: 'hl-4-2',
    kind: 'svg',
    title: '图 4-1 · 地质异常“体-面-线-点”四级控矿与“攻深找盲”三维地质块体模型',
    source: '第4章 1~2.pdf（地质异常致矿理论与三联式成矿预测）',
    caption: '立体直观理解“求异理论”：找深部盲矿就是一层层剥洋葱——先找①体异常（深部成矿花岗岩体）→ 锁定②面异常（岩体顶部接触蚀变带）→ 追踪③线异常（两条交汇深大断裂）→ 精准钻探验证④点异常（构造交汇处的深部富盲矿体）！',
    svg: `<svg viewBox="0 0 920 430" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <linearGradient id="f41-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#BBF7D0"/><stop offset="100%" stop-color="#86EFAC"/>
        </linearGradient>
        <linearGradient id="f41-sed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#CBD5E1"/>
        </linearGradient>
        <linearGradient id="f41-granite" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FBCFE8"/><stop offset="100%" stop-color="#F472B6" stop-opacity="0.55"/>
        </linearGradient>
        <linearGradient id="f41-halo" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#34D399" stop-opacity="0.65"/><stop offset="50%" stop-color="#FBBF24" stop-opacity="0.55"/><stop offset="100%" stop-color="#34D399" stop-opacity="0.65"/>
        </linearGradient>
        <radialGradient id="f41-ore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FEF08A"/><stop offset="45%" stop-color="#F97316"/><stop offset="100%" stop-color="#DC2626"/>
        </radialGradient>
        <pattern id="f41-speck" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M3,4 L5,4 M4,3 L4,5 M10,10 L12,10 M11,9 L11,11" stroke="#BE185D" stroke-width="0.9" opacity="0.45"/>
        </pattern>
      </defs>
      <rect width="920" height="430" fill="#FFFFFF" rx="8"/>

      <!-- 3D 透视地质块体（左半主图 x=30..570） -->
      <!-- 地表绿色顶面 -->
      <polygon points="48,118 228,54 552,54 398,118" fill="url(#f41-top)" stroke="#16A34A" stroke-width="1.5"/>
      <!-- 前剖面（沉积盖层） -->
      <polygon points="48,118 398,118 398,376 48,376" fill="url(#f41-sed)" stroke="#64748B" stroke-width="1.5"/>
      <!-- 右侧面（透视深度） -->
      <polygon points="398,118 552,54 552,308 398,376" fill="#CBD5E1" stroke="#64748B" stroke-width="1.5"/>
      <!-- 地层层理线 -->
      <line x1="48" y1="176" x2="398" y2="176" stroke="#94A3B8" stroke-dasharray="6 4"/>
      <line x1="398" y1="176" x2="552" y2="112" stroke="#94A3B8" stroke-dasharray="6 4"/>
      <line x1="48" y1="234" x2="398" y2="234" stroke="#94A3B8" stroke-dasharray="6 4"/>

      <!-- ① 体异常：深部隐伏花岗岩岩体穹隆 -->
      <path d="M64,376 Q142,248 258,256 Q348,262 398,326 L398,376 Z" fill="url(#f41-granite)" stroke="#BE185D" stroke-width="1.6"/>
      <path d="M64,376 Q142,248 258,256 Q348,262 398,326 L398,376 Z" fill="url(#f41-speck)"/>
      <path d="M398,326 Q476,272 552,242 L552,308 L398,376 Z" fill="#F9A8D4" opacity="0.55" stroke="#BE185D" stroke-width="1.2"/>
      <text x="194" y="346" text-anchor="middle" font-size="12" font-weight="700" fill="#9D174D">① 体异常：深部成矿岩体</text>

      <!-- ② 面异常：岩体顶部接触蚀变带 -->
      <path d="M84,316 Q168,216 270,226 Q344,234 398,292 L398,326 Q348,262 258,256 Q160,248 84,344 Z" fill="url(#f41-halo)" stroke="#059669" stroke-width="1.5"/>
      <rect x="64" y="236" width="126" height="22" rx="5" fill="#ECFDF5" fill-opacity="0.94" stroke="#059669" stroke-width="1"/>
      <text x="127" y="251" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">② 面异常(蚀变带)</text>

      <!-- ③ 线异常：两条交叉深大控矿断裂 -->
      <line x1="128" y1="118" x2="352" y2="376" stroke="#B45309" stroke-width="3.2" stroke-dasharray="8 4"/>
      <line x1="348" y1="118" x2="178" y2="376" stroke="#B45309" stroke-width="3.2" stroke-dasharray="8 4"/>
      <!-- 地表断裂迹线 -->
      <line x1="128" y1="118" x2="294" y2="54" stroke="#B45309" stroke-width="2" stroke-dasharray="5 3"/>
      <line x1="348" y1="118" x2="492" y2="54" stroke="#B45309" stroke-width="2" stroke-dasharray="5 3"/>

      <!-- 浅部老矿坑（已知浅矿） -->
      <path d="M104,118 L120,140 L146,140 L158,118 Z" fill="#F59E0B" opacity="0.6" stroke="#92400E" stroke-width="1.5"/>
      <text x="132" y="102" text-anchor="middle" font-size="10.8" font-weight="700" fill="#92400E">浅部已知矿</text>

      <!-- 深部验证钻机（先绘钻孔使其穿入盲矿体而不遮挡文字） -->
      <line x1="252" y1="88" x2="252" y2="296" stroke="#2563EB" stroke-width="2.4"/>
      <line x1="286" y1="92" x2="274" y2="294" stroke="#2563EB" stroke-width="2.2"/>
      <!-- 钻塔小图标 -->
      <polygon points="244,88 252,64 260,88" fill="#EFF6FF" stroke="#1E40AF" stroke-width="1.6"/>
      <polygon points="278,92 286,68 294,92" fill="#EFF6FF" stroke="#1E40AF" stroke-width="1.6"/>
      <rect x="200" y="20" width="168" height="26" rx="13" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.4"/>
      <text x="284" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E40AF">钻探验证 · 攻深找盲!</text>

      <!-- ④ 点异常：深部断裂交汇盲矿体（后绘，文字清晰锐利） -->
      <ellipse cx="264" cy="266" rx="52" ry="22" transform="rotate(-12 264 266)" fill="url(#f41-ore)" stroke="#7F1D1D" stroke-width="2"/>
      <text x="264" y="270" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">④ 深部盲矿体</text>

      <!-- 右侧结构化图解：四级地质异常 + 三联式 -->
      <rect x="578" y="22" width="322" height="384" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="596" y="48" font-size="13.5" font-weight="700" fill="#1E293B">地质异常由大到小逐级锁矿</text>

      <rect x="596" y="64" width="286" height="48" rx="8" fill="#FDF2F8" stroke="#EC4899"/>
      <text x="610" y="84" font-size="12" font-weight="700" fill="#9D174D">① 体异常（区域大背景）</text>
      <text x="610" y="102" font-size="11" fill="#475569">深部岩浆侵入体、成矿带、矿集区</text>

      <rect x="596" y="122" width="286" height="48" rx="8" fill="#ECFDF5" stroke="#10B981"/>
      <text x="610" y="142" font-size="12" font-weight="700" fill="#065F46">② 面异常（有利赋矿面）</text>
      <text x="610" y="160" font-size="11" fill="#475569">岩体接触蚀变带、特定含矿地层层面</text>

      <rect x="596" y="180" width="286" height="48" rx="8" fill="#FFFBEB" stroke="#F59E0B"/>
      <text x="610" y="200" font-size="12" font-weight="700" fill="#92400E">③ 线异常（导矿/容矿线）</text>
      <text x="610" y="218" font-size="11" fill="#475569">深大控矿断裂带、背斜轴部、岩脉群</text>

      <rect x="596" y="238" width="286" height="48" rx="8" fill="#FEF2F2" stroke="#EF4444"/>
      <text x="610" y="258" font-size="12" font-weight="700" fill="#991B1B">④ 点异常（最终工业矿体）</text>
      <text x="610" y="276" font-size="11" fill="#475569">断裂交汇点 + 蚀变叠加处 = 隐伏富矿</text>

      <rect x="596" y="302" width="286" height="86" rx="10" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="1.5"/>
      <text x="739" y="324" text-anchor="middle" font-size="12.5" font-weight="700" fill="#6B21A8">赵鹏大“三联式”成矿预测</text>
      <text x="739" y="346" text-anchor="middle" font-size="12" font-weight="700" fill="#1E293B">地质异常 ＋ 成矿多样性 ＋ 矿床谱系</text>
      <text x="739" y="368" text-anchor="middle" font-size="10.4" fill="#64748B">三大理论：相似类比 · 地质异常致矿 · 地质条件组合控矿</text>
    </svg>`
  },

  // ========================================================================
  // 第 4 章 · 图 4-2：矿产预测三层次递进漏斗图（课后作业 2 核心图解）
  // ========================================================================
  {
    id: 'fig-ch4-funnel',
    chapter: 'ch4',
    highlightId: 'hl-4-4',
    kind: 'svg',
    title: '图 4-2 · 矿产预测三层次递进漏斗图（小比例尺 → 中比例尺 → 大比例尺）',
    source: '第4章 2新.pdf · P39（课后大作业 2）',
    caption: '论述题直接照着这个三层漏斗写绝不丢分：范围逐级缩小、比例尺逐级放大、精度逐级提高——成矿区带预测圈【成矿远景区】 → 矿田预测圈【找矿靶区】 → 矿床(体)预测圈【找矿地段与预测矿体】直接定钻孔！',
    svg: `<svg viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <marker id="f42-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,1.5 L8,5 L0,8.5 Z" fill="var(--svg-blue)"/>
        </marker>
      </defs>
      <rect width="860" height="300" fill="var(--svg-bg)" rx="8"/>

      <!-- 漏斗三层梯形（左侧 x=24..460）+ 右侧任务要点对照卡 -->
      <polygon points="32,24 448,24 412,96 68,96" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="1.6"/>
      <text x="240" y="51" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--svg-blue)">① 第一层次：区域预测（Ⅱ/Ⅲ级带）</text>
      <text x="240" y="72" text-anchor="middle" font-size="11.5" fill="var(--svg-text)">小比例尺（1:100万 ~ 1:50万）</text>
      <text x="240" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-blue)">产出：成矿远景区（100~500 km²，单区&lt;400）</text>

      <line x1="240" y1="98" x2="240" y2="114" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#f42-arr)"/>

      <polygon points="74,118 406,118 370,190 110,190" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="240" y="145" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--svg-amber)">② 第二层次：矿田预测（Ⅲ/Ⅳ级带）</text>
      <text x="240" y="165" text-anchor="middle" font-size="11.5" fill="var(--svg-text)">中比例尺（1:20万 ~ 1:10万）</text>
      <text x="240" y="183" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">产出：找矿靶区（30~50 km²）</text>

      <line x1="240" y1="192" x2="240" y2="208" stroke="var(--svg-blue)" stroke-width="2" marker-end="url(#f42-arr)"/>

      <polygon points="114,212 366,212 330,284 150,284" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.8"/>
      <text x="240" y="238" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--svg-red)">③ 第三层次：大比例尺预测</text>
      <text x="240" y="257" text-anchor="middle" font-size="11.2" fill="var(--svg-text)">1:5万(≤10km²) / 1:2.5万~1:1万(≤1~2km²)</text>
      <text x="240" y="275" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--svg-red)">隐伏矿体靶区 + 验证工程设计</text>

      <!-- 右侧各层核心任务对比说明 -->
      <rect x="478" y="24" width="356" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="494" y="48" font-size="12" font-weight="700" fill="var(--svg-blue)">宏观选区 · 回答“哪里可能成矿？”</text>
      <text x="494" y="68" font-size="11" fill="var(--svg-muted)">研究大地构造格架、区域成矿谱系与区域物化遥异常，</text>
      <text x="494" y="84" font-size="11" fill="var(--svg-muted)">圈定 A/B/C 级远景区，估算潜在资源量指导立项规划。</text>

      <rect x="478" y="118" width="356" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="494" y="142" font-size="12" font-weight="700" fill="var(--svg-amber)">矿田解剖 · 回答“重点去哪打普查？”</text>
      <text x="494" y="162" font-size="11" fill="var(--svg-muted)">查明控矿构造、成矿岩体、蚀变分带与地面物化异常，</text>
      <text x="494" y="178" font-size="11" fill="var(--svg-muted)">建立矿田找矿模型，优选高潜力找矿靶区。</text>

      <rect x="478" y="212" width="356" height="72" rx="8" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="494" y="236" font-size="12" font-weight="700" fill="var(--svg-red)">精确定位 · 回答“钻孔打在哪里？”</text>
      <text x="494" y="256" font-size="11" fill="var(--svg-muted)">围绕已知矿床“就矿找矿、探边摸底、攻深找盲”，</text>
      <text x="494" y="272" font-size="11" fill="var(--svg-muted)">查明侧伏规律与原生晕分带，直接指导探矿工程验证。</text>
    </svg>`
  },

  // ========================================================================
  // 第 5 章 · 图 5-1：矿体产状（倾向 vs 侧伏向）与真厚度三维透视实景图
  // ========================================================================
  {
    id: 'fig-ch5-geometry',
    chapter: 'ch5',
    highlightId: 'hl-5-1',
    kind: 'photo-art',
    title: '图 5-1 · 矿体产状（倾向 vs 侧伏向）与真厚度三维透视实景图',
    source: '第5章 1.pdf（矿体几何特征与产状要素）',
    caption: '一张透视图彻底告别“倾向”与“侧伏向”混淆：倾斜板状矿体像斜坡，顺着最大坡度往下滚水的方向是【倾向】；但里面的红铜色富矿柱斜着歪插下去，其长轴在水平面的投影才是【侧伏向】！垂直顶底板切出的最短厚度是【真厚度】，永远小于或等于水平/铅直厚度。',
    svg: `<svg viewBox="0 0 960 470" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <filter id="f51-sh" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.12"/>
        </filter>
      </defs>
      <rect width="960" height="470" fill="#FFFFFF" rx="8"/>
      <!-- 左侧真实3D透明剖切矿体块 -->
      <image href="assets/diagrams/ch5-orebody-geometry.jpg" x="12" y="10" width="440" height="450" preserveAspectRatio="xMidYMid meet"/>

      <!-- 精准中文引线标注 -->
      <g filter="url(#f51-sh)">
        <rect x="28" y="24" width="160" height="32" rx="7" fill="#FEF3C7" stroke="#D97706" stroke-width="1.4"/>
        <text x="108" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">倾斜矿体（倾角 ≈45°）</text>
      </g>
      <line x1="168" y1="56" x2="188" y2="140" stroke="#D97706" stroke-width="1.5"/>

      <g filter="url(#f51-sh)">
        <rect x="256" y="42" width="184" height="34" rx="7" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.4"/>
        <text x="348" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991B1B">富矿柱斜插长轴（侧伏向）</text>
      </g>
      <line x1="312" y1="76" x2="254" y2="196" stroke="#DC2626" stroke-width="1.5"/>

      <g filter="url(#f51-sh)">
        <rect x="22" y="392" width="168" height="36" rx="7" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.4"/>
        <text x="106" y="414" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E40AF">最大倾斜线 → 倾向</text>
      </g>
      <line x1="158" y1="392" x2="156" y2="338" stroke="#2563EB" stroke-width="1.5"/>

      <g filter="url(#f51-sh)">
        <rect x="278" y="408" width="166" height="34" rx="7" fill="#ECFDF5" stroke="#059669" stroke-width="1.4"/>
        <text x="361" y="429" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065F46">垂直切片 = 真厚度</text>
      </g>
      <line x1="340" y1="408" x2="240" y2="252" stroke="#059669" stroke-width="1.4" stroke-dasharray="4 3"/>

      <!-- 右侧知识拆解卡片 -->
      <rect x="478" y="22" width="460" height="426" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="498" y="52" font-size="14" font-weight="700" fill="#1E293B">矿体几何特征必考三组概念辨析</text>

      <!-- 卡片1：倾向 vs 侧伏向 -->
      <rect x="498" y="70" width="420" height="106" rx="9" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="514" y="94" font-size="12.5" font-weight="700" fill="#1E40AF">1. 产状易混双雄：倾向 vs 侧伏向（倾伏向）</text>
      <text x="514" y="118" font-size="11.8" fill="#334155">• <tspan font-weight="700" fill="#2563EB">倾向</tspan>：矿体最大倾斜线在水平面的投影（垂直于走向）</text>
      <text x="514" y="140" font-size="11.8" fill="#334155">• <tspan font-weight="700" fill="#DC2626">侧伏向</tspan>：矿体长轴在水平面的投影（决定深部打钻往哪偏!）</text>
      <text x="514" y="162" font-size="11" fill="#64748B">大白话：滑梯往正下斜是倾向，滑梯上歪着长的矿柱是侧伏向。</text>

      <!-- 卡片2：三种厚度关系 -->
      <rect x="498" y="190" width="420" height="118" rx="9" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="514" y="214" font-size="12.5" font-weight="700" fill="#065F46">2. 三种厚度关系（判断题必考！）</text>
      <text x="514" y="238" font-size="11.8" fill="#334155">• <tspan font-weight="700" fill="#059669">真厚度 (m真)</tspan>：垂直于顶底板的最短距离（储量估算基础）</text>
      <text x="514" y="260" font-size="11.8" fill="#334155">• <tspan font-weight="700">水平厚度</tspan> = m真 / sin α　｜　<tspan font-weight="700">铅直厚度</tspan> = m真 / cos α</text>
      <rect x="514" y="272" width="388" height="24" rx="5" fill="#ECFDF5"/>
      <text x="708" y="288" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065F46">结论：真厚度 永远 ≤ 水平厚度 和 铅直厚度！</text>

      <!-- 卡片3：三度空间基本形态 -->
      <rect x="498" y="322" width="420" height="108" rx="9" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="514" y="346" font-size="12.5" font-weight="700" fill="#92400E">3. 三度空间延伸比例三大基本形态</text>
      <text x="514" y="370" font-size="11.8" fill="#334155">• <tspan font-weight="700">等轴状</tspan>：长≈宽≈厚（矿囊、矿巢、斑岩筒状矿体）</text>
      <text x="514" y="392" font-size="11.8" fill="#334155">• <tspan font-weight="700">板状</tspan>：两向延伸大、厚度小（层状、似层状、脉状、透镜状）</text>
      <text x="514" y="414" font-size="11.8" fill="#334155">• <tspan font-weight="700">柱状</tspan>：单向极长（矿柱、矿管、筒状角砾岩矿体）</text>
    </svg>`
  },

  // ========================================================================
  // 第 5 章 · 图 5-2：课件原例 1,3,5,4,2,6,8 自然 vs 平差曲线与相依系数
  // ========================================================================
  {
    id: 'fig-ch5-smoothing',
    chapter: 'ch5',
    highlightId: 'hl-5-4',
    kind: 'svg',
    title: '图 5-2 · 自然分布曲线 vs 一次/二次三点平差曲线与相依系数（课件原例 1,3,5,4,2,6,8）',
    source: '第5章 2.pdf · P35-39（精确绘制原例坐标）',
    caption: '直接还原老师课件经典原例：原始曲线（红色虚线）有 3 个中间点严格介于左右之间（点2、点4、点6，绿圈），故 C1 = 3/5 = 0.60（局部大致相依）；经二次三点平差后（深蓝实线），随机波峰波谷完全抹平，中间 5 点全线单调递增，故 C2 = 5/5 = 1.00（总体完全相依），查表 5-4 评定为「Ⅱ类 较规则变化」！',
    svg: `<svg viewBox="0 0 860 390" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="860" height="390" fill="var(--svg-bg)" rx="8"/>
      <rect x="66" y="42" width="524" height="288" rx="6" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="66" y="28" font-size="13" font-weight="700" fill="var(--svg-text)">采样点品位序列（n=7）：原始值 vs 一次平差 vs 二次平差趋势线</text>

      <g stroke="var(--svg-stroke)" stroke-width="0.8" stroke-dasharray="3 3">
        <line x1="66" y1="298" x2="590" y2="298"/><line x1="66" y1="266" x2="590" y2="266"/>
        <line x1="66" y1="234" x2="590" y2="234"/><line x1="66" y1="202" x2="590" y2="202"/>
        <line x1="66" y1="170" x2="590" y2="170"/><line x1="66" y1="138" x2="590" y2="138"/>
        <line x1="66" y1="106" x2="590" y2="106"/><line x1="66" y1="74" x2="590" y2="74"/>
      </g>
      <g font-size="11" font-family="var(--font-mono)" fill="var(--svg-muted)" text-anchor="end">
        <text x="58" y="334">0</text><text x="58" y="302">1</text><text x="58" y="270">2</text>
        <text x="58" y="238">3</text><text x="58" y="206">4</text><text x="58" y="174">5</text>
        <text x="58" y="142">6</text><text x="58" y="110">7</text><text x="58" y="78">8</text><text x="58" y="46">9</text>
      </g>
      <text x="24" y="186" font-size="11.5" font-weight="600" fill="var(--svg-muted)" transform="rotate(-90 24 186)" text-anchor="middle">品位值 (g/t)</text>

      <g font-size="11.5" font-family="var(--font-mono)" fill="var(--svg-muted)" text-anchor="middle">
        <text x="104" y="350">点1</text><text x="179" y="350">点2</text><text x="254" y="350">点3</text>
        <text x="329" y="350">点4</text><text x="404" y="350">点5</text><text x="479" y="350">点6</text><text x="554" y="350">点7</text>
      </g>
      <text x="329" y="372" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--svg-muted)">等距采样剖面点号（只统计中间 5 点：点2 ~ 点6）</text>

      <polyline points="104,298 179,234 254,170 329,202 404,266 479,138 554,74" fill="none" stroke="var(--svg-red)" stroke-width="2" stroke-dasharray="6 4"/>
      <polyline points="104,277 179,234 254,202 329,213 404,202 479,159 554,95" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" stroke-dasharray="3 3"/>
      <polyline points="104,262 179,238 254,216 329,206 404,191 479,152 554,117" fill="none" stroke="var(--svg-blue)" stroke-width="3"/>

      <circle cx="104" cy="298" r="4.5" fill="var(--svg-red)"/>
      <circle cx="179" cy="234" r="6" fill="var(--svg-green)" stroke="#FFFFFF" stroke-width="1.5"/>
      <circle cx="254" cy="170" r="6" fill="var(--svg-red)" stroke="#FFFFFF" stroke-width="1.5"/>
      <circle cx="329" cy="202" r="6" fill="var(--svg-green)" stroke="#FFFFFF" stroke-width="1.5"/>
      <circle cx="404" cy="266" r="6" fill="var(--svg-red)" stroke="#FFFFFF" stroke-width="1.5"/>
      <circle cx="479" cy="138" r="6" fill="var(--svg-green)" stroke="#FFFFFF" stroke-width="1.5"/>
      <circle cx="554" cy="74" r="4.5" fill="var(--svg-red)"/>

      <text x="104" y="316" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--svg-red)">1</text>
      <text x="158" y="224" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-green)">3(相依✔)</text>
      <text x="254" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-red)">5(峰顶✘)</text>
      <text x="348" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-green)">4(✔)</text>
      <text x="404" y="286" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-red)">2(谷底✘)</text>
      <text x="454" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-green)">6(相依✔)</text>
      <text x="554" y="64" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--svg-red)">8</text>

      <g fill="var(--svg-blue)">
        <circle cx="104" cy="262" r="4"/><circle cx="179" cy="238" r="4"/><circle cx="254" cy="216" r="4"/>
        <circle cx="329" cy="206" r="4"/><circle cx="404" cy="191" r="4"/><circle cx="479" cy="152" r="4"/><circle cx="554" cy="117" r="4"/>
      </g>

      <rect x="610" y="42" width="228" height="288" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="626" y="66" font-size="12.5" font-weight="700" fill="var(--svg-text)">图例与实时算式</text>
      <line x1="626" y1="86" x2="656" y2="86" stroke="var(--svg-red)" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="664" y="90" font-size="11" fill="var(--svg-text)">原始自然曲线（含随机噪声）</text>
      <line x1="626" y1="108" x2="656" y2="108" stroke="var(--svg-amber)" stroke-width="2" stroke-dasharray="3 3"/>
      <text x="664" y="112" font-size="11" fill="var(--svg-text)">一次平差曲线</text>
      <line x1="626" y1="130" x2="656" y2="130" stroke="var(--svg-blue)" stroke-width="3"/>
      <text x="664" y="134" font-size="11" font-weight="700" fill="var(--svg-blue)">二次平差（总体趋势线）</text>
      <line x1="626" y1="148" x2="822" y2="148" stroke="var(--svg-stroke)"/>

      <rect x="624" y="160" width="200" height="48" rx="7" fill="var(--svg-green-soft)" stroke="var(--svg-green)"/>
      <text x="634" y="179" font-size="11.5" font-weight="700" fill="var(--svg-green)">局部相依：C1 = 3 / 5 = 0.60</text>
      <text x="634" y="198" font-size="10.5" fill="var(--svg-text)">点2,4,6 单调过渡 → 局部大致相依</text>

      <rect x="624" y="218" width="200" height="48" rx="7" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="634" y="237" font-size="11.5" font-weight="700" fill="var(--svg-blue)">总体相依：C2 = 5 / 5 = 1.00</text>
      <text x="634" y="256" font-size="10.5" fill="var(--svg-text)">二次平差一路递增 → 总体完全相依</text>

      <rect x="624" y="276" width="200" height="40" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="724" y="294" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-amber)">查表 5-4 综合评定：</text>
      <text x="724" y="310" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">Ⅱ类 · 较规则变化</text>
    </svg>`
  },

  // ========================================================================
  // 第 5 章 · 图 5-4：第5章课后经典大作业（16点河北金矿自然分布曲线 + 二次平差趋势曲线）
  // ========================================================================
  {
    id: 'fig-ch5-hw16',
    chapter: 'ch5',
    highlightId: 'hl-5-4',
    kind: 'svg',
    title: '图 5-3（作业精解）· 第5章课后大作业：河北某金矿 16 点自然分布曲线（空心圆+实线）与二次平差曲线（实心圆+虚线）',
    source: '第5章 3.pdf · P36-41（严格按老师绘图规范精确坐标绘制）',
    caption: '严格对照老师 P40 绘图步骤：① 横轴采样位置间距 5 m（0~75 m，16 点），纵轴金品位 (g/t)；② 原始品位用【空心圆 + 实线】，14 个中间点步步折返（t = 14/14 = 1.00，Cj = 0/14 = 0，局部完全不相依）；③ 二次平差品位 C2 用【实心圆 + 虚线】，滤除局部随机锯齿后呈现清晰“中间高(6.66)、两端低(2.78/3.00)”拱形趋势（仅点4、5、8为拐点，11点单调过渡，Cz = 11/14 ≈ 0.79，总体基本相依）→ 表5-4定为【Ⅲ类 明显方向性变化】！',
    svg: `<svg viewBox="0 0 920 400" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="920" height="400" fill="var(--svg-bg)" rx="8"/>
      <rect x="56" y="42" width="598" height="272" rx="6" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="56" y="26" font-size="13" font-weight="700" fill="var(--svg-text)">河北某金矿沿脉坑道 16 点金品位（间距 5 m）：自然分布曲线 vs 二次平差趋势曲线</text>

      <!-- 横向网格线 (品位 0 ~ 10 g/t，每格 1 g/t = 27px, y=314 - g*27) -->
      <g stroke="var(--svg-stroke)" stroke-width="0.7" stroke-dasharray="3 3">
        <line x1="56" y1="287" x2="654" y2="287"/><line x1="56" y1="260" x2="654" y2="260"/>
        <line x1="56" y1="233" x2="654" y2="233"/><line x1="56" y1="206" x2="654" y2="206"/>
        <line x1="56" y1="179" x2="654" y2="179"/><line x1="56" y1="152" x2="654" y2="152"/>
        <line x1="56" y1="125" x2="654" y2="125"/><line x1="56" y1="98" x2="654" y2="98"/>
        <line x1="56" y1="71" x2="654" y2="71"/>
      </g>

      <!-- 均值水平参考线 C̄ = C̄2 = 4.50 g/t (y = 192.5) -->
      <line x1="56" y1="192.5" x2="654" y2="192.5" stroke="var(--svg-green)" stroke-width="1.3" stroke-dasharray="6 4"/>
      <rect x="556" y="172" width="92" height="17" rx="4" fill="var(--svg-green-soft)"/>
      <text x="602" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-green)">均值 C̄ = 4.50</text>

      <!-- 纵轴刻度 -->
      <g font-size="10.5" font-family="var(--font-mono)" fill="var(--svg-muted)" text-anchor="end">
        <text x="49" y="318">0</text><text x="49" y="291">1</text><text x="49" y="264">2</text>
        <text x="49" y="237">3</text><text x="49" y="210">4</text><text x="49" y="183">5</text>
        <text x="49" y="156">6</text><text x="49" y="129">7</text><text x="49" y="102">8</text>
        <text x="49" y="75">9</text><text x="49" y="48">10</text>
      </g>
      <text x="18" y="178" font-size="11.5" font-weight="600" fill="var(--svg-muted)" transform="rotate(-90 18 178)" text-anchor="middle">金品位 (g/t, ×10⁻⁶)</text>

      <!-- 横轴刻度（点号 1..16 及距离 0..75m） -->
      <g font-size="10" font-family="var(--font-mono)" fill="var(--svg-text)" text-anchor="middle">
        <text x="76" y="332">1</text><text x="113" y="332">2</text><text x="150" y="332">3</text><text x="187" y="332">4</text>
        <text x="224" y="332">5</text><text x="261" y="332">6</text><text x="298" y="332">7</text><text x="335" y="332" font-weight="700" fill="var(--svg-red)">8</text>
        <text x="372" y="332">9</text><text x="409" y="332">10</text><text x="446" y="332">11</text><text x="483" y="332">12</text>
        <text x="520" y="332">13</text><text x="557" y="332">14</text><text x="594" y="332">15</text><text x="631" y="332">16</text>
      </g>
      <g font-size="9" font-family="var(--font-mono)" fill="var(--svg-muted)" text-anchor="middle">
        <text x="76" y="347">0m</text><text x="150" y="347">10m</text><text x="224" y="347">20m</text>
        <text x="298" y="347">30m</text><text x="372" y="347">40m</text><text x="446" y="347">50m</text>
        <text x="520" y="347">60m</text><text x="594" y="347">70m</text><text x="631" y="347">75m</text>
      </g>
      <text x="355" y="372" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--svg-muted)">样品编号 &amp; 沿脉坑道采样位置（间距 5 m，共 16 样，n - 2 = 14 个中间点）</text>

      <!-- 原始自然分布曲线（实线） -->
      <polyline points="76,260 113,206 150,233 187,125 224,287 261,152 298,206 335,71 372,152 409,125 446,233 483,98 520,287 557,152 594,260 631,233"
        fill="none" stroke="var(--svg-blue)" stroke-width="2"/>

      <!-- 二次平差趋势曲线 C2（虚线） -->
      <polyline points="76,238.9 113,220.8 150,211.9 187,196.8 224,206.0 261,182.0 298,167.1 335,134.2 372,143.1 409,146.1 446,176.0 483,179.0 520,206.0 557,209.0 594,230.0 631,233.0"
        fill="none" stroke="var(--svg-red)" stroke-width="2.6" stroke-dasharray="8 4"/>

      <!-- 原始自然分布点：严格空心圆 -->
      <g fill="var(--svg-surface)" stroke="var(--svg-blue)" stroke-width="2">
        <circle cx="76" cy="260" r="4.3"/><circle cx="113" cy="206" r="4.3"/><circle cx="150" cy="233" r="4.3"/><circle cx="187" cy="125" r="4.3"/>
        <circle cx="224" cy="287" r="4.3"/><circle cx="261" cy="152" r="4.3"/><circle cx="298" cy="206" r="4.3"/><circle cx="335" cy="71" r="4.8"/>
        <circle cx="372" cy="152" r="4.3"/><circle cx="409" cy="125" r="4.3"/><circle cx="446" cy="233" r="4.3"/><circle cx="483" cy="98" r="4.3"/>
        <circle cx="520" cy="287" r="4.3"/><circle cx="557" cy="152" r="4.3"/><circle cx="594" cy="260" r="4.3"/><circle cx="631" cy="233" r="4.3"/>
      </g>

      <!-- 二次平差点 C2：严格实心圆（拐点4、5、8加淡金外环突出） -->
      <g fill="var(--svg-red)">
        <circle cx="76" cy="238.9" r="3.8"/><circle cx="113" cy="220.8" r="3.8"/><circle cx="150" cy="211.9" r="3.8"/>
        <circle cx="187" cy="196.8" r="5" fill="var(--svg-amber)" stroke="var(--svg-red)" stroke-width="1.5"/>
        <circle cx="224" cy="206.0" r="5" fill="var(--svg-amber)" stroke="var(--svg-red)" stroke-width="1.5"/>
        <circle cx="261" cy="182.0" r="3.8"/><circle cx="298" cy="167.1" r="3.8"/>
        <circle cx="335" cy="134.2" r="5.5" fill="var(--svg-amber)" stroke="var(--svg-red)" stroke-width="1.8"/>
        <circle cx="372" cy="143.1" r="3.8"/><circle cx="409" cy="146.1" r="3.8"/><circle cx="446" cy="176.0" r="3.8"/>
        <circle cx="483" cy="179.0" r="3.8"/><circle cx="520" cy="206.0" r="3.8"/><circle cx="557" cy="209.0" r="3.8"/>
        <circle cx="594" cy="230.0" r="3.8"/><circle cx="631" cy="233.0" r="3.8"/>
      </g>

      <!-- 关键峰谷标注（带浅色底板，零线条遮挡） -->
      <rect x="291" y="48" width="88" height="16" rx="4" fill="var(--svg-surface)" opacity="0.92"/>
      <text x="335" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-blue)">点8 原始峰值=9</text>
      <rect x="280" y="109" width="110" height="17" rx="4" fill="var(--svg-surface)" opacity="0.94" stroke="var(--svg-red-soft)"/>
      <text x="335" y="121" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-red)">C2主峰 6.66 (拐点)</text>
      <rect x="163" y="216" width="76" height="16" rx="4" fill="var(--svg-surface)" opacity="0.94" stroke="var(--svg-amber-soft)"/>
      <text x="201" y="228" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-amber)">点4,5 小拐点</text>

      <!-- 右侧规范结论面板 -->
      <rect x="668" y="42" width="234" height="316" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="684" y="66" font-size="12.5" font-weight="700" fill="var(--svg-text)">作业绘图规范 &amp; 结论核对</text>

      <line x1="684" y1="88" x2="716" y2="88" stroke="var(--svg-blue)" stroke-width="2"/>
      <circle cx="700" cy="88" r="4" fill="var(--svg-surface)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="724" y="92" font-size="11" fill="var(--svg-text)">原始自然分布（空心圆+实线）</text>

      <line x1="684" y1="112" x2="716" y2="112" stroke="var(--svg-red)" stroke-width="2.4" stroke-dasharray="6 3"/>
      <circle cx="700" cy="112" r="4" fill="var(--svg-red)"/>
      <text x="724" y="116" font-size="11" font-weight="700" fill="var(--svg-red)">二次平差 C2（实心圆+虚线）</text>

      <circle cx="700" cy="134" r="4.5" fill="var(--svg-amber)" stroke="var(--svg-red)" stroke-width="1.3"/>
      <text x="724" y="138" font-size="10.5" fill="var(--svg-muted)">C2 拐点（点4、5、8，共3个）</text>

      <line x1="684" y1="150" x2="886" y2="150" stroke="var(--svg-stroke)"/>

      <rect x="682" y="160" width="206" height="46" rx="7" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="692" y="178" font-size="11.2" font-weight="700" fill="var(--svg-red)">变化性指数：t = 14/14 = 1.00</text>
      <text x="692" y="196" font-size="10.2" fill="var(--svg-text)">表5-2：不规则变化（步步折返）</text>

      <rect x="682" y="214" width="206" height="46" rx="7" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="692" y="232" font-size="11.2" font-weight="700" fill="var(--svg-blue)">相依：Cj=0/14=0 · Cz=11/14≈0.79</text>
      <text x="692" y="250" font-size="10.2" fill="var(--svg-text)">局部完全不相依 · 总体基本相依</text>

      <rect x="682" y="268" width="206" height="46" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="785" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-amber)">查表 5-4 综合评定：</text>
      <text x="785" y="304" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">Ⅲ类 · 明显方向性变化</text>

      <text x="785" y="336" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-green)">验算铁律：Cj + t = 0 + 1.00 = 1 ✔</text>
      <text x="785" y="351" text-anchor="middle" font-size="9.8" fill="var(--svg-muted)">Σ(Ci-C̄)²=96.00 → Σ(C2i-C̄2)²=22.29</text>
    </svg>`
  },

  // ========================================================================
  // 第 5 章 · 图 5-3：同变化系数 V(62%) 不同变化指标 J + 矿体边界模数 μk
  // ========================================================================
  {
    id: 'fig-ch5-variability',
    chapter: 'ch5',
    highlightId: 'hl-5-5',
    kind: 'svg',
    title: '图 5-3 · 同变化系数 V(62%) 不同二级差变化指标 J 对比 & 矿体边界模数 μk 原理图',
    source: '第5章 3.pdf · P10-13, P21-26',
    caption: '左图破解第 5 章最爱考陷阱：甲组(1,3,5...15)与乙组(9,3,15,5...7)均值都是 8m、变化系数 V 都是 62%，但甲组是匀速斜坡(J=0)，乙组是剧烈锯齿(J=2.33)！右图秒懂边界模数 μk=L0/Lk：等面积规则圆/矩形周长 ÷ 实际轮廓周长，越接近 1 越规整！',
    svg: `<svg viewBox="0 0 860 390" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="860" height="390" fill="var(--svg-bg)" rx="8"/>
      <rect x="20" y="20" width="428" height="350" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="36" y="44" font-size="13" font-weight="700" fill="var(--svg-text)">A. 为何引入变化指标 J？（两组均 x̄=8m, V=62%）</text>

      <line x1="64" y1="282" x2="424" y2="282" stroke="var(--svg-stroke-strong)" stroke-width="1.2"/>
      <line x1="64" y1="70" x2="64" y2="282" stroke="var(--svg-stroke-strong)" stroke-width="1.2"/>
      <line x1="64" y1="178" x2="424" y2="178" stroke="var(--svg-muted)" stroke-dasharray="4 3"/>
      <rect x="294" y="158" width="70" height="17" rx="4" fill="var(--svg-surface)" opacity="0.92"/>
      <text x="329" y="170" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-muted)">均值 x̄ = 8 m</text>

      <g font-size="10.5" font-family="var(--font-mono)" fill="var(--svg-muted)" text-anchor="end">
        <text x="58" y="286">0</text><text x="58" y="234">4</text><text x="58" y="182">8</text><text x="58" y="130">12</text><text x="58" y="78">16</text>
      </g>
      <g font-size="10.5" font-family="var(--font-mono)" fill="var(--svg-muted)" text-anchor="middle">
        <text x="72" y="298">1</text><text x="122" y="298">2</text><text x="172" y="298">3</text><text x="222" y="298">4</text>
        <text x="272" y="298">5</text><text x="322" y="298">6</text><text x="372" y="298">7</text><text x="422" y="298">8</text>
      </g>

      <polyline points="72,269 122,243 172,217 222,191 272,165 322,139 372,113 422,87" fill="none" stroke="var(--svg-blue)" stroke-width="2.8"/>
      <g fill="var(--svg-blue)"><circle cx="72" cy="269" r="3.5"/><circle cx="122" cy="243" r="3.5"/><circle cx="172" cy="217" r="3.5"/><circle cx="222" cy="191" r="3.5"/><circle cx="272" cy="165" r="3.5"/><circle cx="322" cy="139" r="3.5"/><circle cx="372" cy="113" r="3.5"/><circle cx="422" cy="87" r="3.5"/></g>
      <polyline points="72,165 122,243 172,87 222,217 272,139 322,269 372,113 422,191" fill="none" stroke="var(--svg-red)" stroke-width="2.2"/>
      <g fill="var(--svg-red)"><circle cx="72" cy="165" r="3.5"/><circle cx="122" cy="243" r="3.5"/><circle cx="172" cy="87" r="3.5"/><circle cx="222" cy="217" r="3.5"/><circle cx="272" cy="139" r="3.5"/><circle cx="322" cy="269" r="3.5"/><circle cx="372" cy="113" r="3.5"/><circle cx="422" cy="191" r="3.5"/></g>

      <rect x="36" y="310" width="190" height="46" rx="7" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="131" y="329" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-blue)">甲组：均匀递增 (J = 0.00)</text>
      <text x="131" y="347" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">二级差全 0，规律极强</text>

      <rect x="238" y="310" width="194" height="46" rx="7" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="335" y="329" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-red)">乙组：锯齿震荡 (J = 2.33)</text>
      <text x="335" y="347" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">Δ''cp = 18.67m，空间极剧烈</text>

      <rect x="464" y="20" width="376" height="350" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="480" y="44" font-size="13" font-weight="700" fill="var(--svg-text)">B. 矿体边界模数 μk = L0 / Lk ∈ (0, 1]</text>

      <rect x="480" y="58" width="344" height="134" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <path d="M532,96 L556,78 L568,104 L604,80 L598,116 L632,126 L596,144 L610,174 L574,158 L552,182 L544,148 L508,156 L526,126 L502,102 Z" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="2"/>
      <circle cx="566" cy="128" r="38" fill="none" stroke="var(--svg-blue)" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="652" y="92" font-size="12" font-weight="700" fill="var(--svg-red)">复杂锯齿矿体（等轴类）</text>
      <text x="652" y="114" font-size="11" fill="var(--svg-text)">实际周长 Lk 远大于等面积圆 L0</text>
      <text x="652" y="135" font-size="11" font-family="var(--font-mono)" fill="var(--svg-blue)">L0 = 2π√(Sp / π)</text>
      <rect x="652" y="148" width="154" height="28" rx="6" fill="var(--svg-red-soft)"/>
      <text x="729" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-red)">μk ≈ 0.52（曲折复杂）</text>

      <rect x="480" y="206" width="344" height="122" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <path d="M500,248 Q568,238 632,248 Q638,266 630,284 Q568,292 502,282 Q494,264 500,248 Z" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="2"/>
      <rect x="501" y="246" width="130" height="40" fill="none" stroke="var(--svg-blue)" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="652" y="236" font-size="12" font-weight="700" fill="var(--svg-green)">规整板状矿体（矩形类）</text>
      <text x="652" y="258" font-size="11" fill="var(--svg-text)">实际轮廓贴近等面积矩形</text>
      <text x="652" y="278" font-size="11" font-family="var(--font-mono)" fill="var(--svg-blue)">L0 = 2(l + S / l)</text>
      <rect x="652" y="290" width="154" height="26" rx="6" fill="var(--svg-green-soft)"/>
      <text x="729" y="307" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-green)">μk ≈ 0.91（形态规整）</text>

      <text x="652" y="353" text-anchor="middle" font-size="11" font-weight="600" fill="var(--svg-muted)">切记：μk 越接近 1 越简单，越接近 0 越复杂！</text>
    </svg>`
  },

  // ========================================================================
  // 第 6 章 · 图 6-1：勘探线奇偶编号与四种勘探网型 + 极限工程数拐点曲线
  // ========================================================================
  {
    id: 'fig-ch6-grid',
    chapter: 'ch6',
    highlightId: 'hl-6-2',
    kind: 'svg',
    title: '图 6-1 · 勘探线奇偶编号、四种勘探网型与合理勘查网度“极限工程数 N*”拐点曲线',
    source: '第6章 1.pdf · P15-52',
    caption: '第 6 章工程部署三图合一：① 勘探线垂直矿体总体走向，中央 0 线向两侧分奇偶编号；② 缓倾矿体用勘探网，矩形网长边沿变化小（走向）、短边沿变化大（倾向）；③ 超过拐点 N* 后误差降幅微乎其微而成本暴涨，拐点即为合理网度！',
    svg: `<svg viewBox="0 0 860 410" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <marker id="f61-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1.5 L8,5 L0,8.5 Z" fill="var(--svg-blue)"/>
        </marker>
      </defs>
      <rect width="860" height="410" fill="var(--svg-bg)" rx="8"/>

      <rect x="20" y="18" width="424" height="196" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="36" y="40" font-size="12.5" font-weight="700" fill="var(--svg-text)">A. 勘探线法（垂直总体走向 · 中央0线奇偶编号）</text>
      <path d="M62,124 Q152,96 232,102 Q322,108 402,126 Q326,154 232,158 Q144,154 62,124 Z" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="2"/>
      <line x1="42" y1="128" x2="424" y2="128" stroke="var(--svg-amber)" stroke-dasharray="5 3" marker-end="url(#f61-arr)"/>
      <text x="418" y="144" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--svg-amber)">矿体走向</text>

      <g stroke="var(--svg-blue)" stroke-width="1.5">
        <line x1="82" y1="68" x2="82" y2="180"/><line x1="132" y1="68" x2="132" y2="180"/><line x1="182" y1="68" x2="182" y2="180"/>
        <line x1="232" y1="64" x2="232" y2="184" stroke="var(--svg-red)" stroke-width="2.2"/>
        <line x1="282" y1="68" x2="282" y2="180"/><line x1="332" y1="68" x2="332" y2="180"/><line x1="382" y1="68" x2="382" y2="180"/>
      </g>
      <g font-size="11.5" font-weight="700" font-family="var(--font-mono)" text-anchor="middle">
        <text x="82" y="62" fill="var(--svg-blue)">5</text><text x="132" y="62" fill="var(--svg-blue)">3</text><text x="182" y="62" fill="var(--svg-blue)">1</text>
        <text x="232" y="59" fill="var(--svg-red)">0(基线)</text>
        <text x="282" y="62" fill="var(--svg-blue)">2</text><text x="332" y="62" fill="var(--svg-blue)">4</text><text x="382" y="62" fill="var(--svg-blue)">6</text>
      </g>
      <g fill="var(--svg-blue)">
        <circle cx="132" cy="114" r="3"/><circle cx="132" cy="142" r="3"/><circle cx="182" cy="108" r="3"/><circle cx="182" cy="132" r="3"/><circle cx="182" cy="152" r="3"/>
        <circle cx="232" cy="106" r="3.5" fill="var(--svg-red)"/><circle cx="232" cy="130" r="3.5" fill="var(--svg-red)"/><circle cx="232" cy="154" r="3.5" fill="var(--svg-red)"/>
        <circle cx="282" cy="110" r="3"/><circle cx="282" cy="134" r="3"/><circle cx="282" cy="152" r="3"/><circle cx="332" cy="118" r="3"/><circle cx="332" cy="144" r="3"/>
      </g>
      <text x="132" y="198" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">← 奇数侧（1, 3, 5…）</text>
      <text x="332" y="198" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">偶数侧（2, 4, 6…）→</text>

      <rect x="20" y="228" width="424" height="162" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="36" y="250" font-size="12.5" font-weight="700" fill="var(--svg-text)">B. 水平/缓倾矿体常用四种勘探网型</text>
      <g transform="translate(36,266)">
        <rect x="8" y="8" width="60" height="60" fill="none" stroke="var(--svg-stroke)" stroke-width="1.2"/><line x1="38" y1="8" x2="38" y2="68" stroke="var(--svg-stroke)"/><line x1="8" y1="38" x2="68" y2="38" stroke="var(--svg-stroke)"/>
        <g fill="var(--svg-blue)"><circle cx="8" cy="8" r="3"/><circle cx="38" cy="8" r="3"/><circle cx="68" cy="8" r="3"/><circle cx="8" cy="38" r="3"/><circle cx="38" cy="38" r="3"/><circle cx="68" cy="38" r="3"/><circle cx="8" cy="68" r="3"/><circle cx="38" cy="68" r="3"/><circle cx="68" cy="68" r="3"/></g>
        <text x="38" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">正方形网</text><text x="38" y="104" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">各向变化均匀</text>
      </g>
      <g transform="translate(132,266)">
        <rect x="4" y="14" width="76" height="48" fill="none" stroke="var(--svg-stroke)" stroke-width="1.2"/><line x1="42" y1="14" x2="42" y2="62" stroke="var(--svg-stroke)"/><line x1="4" y1="38" x2="80" y2="38" stroke="var(--svg-stroke)"/>
        <g fill="var(--svg-green)"><circle cx="4" cy="14" r="3"/><circle cx="42" cy="14" r="3"/><circle cx="80" cy="14" r="3"/><circle cx="4" cy="38" r="3"/><circle cx="42" cy="38" r="3"/><circle cx="80" cy="38" r="3"/><circle cx="4" cy="62" r="3"/><circle cx="42" cy="62" r="3"/><circle cx="80" cy="62" r="3"/></g>
        <text x="42" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-green)">矩形网（最常用）</text><text x="42" y="104" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">长边沿走向/变化小</text>
      </g>
      <g transform="translate(236,266)">
        <polygon points="42,6 76,38 42,70 8,38" fill="none" stroke="var(--svg-stroke)" stroke-width="1.2"/><line x1="25" y1="22" x2="59" y2="54" stroke="var(--svg-stroke)"/><line x1="59" y1="22" x2="25" y2="54" stroke="var(--svg-stroke)"/>
        <g fill="var(--svg-amber)"><circle cx="42" cy="6" r="3"/><circle cx="76" cy="38" r="3"/><circle cx="42" cy="70" r="3"/><circle cx="8" cy="38" r="3"/><circle cx="42" cy="38" r="3"/><circle cx="25" cy="22" r="3"/><circle cx="59" cy="22" r="3"/><circle cx="25" cy="54" r="3"/><circle cx="59" cy="54" r="3"/></g>
        <text x="42" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">菱形网</text><text x="42" y="104" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">错行布孔更均衡</text>
      </g>
      <g transform="translate(338,266)">
        <polygon points="40,10 74,66 6,66" fill="none" stroke="var(--svg-stroke)" stroke-width="1.2"/><line x1="23" y1="38" x2="57" y2="38" stroke="var(--svg-stroke)"/><line x1="23" y1="38" x2="40" y2="66" stroke="var(--svg-stroke)"/><line x1="57" y1="38" x2="40" y2="66" stroke="var(--svg-stroke)"/>
        <g fill="var(--svg-purple)"><circle cx="40" cy="10" r="3"/><circle cx="23" cy="38" r="3"/><circle cx="57" cy="38" r="3"/><circle cx="6" cy="66" r="3"/><circle cx="40" cy="66" r="3"/><circle cx="74" cy="66" r="3"/></g>
        <text x="40" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-purple)">正三角形网</text><text x="40" y="104" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">同密度控制最均匀</text>
      </g>

      <rect x="462" y="18" width="378" height="372" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="478" y="42" font-size="13" font-weight="700" fill="var(--svg-text)">C. 稀密对比法与“最优极限工程数 N*”拐点</text>
      <line x1="506" y1="304" x2="818" y2="304" stroke="var(--svg-stroke-strong)" stroke-width="1.6" marker-end="url(#f61-arr)"/>
      <line x1="506" y1="304" x2="506" y2="72" stroke="var(--svg-stroke-strong)" stroke-width="1.6" marker-end="url(#f61-arr)"/>
      <text x="664" y="328" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--svg-muted)">勘查工程数量 N（网度由稀变密 →）</text>
      <text x="486" y="188" font-size="11" font-weight="600" fill="var(--svg-muted)" transform="rotate(-90 486 188)" text-anchor="middle">误差 E / 成本 C</text>
      <path d="M522,88 C545,178 585,232 642,254 C702,272 758,278 810,281" fill="none" stroke="var(--svg-blue)" stroke-width="3"/>
      <text x="536" y="96" font-size="11.5" font-weight="700" fill="var(--svg-blue)">估算误差 E 曲线</text>
      <path d="M522,292 C595,274 662,238 725,178 C762,140 788,108 806,82" fill="none" stroke="var(--svg-amber)" stroke-width="2.5" stroke-dasharray="6 4"/>
      <text x="720" y="114" font-size="11.5" font-weight="700" fill="var(--svg-amber)">勘查成本 C 曲线</text>
      <rect x="616" y="76" width="52" height="228" fill="var(--svg-green)" opacity="0.12"/>
      <line x1="642" y1="76" x2="642" y2="304" stroke="var(--svg-green)" stroke-width="1.8" stroke-dasharray="5 3"/>
      <circle cx="642" cy="254" r="6" fill="var(--svg-green)" stroke="#FFFFFF" stroke-width="1.5"/>
      <rect x="598" y="210" width="146" height="32" rx="6" fill="var(--svg-green-soft)" stroke="var(--svg-green)"/>
      <text x="671" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-green)">合理勘查网度拐点 N*</text>
      <text x="671" y="237" text-anchor="middle" font-size="9.8" fill="var(--svg-text)">再加密边际收益极低!</text>
      <rect x="478" y="342" width="346" height="36" rx="7" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <text x="651" y="358" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--svg-text)">确定间距四法：类比法(最常用) · 加密抽稀法(最可靠)</text>
      <text x="651" y="372" text-anchor="middle" font-size="10.5" fill="var(--svg-blue)">+ 地质统计学法 + 数理统计法（探明=1/2控制，推断=2~3倍）</text>
    </svg>`
  },

  // ========================================================================
  // 第 6 章 · 图 6-2：真实岩心编录实物（量角器测轴角+换层）& 第5回次21.75m演算图
  // ========================================================================
  {
    id: 'fig-ch6-core',
    chapter: 'ch6',
    highlightId: 'hl-6-5',
    kind: 'photo-art',
    title: '图 6-2 · 岩心编录实物（量角器实测轴夹角 + 换层标本）与第 5 回次 21.75m 换层孔深图解',
    source: '第6章 3.pdf · P12, P21-23, P32-33',
    caption: '实物与公式完美对照：左图把第 5 回次 3.5m 进尺与 2.8m 实取岩心并排对照，把丢失 0.7m 按采取率 80% 均匀还原，算出换层孔深 21.75m；右图真实展示木岩心箱里的圆柱岩心与透明量角器实测岩心轴夹角，以及白色大理岩到深色矽卡岩矿体的鲜明换层界线！',
    svg: `<svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <pattern id="f62-loss" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#64748B" stroke-width="2" opacity="0.45"/>
        </pattern>
        <filter id="f62-sh" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.14"/>
        </filter>
      </defs>
      <rect width="960" height="440" fill="#FFFFFF" rx="8"/>

      <!-- 左侧：精确第5回次换层孔深演算图 -->
      <rect x="16" y="16" width="468" height="408" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="32" y="42" font-size="13.5" font-weight="700" fill="#1E293B">A. 第 5 回次内换层孔深计算（课件 21.75m 原例）</text>

      <text x="148" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1E293B">实际钻孔段 (3.5m)</text>
      <rect x="114" y="96" width="68" height="106" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.6"/>
      <text x="148" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#1E40AF">1分层</text>
      <text x="148" y="164" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#1E40AF">真占1.75m</text>

      <rect x="114" y="202" width="68" height="106" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>
      <text x="148" y="252" text-anchor="middle" font-size="12" font-weight="700" fill="#92400E">2分层</text>
      <text x="148" y="270" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#92400E">真占1.75m</text>

      <line x1="100" y1="96" x2="114" y2="96" stroke="#475569"/>
      <text x="95" y="100" text-anchor="end" font-size="11" font-weight="700" font-family="var(--font-mono)" fill="#1E293B">H1=20.0m</text>
      <line x1="94" y1="202" x2="316" y2="202" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="5 3"/>
      <rect x="30" y="191" width="62" height="22" rx="4" fill="#FEE2E2"/>
      <text x="61" y="206" text-anchor="middle" font-size="11" font-weight="700" font-family="var(--font-mono)" fill="#991B1B">21.75m</text>
      <line x1="100" y1="308" x2="114" y2="308" stroke="#475569"/>
      <text x="95" y="312" text-anchor="end" font-size="11" font-weight="700" font-family="var(--font-mono)" fill="#1E293B">H2=23.5m</text>

      <text x="276" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1E293B">实取岩心 (2.8m · n=80%)</text>
      <rect x="242" y="96" width="68" height="18" fill="#DBEAFE" stroke="#2563EB"/><text x="276" y="109" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="#1E293B">0.3m</text>
      <rect x="242" y="114" width="68" height="24" fill="#DBEAFE" stroke="#2563EB"/><text x="276" y="130" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="#1E293B">0.4m</text>
      <rect x="242" y="138" width="68" height="24" fill="#DBEAFE" stroke="#2563EB"/><text x="276" y="154" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="#1E293B">0.4m</text>
      <rect x="242" y="162" width="68" height="18" fill="#DBEAFE" stroke="#2563EB"/><text x="276" y="175" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="#1E293B">0.3m</text>
      <text x="322" y="136" font-size="11.5" font-weight="700" fill="#1E40AF">lm = 1.4 m</text>
      <text x="322" y="152" font-size="10.2" fill="#64748B">(上段岩心长)</text>

      <rect x="242" y="180" width="68" height="36" fill="#FEF3C7" stroke="#D97706"/><text x="276" y="202" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="#1E293B">0.6m</text>
      <rect x="242" y="216" width="68" height="30" fill="#FEF3C7" stroke="#D97706"/><text x="276" y="235" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="#1E293B">0.5m</text>
      <rect x="242" y="246" width="68" height="18" fill="#FEF3C7" stroke="#D97706"/><text x="276" y="259" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="#1E293B">0.3m</text>
      <text x="322" y="226" font-size="11.5" font-weight="700" fill="#92400E">l'm = 1.4 m</text>
      <text x="322" y="242" font-size="10.2" fill="#64748B">(下段岩心长)</text>

      <rect x="242" y="264" width="68" height="44" fill="url(#f62-loss)" stroke="#64748B" stroke-dasharray="3 2"/>
      <text x="322" y="290" font-size="10.8" fill="#64748B">磨损丢失 0.7 m</text>
      <line x1="182" y1="202" x2="242" y2="180" stroke="#DC2626" stroke-width="1.6"/>

      <rect x="30" y="334" width="440" height="74" rx="8" fill="#EFF6FF" stroke="#3B82F6"/>
      <text x="250" y="357" text-anchor="middle" font-size="12" font-weight="700" font-family="var(--font-mono)" fill="#1E40AF">n = 2.8 / 3.5 = 80%  ⇒  H = 20 + 1.4 / 0.80 = 21.75 m</text>
      <text x="250" y="378" text-anchor="middle" font-size="11" fill="#334155">有残留时：H = H1 - l1 + lm/n  或  H = H2 - l2 - l'm/n</text>
      <text x="250" y="397" text-anchor="middle" font-size="10.5" fill="#64748B">残留上推铁律：岩心完整最多上推 3 回次 · 砂粉状严禁上推！</text>

      <!-- 右侧：真实木岩心箱与透明量角器实测岩心轴夹角 -->
      <rect x="498" y="16" width="446" height="408" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
      <image href="assets/diagrams/ch6-core-angle.jpg" x="504" y="46" width="434" height="372" preserveAspectRatio="xMidYMid slice"/>
      <rect x="498" y="16" width="446" height="34" rx="10" fill="#F8FAFC"/>
      <text x="514" y="38" font-size="13.5" font-weight="700" fill="#1E293B">B. 岩心轴夹角量角器实测 &amp; 岩性分层实物</text>

      <!-- 精准透明浮雕标签 -->
      <g filter="url(#f62-sh)">
        <rect x="510" y="64" width="182" height="42" rx="7" fill="#FFFFFF" fill-opacity="0.94" stroke="#2563EB" stroke-width="1.5"/>
        <text x="601" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E40AF">量角器紧贴岩心隔板</text>
        <text x="601" y="98" text-anchor="middle" font-size="10.2" fill="#475569">0°边平行标志面读锐角 α</text>

        <rect x="744" y="294" width="188" height="42" rx="7" fill="#FFFFFF" fill-opacity="0.94" stroke="#D97706" stroke-width="1.5"/>
        <text x="838" y="312" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">斜截椭圆标志面</text>
        <text x="838" y="328" text-anchor="middle" font-size="10.2" fill="#475569">倾角越大，椭圆长轴越长</text>

        <rect x="752" y="352" width="180" height="42" rx="7" fill="#FFFFFF" fill-opacity="0.94" stroke="#059669" stroke-width="1.5"/>
        <text x="842" y="370" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065F46">白色大理岩 → 矽卡岩矿体</text>
        <text x="842" y="386" text-anchor="middle" font-size="10.2" fill="#475569">鲜明岩性换层界线</text>
      </g>
      <line x1="692" y1="104" x2="722" y2="152" stroke="#2563EB" stroke-width="1.6"/>
      <line x1="744" y1="312" x2="704" y2="256" stroke="#D97706" stroke-width="1.6"/>
      <line x1="772" y1="352" x2="740" y2="304" stroke="#059669" stroke-width="1.6"/>
    </svg>`
  },

  // ========================================================================
  // 第 7 章 · 图 7-1：坑道矿壁刻槽采样真实实景 + 六大坑探采样法对比
  // ========================================================================
  {
    id: 'fig-ch7-channel',
    chapter: 'ch7',
    highlightId: 'hl-7-3',
    kind: 'photo-art',
    title: '图 7-1 · 坑道矿壁刻槽取样实景（垂直矿体厚度方向）与坑探采样法速记',
    source: '第7章 2.pdf · P11-22',
    caption: '实景一眼看穿刻槽法铁律：样槽必须沿【矿化变化最大方向（垂直矿体厚度）】水平凿开，下方用干净帆布接住崩落矿屑；遇到红色矿带、白色夹石、黄色矿带必须按岩性界线【严格分段独立采样】，严禁跨界混采！',
    svg: `<svg viewBox="0 0 960 450" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <filter id="f71-sh" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.14"/>
        </filter>
      </defs>
      <rect width="960" height="450" fill="#FFFFFF" rx="8"/>
      <!-- 左侧真实坑道刻槽插画 -->
      <image href="assets/diagrams/ch7-channel-sampling.jpg" x="10" y="10" width="440" height="430" preserveAspectRatio="xMidYMid meet"/>

      <!-- 实景精准标注胶囊 -->
      <g filter="url(#f71-sh)">
        <rect x="26" y="18" width="128" height="28" rx="6" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.4"/>
        <text x="90" y="36" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991B1B">① 矿石带 A（单采）</text>

        <rect x="268" y="18" width="144" height="28" rx="6" fill="#FFFBEB" stroke="#D97706" stroke-width="1.4"/>
        <text x="340" y="36" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">② 夹石与矿带 B（分采）</text>

        <rect x="24" y="402" width="218" height="32" rx="7" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.4"/>
        <text x="133" y="422" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E40AF">矩形刻槽 + 帆布接样（防污染）</text>
      </g>
      <line x1="154" y1="36" x2="188" y2="96" stroke="#DC2626" stroke-width="1.5"/>
      <line x1="308" y1="46" x2="274" y2="112" stroke="#D97706" stroke-width="1.5"/>
      <line x1="133" y1="402" x2="162" y2="294" stroke="#2563EB" stroke-width="1.5"/>

      <!-- 右侧结构化采样法对比与原则 -->
      <rect x="468" y="18" width="474" height="414" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="488" y="48" font-size="14" font-weight="700" fill="#1E293B">坑探化学采样法核心考点一图掌握</text>

      <rect x="488" y="64" width="434" height="74" rx="8" fill="#EFF6FF" stroke="#3B82F6"/>
      <text x="504" y="86" font-size="12.5" font-weight="700" fill="#1E40AF">★ 刻槽法（坑探主力 · 精度最高）</text>
      <text x="504" y="106" font-size="11.5" fill="#334155">• 方向铁律：垂直矿体走向/厚度（沿矿化变化最大方向）</text>
      <text x="504" y="126" font-size="11.5" fill="#334155">• <tspan font-weight="700">共槽法</tspan>（均质连续开槽）vs <tspan font-weight="700">分槽法</tspan>（不同矿石/夹石分开采）</text>

      <rect x="488" y="150" width="210" height="86" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="502" y="172" font-size="12" font-weight="700" fill="#6B21A8">② 剥层法</text>
      <text x="502" y="193" font-size="11.2" fill="#334155">在矿面均匀剥离 2~5cm 薄层</text>
      <text x="502" y="213" font-size="10.8" fill="#64748B">适于极不均匀脉金 / 极薄矿脉</text>

      <rect x="712" y="150" width="210" height="86" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="726" y="172" font-size="12" font-weight="700" fill="#065F46">③ 网格（方格）法</text>
      <text x="726" y="193" font-size="11.2" fill="#334155">按规则网格交点等体积凿块</text>
      <text x="726" y="213" font-size="10.8" fill="#64748B">适于厚大浸染/块状均匀矿体</text>

      <rect x="488" y="248" width="210" height="86" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="502" y="270" font-size="12" font-weight="700" fill="#92400E">④ 全巷法（代表性最高）</text>
      <text x="502" y="291" font-size="11.2" fill="#334155">爆破全断面矿石作超大样品</text>
      <text x="502" y="311" font-size="10.8" fill="#64748B">用于校核刻槽误差 / 选冶大样</text>

      <rect x="712" y="248" width="210" height="86" rx="8" fill="#FEF2F2" stroke="#FCA5A5"/>
      <text x="726" y="270" font-size="12" font-weight="700" fill="#991B1B">⑤ 拣块/攫取法（精度最低）</text>
      <text x="726" y="291" font-size="11.2" fill="#334155">易带主观挑富石偏差</text>
      <text x="726" y="311" font-size="10.8" fill="#991B1B">严禁作为储量估算主样!</text>

      <rect x="488" y="348" width="434" height="66" rx="8" fill="#FFFBEB" stroke="#F59E0B"/>
      <text x="504" y="370" font-size="12" font-weight="700" fill="#92400E">🔥 高频排序口诀（常考选择/简答）</text>
      <text x="504" y="391" font-size="11.5" fill="#334155">代表性从高到低：全巷法 ＞ 剥层法 ＞ 刻槽法 ＞ 网格法 ＞ 拣块法</text>
      <text x="504" y="407" font-size="10.8" fill="#64748B">经济省力则正好相反，故【刻槽法】综合性价比最高、应用最广！</text>
    </svg>`
  },

  // ========================================================================
  // 第 7 章 · 图 7-2：实验室四分法缩分实景 + 样品加工四工序与切乔特公式
  // ========================================================================
  {
    id: 'fig-ch7-quartering',
    chapter: 'ch7',
    highlightId: 'hl-7-4',
    kind: 'photo-art',
    title: '图 7-2 · 实验室四分法缩分实景与样品加工“破—筛—拌—缩”循环（Q = K·d²）',
    source: '第7章 2.pdf · P30-38',
    caption: '把切乔特公式与操作画面绑死记忆：先破碎（降最大粒径 d）→ 过筛（筛上大块返回重碎）→ 拌匀 → 圆饼十字四等分，只取【相对角两份】混合保留（每次减重 1/2），且每次留样绝不能低于 Q = K·d²，循环直至 50~200g、0.1mm 送化验！',
    svg: `<svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <defs>
        <marker id="f72-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,1.5 L8,5 L0,8.5 Z" fill="#2563EB"/>
        </marker>
        <filter id="f72-sh" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.14"/>
        </filter>
      </defs>
      <rect width="960" height="440" fill="#FFFFFF" rx="8"/>
      <!-- 左侧真实不锈钢台四分法实景 -->
      <image href="assets/diagrams/ch7-quartering.jpg" x="10" y="10" width="445" height="420" preserveAspectRatio="xMidYMid meet"/>

      <!-- 实景精准中文标注 -->
      <g filter="url(#f72-sh)">
        <rect x="20" y="20" width="166" height="32" rx="7" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.4"/>
        <text x="103" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E40AF">对角份合入样盘（保留50%）</text>

        <rect x="278" y="20" width="154" height="32" rx="7" fill="#ECFDF5" stroke="#059669" stroke-width="1.4"/>
        <text x="355" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065F46">标准筛（控最大粒径 d）</text>

        <rect x="22" y="388" width="214" height="34" rx="7" fill="#FFFBEB" stroke="#D97706" stroke-width="1.4"/>
        <text x="129" y="409" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400E">十字四等分 · 另两对角弃/留副样</text>
      </g>
      <line x1="103" y1="52" x2="108" y2="128" stroke="#2563EB" stroke-width="1.5"/>
      <line x1="340" y1="52" x2="294" y2="108" stroke="#059669" stroke-width="1.5"/>
      <line x1="129" y1="388" x2="180" y2="306" stroke="#D97706" stroke-width="1.5"/>

      <!-- 右侧：四工序循环与切乔特公式计算规则 -->
      <rect x="472" y="18" width="470" height="404" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="492" y="48" font-size="14" font-weight="700" fill="#1E293B">样品加工“四工序”循环与切乔特公式铁律</text>

      <!-- 四工序循环盒 -->
      <rect x="498" y="70" width="166" height="54" rx="9" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>
      <text x="581" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#1E40AF">① 破碎（降粒径 d）</text>
      <text x="581" y="112" text-anchor="middle" font-size="10.5" fill="#475569">粗25 · 中5~10 · 细1~5mm</text>

      <rect x="748" y="70" width="166" height="54" rx="9" fill="#ECFDF5" stroke="#059669" stroke-width="1.6"/>
      <text x="831" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#065F46">② 过筛（控上限）</text>
      <text x="831" y="112" text-anchor="middle" font-size="10.5" fill="#475569">筛上粗粒返回重碎</text>

      <rect x="748" y="190" width="166" height="54" rx="9" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>
      <text x="831" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#92400E">③ 拌匀（防偏析）</text>
      <text x="831" y="232" text-anchor="middle" font-size="10.5" fill="#475569">滚移法使矿物均匀</text>

      <rect x="498" y="190" width="166" height="54" rx="9" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>
      <text x="581" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#991B1B">④ 缩减（每次减半）</text>
      <text x="581" y="232" text-anchor="middle" font-size="10.5" fill="#475569">四分法 / 二分法</text>

      <line x1="664" y1="97" x2="742" y2="97" stroke="#2563EB" stroke-width="2" marker-end="url(#f72-arr)"/>
      <line x1="831" y1="124" x2="831" y2="184" stroke="#2563EB" stroke-width="2" marker-end="url(#f72-arr)"/>
      <line x1="748" y1="217" x2="670" y2="217" stroke="#2563EB" stroke-width="2" marker-end="url(#f72-arr)"/>
      <line x1="581" y1="190" x2="581" y2="130" stroke="#2563EB" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#f72-arr)"/>

      <rect x="646" y="142" width="120" height="32" rx="16" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>
      <text x="706" y="163" text-anchor="middle" font-size="13" font-weight="700" font-family="var(--font-mono)" fill="#6B21A8">Q = K · d²</text>

      <!-- 底部核心考点总结框 -->
      <rect x="498" y="266" width="416" height="136" rx="9" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="514" y="290" font-size="12.5" font-weight="700" fill="#1E293B">📐 计算题必背公式与单位陷阱</text>
      <text x="514" y="314" font-size="11.8" fill="#334155">• 最小可靠质量：<tspan font-weight="700" font-family="var(--font-mono)" fill="#1E40AF">Q (kg) = K · d² (mm)</tspan>（铁锰铜铅锌 K=0.1~0.2）</text>
      <text x="514" y="336" font-size="11.8" fill="#334155">• 最大缩减次数：<tspan font-weight="700" font-family="var(--font-mono)" fill="#DC2626">n ≤ log(Q1/Q2) / log2</tspan>（必须<tspan font-weight="700" fill="#DC2626">向下取整</tspan>!）</text>
      <text x="514" y="358" font-size="11.8" fill="#334155">• 化验终目标：样品重 <tspan font-weight="700">50~200 g</tspan>，粒度 <tspan font-weight="700">0.1 mm</tspan></text>
      <text x="514" y="382" font-size="11.5" font-weight="600" fill="#065F46">• 样品合并三原则：按原始重量比 · 同矿石类型品级 · 同采样方法</text>
    </svg>`
  },

  // ========================================================================
  // 第 8 章 · 图 8-1：矿体圈定、夹石剔除、内插法可采边界与有限/无限外推原理图
  // ========================================================================
  {
    id: 'fig-ch8-delineation',
    chapter: 'ch8',
    highlightId: 'hl-8-2',
    kind: 'svg',
    title: '图 8-1 · 矿体圈定五规则、内插法确定可采边界与有限/无限外推（尖推 vs 平推）图解',
    source: '第8章 1.pdf · P29-58（目录红盾「重」+ 课后作业 4 原理）',
    caption: '一图打通第 8 章 8.2 核心考点：① 左图还原「课后作业 4」单工程圈矿精髓：ZK3 中间夹石 3m ≥ 剔除厚 2m 必须拆成Ⅰ、Ⅱ两矿体，两孔间按中点法 1/2 尖推，东侧无孔按无限外推 1/2 尖推（虚线）；② 右上掌握内插法相似三角形公式 x=(mB-mE)/(mB-mA)·R；③ 右下牢记热液多尖推（1/2）、沉积层状多平推（1/4），邻孔见矿化可推 2/3 尖 / 1/3 平，米百分率不外推！',
    svg: `<svg viewBox="0 0 920 410" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="920" height="410" fill="var(--svg-bg)" rx="8"/>

      <!-- 左侧：剖面矿体圈定 + 夹石剔除 + 中点法尖灭 + 东侧无限外推（还原作业4结构） -->
      <rect x="18" y="18" width="510" height="374" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="34" y="42" font-size="13" font-weight="700" fill="var(--svg-text)">A. 勘探线剖面矿体圈定示范（单工程 → 夹石剔除 → 尖灭外推）</text>

      <!-- 地表线 -->
      <path d="M34,88 Q160,72 300,82 Q420,90 510,80" fill="none" stroke="var(--svg-green)" stroke-width="2.5"/>
      <text x="486" y="72" text-anchor="middle" font-size="10.5" fill="var(--svg-green)" font-weight="700">地表线</text>

      <!-- 四个钻孔 ZK1..ZK4 -->
      <g stroke="var(--svg-stroke-strong)" stroke-width="1.8" stroke-dasharray="4 3">
        <line x1="88" y1="82" x2="88" y2="318"/>
        <line x1="196" y1="78" x2="196" y2="326"/>
        <line x1="308" y1="83" x2="308" y2="338"/>
        <line x1="418" y1="86" x2="418" y2="342"/>
      </g>
      <g font-size="11" font-weight="700" font-family="var(--font-mono)" fill="var(--svg-text)" text-anchor="middle">
        <text x="88" y="70">ZK1(无矿)</text><text x="196" y="68">ZK2</text>
        <text x="308" y="72">ZK3</text><text x="418" y="74">ZK4</text>
      </g>

      <!-- Ⅰ号矿体（左侧中点法尖灭 + 右侧1/2尖推虚线） -->
      <polygon points="142,175 196,136 308,144 418,154 418,200 308,204 196,210" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="2"/>
      <polygon points="418,154 474,178 418,200" fill="var(--svg-red-soft)" fill-opacity="0.55" stroke="var(--svg-red)" stroke-width="1.8" stroke-dasharray="5 3"/>
      <text x="252" y="178" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-red)">Ⅰ号工业矿体</text>

      <!-- 夹石带标注（ZK3 H23-H25 3m ≥ 剔除厚2m） -->
      <rect x="300" y="206" width="16" height="24" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.4"/>
      <line x1="316" y1="218" x2="352" y2="218" stroke="var(--svg-amber)" stroke-width="1.3"/>
      <rect x="352" y="205" width="152" height="26" rx="5" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="428" y="222" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--svg-amber)">夹石 3m ≥ 2m → 必须剔除!</text>

      <!-- Ⅱ号矿体（ZK3 下段 + ZK4 下段 + 两侧尖灭） -->
      <polygon points="252,262 308,232 418,248 418,284 308,292" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)" stroke-width="2"/>
      <polygon points="418,248 474,266 418,284" fill="var(--svg-blue-soft)" fill-opacity="0.55" stroke="var(--svg-blue)" stroke-width="1.8" stroke-dasharray="5 3"/>
      <text x="362" y="268" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-blue)">Ⅱ号矿体</text>

      <!-- 中点法与外推标记 -->
      <circle cx="142" cy="175" r="4.5" fill="var(--svg-red)"/>
      <text x="134" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-red)">1/2 中点尖灭</text>
      <circle cx="474" cy="178" r="4.5" fill="var(--svg-red)"/>
      <text x="474" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-red)">无限外推</text>
      <text x="474" y="161" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">(1/2 尖推虚线)</text>

      <!-- 底部禁令条 -->
      <rect x="32" y="346" width="482" height="32" rx="7" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <text x="273" y="366" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">铁律：先连地质界线再连矿体 · 推断厚不大于实测厚 · 严禁连续外推！</text>

      <!-- 右上：内插法确定可采边界计算图 -->
      <rect x="544" y="18" width="358" height="186" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="560" y="42" font-size="12.8" font-weight="700" fill="var(--svg-text)">B. 内插法确定可采边界（相似三角形）</text>

      <line x1="576" y1="68" x2="866" y2="68" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="576" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-muted)">A(不达标)</text>
      <text x="748" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-red)">C(可采基点)</text>
      <text x="866" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-green)">B(达标)</text>

      <line x1="576" y1="68" x2="576" y2="96" stroke="var(--svg-muted)" stroke-width="2"/>
      <line x1="748" y1="68" x2="748" y2="122" stroke="var(--svg-red)" stroke-width="2.2"/>
      <line x1="866" y1="68" x2="866" y2="140" stroke="var(--svg-green)" stroke-width="2.2"/>
      <line x1="576" y1="96" x2="866" y2="140" stroke="var(--svg-green)" stroke-width="1.8"/>
      <line x1="576" y1="96" x2="866" y2="96" stroke="var(--svg-stroke-strong)" stroke-dasharray="4 3"/>
      <line x1="748" y1="122" x2="866" y2="122" stroke="var(--svg-purple)" stroke-width="1.6" stroke-dasharray="3 2"/>

      <text x="566" y="88" text-anchor="end" font-size="10.5" font-family="var(--font-mono)" fill="var(--svg-muted)">mA</text>
      <text x="740" y="114" text-anchor="end" font-size="10.5" font-weight="700" font-family="var(--font-mono)" fill="var(--svg-red)">mE</text>
      <text x="874" y="114" font-size="10.5" font-weight="700" font-family="var(--font-mono)" fill="var(--svg-green)">mB</text>
      <text x="807" y="118" text-anchor="middle" font-size="10.5" font-weight="700" font-family="var(--font-mono)" fill="var(--svg-purple)">x</text>
      <text x="662" y="84" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="var(--svg-blue)">← 工程间距 R →</text>

      <rect x="562" y="152" width="322" height="38" rx="7" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="723" y="175" text-anchor="middle" font-size="13" font-weight="700" font-family="var(--font-mono)" fill="var(--svg-blue)">x = [(mB - mE) / (mB - mA)] · R</text>

      <!-- 右下：尖推 vs 平推速记卡 -->
      <rect x="544" y="218" width="358" height="174" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="560" y="242" font-size="12.8" font-weight="700" fill="var(--svg-text)">C. 矿体边界外推规则速查（有限 vs 无限）</text>

      <rect x="560" y="254" width="156" height="72" rx="8" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <text x="638" y="274" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-red)">尖推（多用于热液矿）</text>
      <text x="638" y="294" text-anchor="middle" font-size="11" fill="var(--svg-text)">常规：间距的 <tspan font-weight="700">1/2</tspan></text>
      <text x="638" y="313" text-anchor="middle" font-size="11" fill="var(--svg-text)">邻孔见矿化：<tspan font-weight="700" fill="var(--svg-red)">2/3</tspan></text>

      <rect x="730" y="254" width="156" height="72" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <text x="808" y="274" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-blue)">平推（多用于沉积层）</text>
      <text x="808" y="294" text-anchor="middle" font-size="11" fill="var(--svg-text)">常规：间距的 <tspan font-weight="700">1/4</tspan></text>
      <text x="808" y="313" text-anchor="middle" font-size="11" fill="var(--svg-text)">邻孔见矿化：<tspan font-weight="700" fill="var(--svg-blue)">1/3</tspan></text>

      <rect x="560" y="338" width="326" height="40" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="723" y="355" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--svg-amber)">⚠ 必背例外：米百分率圈定矿体一般不外推！</text>
      <text x="723" y="371" text-anchor="middle" font-size="10.2" fill="var(--svg-text)">氧化/原生界线按水平潜水面 · 不同品级用对角线连接</text>
    </svg>`
  },

  // ========================================================================
  // 第 8 章 · 图 8-2：平行断面法 4 大体积公式判别 & 地质块段法投影体积守恒图
  // ========================================================================
  {
    id: 'fig-ch8-reserves-calc',
    chapter: 'ch8',
    highlightId: 'hl-8-5',
    kind: 'svg',
    title: '图 8-2 · 平行断面法 4 大体积公式（40% 临界值）与地质块段法投影换算守恒图（V = S·M = S\'·m\' = S\'\'·m\'\'）',
    source: '第8章 2.pdf · P49-54, P66-67（目录红盾「重」+ 红星 ★）',
    caption: '第 8 章 8.5 储量估算核心双图：① 左图记牢平行断面法 4 选 1 决策树（相似 <40% 用梯形 ÷2、>40% 用截锥体 ÷3、异形用似角柱体 ÷6、单断面尖灭楔 ÷2 锥 ÷3）；② 右图秒懂地质块段法投影守恒：倾角 >45° 用垂直纵投影 S\'\' 乘水平厚度 m\'\'，倾角 <45° 用水平投影 S\' 乘铅垂厚度 m\'，三角函数恰好消去，永远等于真面积 S × 真厚度 M！',
    svg: `<svg viewBox="0 0 920 410" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-sans)">
      <rect width="920" height="410" fill="var(--svg-bg)" rx="8"/>

      <!-- 左侧：平行断面法 4 大体积公式判别 -->
      <rect x="18" y="18" width="446" height="374" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="34" y="42" font-size="13" font-weight="700" fill="var(--svg-text)">A. 平行断面法体积计算 4 大公式（★ 目录红星+重）</text>

      <!-- 公式卡 1：梯形 <40% -->
      <rect x="34" y="56" width="414" height="68" rx="8" fill="var(--svg-blue-soft)" stroke="var(--svg-blue)"/>
      <ellipse cx="68" cy="90" rx="18" ry="12" fill="var(--svg-blue)" opacity="0.28" stroke="var(--svg-blue)" stroke-width="1.5"/>
      <ellipse cx="118" cy="90" rx="15" ry="10" fill="var(--svg-blue)" opacity="0.45" stroke="var(--svg-blue)" stroke-width="1.5"/>
      <line x1="68" y1="78" x2="118" y2="80" stroke="var(--svg-blue)" stroke-dasharray="3 2"/>
      <line x1="68" y1="102" x2="118" y2="100" stroke="var(--svg-blue)" stroke-dasharray="3 2"/>
      <text x="150" y="77" font-size="11.8" font-weight="700" fill="var(--svg-blue)">① 相似且 (S₁-S₂)/S₁ &lt; 40% → 梯形公式</text>
      <text x="150" y="102" font-size="13.5" font-weight="700" font-family="var(--font-mono)" fill="var(--svg-text)">V = L · (S₁ + S₂) / 2</text>

      <!-- 公式卡 2：截锥体 >40% -->
      <rect x="34" y="134" width="414" height="68" rx="8" fill="var(--svg-red-soft)" stroke="var(--svg-red)"/>
      <ellipse cx="68" cy="168" rx="22" ry="15" fill="var(--svg-red)" opacity="0.28" stroke="var(--svg-red)" stroke-width="1.5"/>
      <ellipse cx="120" cy="168" rx="10" ry="7" fill="var(--svg-red)" opacity="0.55" stroke="var(--svg-red)" stroke-width="1.5"/>
      <line x1="68" y1="153" x2="120" y2="161" stroke="var(--svg-red)" stroke-dasharray="3 2"/>
      <line x1="68" y1="183" x2="120" y2="175" stroke="var(--svg-red)" stroke-dasharray="3 2"/>
      <text x="150" y="155" font-size="11.8" font-weight="700" fill="var(--svg-red)">② 相似且 (S₁-S₂)/S₁ &gt; 40% → 截锥体公式</text>
      <text x="150" y="180" font-size="13.2" font-weight="700" font-family="var(--font-mono)" fill="var(--svg-text)">V = L · (S₁ + S₂ + √(S₁·S₂)) / 3</text>

      <!-- 公式卡 3：似角柱体 -->
      <rect x="34" y="212" width="414" height="68" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <polygon points="52,256 68,230 88,244 80,264" fill="var(--svg-amber)" opacity="0.35" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <rect x="108" y="236" width="22" height="22" fill="var(--svg-amber)" opacity="0.45" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <text x="150" y="233" font-size="11.8" font-weight="700" fill="var(--svg-amber)">③ 两断面形状不同 → 似角柱体公式</text>
      <text x="150" y="258" font-size="13.2" font-weight="700" font-family="var(--font-mono)" fill="var(--svg-text)">V = L · (S₁ + S₂ + 4Sm) / 6</text>

      <!-- 公式卡 4：单断面尖灭 -->
      <rect x="34" y="290" width="414" height="86" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)"/>
      <polygon points="54,316 82,316 82,354 54,354" fill="var(--svg-green)" opacity="0.3" stroke="var(--svg-green)" stroke-width="1.5"/>
      <line x1="82" y1="316" x2="128" y2="335" stroke="var(--svg-green)" stroke-width="1.5"/>
      <line x1="82" y1="354" x2="128" y2="335" stroke="var(--svg-green)" stroke-width="1.5"/>
      <circle cx="128" cy="335" r="3.5" fill="var(--svg-green)"/>
      <text x="150" y="313" font-size="11.8" font-weight="700" fill="var(--svg-green)">④ 仅一断面有面积（边缘尖灭块段）</text>
      <text x="150" y="338" font-size="12.5" font-weight="700" font-family="var(--font-mono)" fill="var(--svg-text)">楔形尖灭：V = L·S₁ / 2</text>
      <text x="150" y="361" font-size="12.5" font-weight="700" font-family="var(--font-mono)" fill="var(--svg-text)">锥形尖灭：V = L·S₁ / 3</text>

      <!-- 右侧：地质块段法投影面积与法线厚度体积守恒 -->
      <rect x="480" y="18" width="422" height="374" rx="10" fill="var(--svg-surface)" stroke="var(--svg-stroke)"/>
      <text x="496" y="42" font-size="13" font-weight="700" fill="var(--svg-text)">B. 地质块段法投影换算守恒（绝不配错厚度!）</text>

      <!-- 纵投影图（倾角 > 45°） -->
      <rect x="496" y="56" width="390" height="126" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <polygon points="524,154 568,82 588,92 544,164" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="2"/>
      <line x1="636" y1="74" x2="636" y2="168" stroke="var(--svg-blue)" stroke-width="3"/>
      <line x1="568" y1="82" x2="636" y2="82" stroke="var(--svg-muted)" stroke-dasharray="4 3"/>
      <line x1="544" y1="164" x2="636" y2="164" stroke="var(--svg-muted)" stroke-dasharray="4 3"/>
      <text x="556" y="126" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--svg-red)" transform="rotate(-58 556 123)">S, M</text>
      <text x="646" y="124" font-size="11" font-weight="700" fill="var(--svg-blue)">S''</text>
      <text x="594" y="160" font-size="10" font-weight="700" fill="var(--svg-text)">θ &gt; 45°</text>

      <text x="676" y="84" font-size="12" font-weight="700" fill="var(--svg-red)">垂直纵投影法（陡倾 &gt; 45°）</text>
      <text x="676" y="108" font-size="11.5" font-family="var(--font-mono)" fill="var(--svg-text)">真面积 S = S'' / sin θ</text>
      <text x="676" y="130" font-size="11.5" font-family="var(--font-mono)" fill="var(--svg-text)">真厚度 M = m'' · sin θ</text>
      <text x="676" y="156" font-size="11.6" font-weight="700" fill="var(--svg-blue)">配对：纵投影 S'' × 水平厚 m''</text>

      <!-- 水平投影图（倾角 < 45°） -->
      <rect x="496" y="194" width="390" height="122" rx="8" fill="var(--svg-surface-alt)" stroke="var(--svg-stroke)"/>
      <polygon points="516,248 622,216 628,234 522,266" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="2"/>
      <line x1="516" y1="294" x2="628" y2="294" stroke="var(--svg-blue)" stroke-width="3"/>
      <line x1="516" y1="248" x2="516" y2="294" stroke="var(--svg-muted)" stroke-dasharray="4 3"/>
      <line x1="628" y1="234" x2="628" y2="294" stroke="var(--svg-muted)" stroke-dasharray="4 3"/>
      <text x="572" y="245" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-green)" transform="rotate(-17 572 242)">S, M</text>
      <text x="572" y="309" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-blue)">S' (水平投影)</text>

      <text x="676" y="220" font-size="12" font-weight="700" fill="var(--svg-green)">水平投影法（缓倾 &lt; 45°）</text>
      <text x="676" y="244" font-size="11.5" font-family="var(--font-mono)" fill="var(--svg-text)">真面积 S = S' / cos θ</text>
      <text x="676" y="266" font-size="11.5" font-family="var(--font-mono)" fill="var(--svg-text)">真厚度 M = m' · cos θ</text>
      <text x="676" y="292" font-size="11.6" font-weight="700" fill="var(--svg-blue)">配对：水平投影 S' × 铅垂厚 m'</text>

      <!-- 底部体积与储量总公式 -->
      <rect x="496" y="328" width="390" height="50" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)"/>
      <text x="691" y="349" text-anchor="middle" font-size="12.5" font-weight="700" font-family="var(--font-mono)" fill="var(--svg-amber)">V = S·M = S'·m' = S''·m''</text>
      <text x="691" y="369" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--svg-text)">矿石量 Q = V × 平均体重 d　｜　金属量 P = Q × 平均品位 C</text>
    </svg>`
  }
];
