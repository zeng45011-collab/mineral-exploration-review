/* ==========================================================================
   《矿产勘查学》期末复习极简学术工作台 - 主控逻辑 (js/app.js)
   重构为「按章节一站式图文精学（标色重点 + 大白话 + 真实插画 + 关联术语合一）」
   + 「按期末 6 大题型刷题」+「两套 100 分全真模拟卷」
   ========================================================================== */

(function () {
  'use strict';

  // ---------------------- 数据与本地存储键 ----------------------
  const STORAGE_THEME = 'mineral_review_theme_v1';
  const STORAGE_MASTERED = 'mineral_review_mastered_v1';
  const STORAGE_EXAMS = 'mineral_review_exams_v1';

  const CHAPTERS = window.COURSE_CHAPTERS || [];
  const HIGHLIGHTS = window.HIGHLIGHTS_DATA || [];
  const DICTIONARY = window.DICTIONARY_DATA || [];
  const EXAM_TYPES = window.EXAM_TYPES_DATA || {};
  const DIAGRAMS = window.DIAGRAMS_DATA || [];
  const MOCK_EXAMS = window.MOCK_EXAMS_DATA || [];

  const CHAPTER_MAP = {};
  CHAPTERS.forEach(c => { CHAPTER_MAP[c.id] = c; });

  const DICT_MAP = {};
  DICTIONARY.forEach(d => { DICT_MAP[d.id] = d; });

  // 46 个核心易混术语与 50 条章节标色考点的精准原位挂载（全 8 章 100% 覆盖，零割裂）
  const HIGHLIGHT_TERMS_MAP = {
    'hl-1-1': ['dict-1'],
    'hl-1-5': ['dict-2'],
    'hl-1-6': ['dict-5'],
    'hl-1-7': ['dict-3', 'dict-4'],
    'hl-1-8': ['dict-6'],
    'hl-2-1': ['dict-7'],
    'hl-2-3': ['dict-9'],
    'hl-2-5': ['dict-8'],
    'hl-3-2': ['dict-10', 'dict-11'],
    'hl-3-3': ['dict-12'],
    'hl-3-4': ['dict-13'],
    'hl-3-5': ['dict-14'],
    'hl-3-6': ['dict-15'],
    'hl-3-7': ['dict-16'],
    'hl-4-1': ['dict-17'],
    'hl-4-2': ['dict-18'],
    'hl-4-5': ['dict-19', 'dict-20'],
    'hl-4-6': ['dict-21'],
    'hl-5-1': ['dict-22'],
    'hl-5-3': ['dict-23'],
    'hl-5-4': ['dict-24'],
    'hl-5-5': ['dict-25', 'dict-26'],
    'hl-6-2': ['dict-27'],
    'hl-6-3': ['dict-28', 'dict-29'],
    'hl-6-4': ['dict-30'],
    'hl-6-5': ['dict-31', 'dict-32'],
    'hl-7-1': ['dict-33'],
    'hl-7-3': ['dict-34', 'dict-35'],
    'hl-7-4': ['dict-36', 'dict-37'],
    'hl-7-5': ['dict-38', 'dict-39', 'dict-40'],
    'hl-8-1': ['dict-41', 'dict-42'],
    'hl-8-2': ['dict-43'],
    'hl-8-4': ['dict-44'],
    'hl-8-5': ['dict-45', 'dict-46']
  };

  // 反查每个术语挂载在哪个知识点上（供全局搜索精准定位）
  const TERM_TO_HIGHLIGHT = {};
  Object.keys(HIGHLIGHT_TERMS_MAP).forEach(hlId => {
    HIGHLIGHT_TERMS_MAP[hlId].forEach(dId => { TERM_TO_HIGHLIGHT[dId] = hlId; });
  });

  // 按 highlightId 索引内联插画
  const HIGHLIGHT_DIAGRAMS_MAP = {};
  DIAGRAMS.forEach(diag => {
    if (diag.highlightId) {
      if (!HIGHLIGHT_DIAGRAMS_MAP[diag.highlightId]) HIGHLIGHT_DIAGRAMS_MAP[diag.highlightId] = [];
      HIGHLIGHT_DIAGRAMS_MAP[diag.highlightId].push(diag);
    }
  });

  // ---------------------- 全局应用状态 ----------------------
  const state = {
    route: 'overview',          // 'overview' | 'chapter' | 'exam-types' | 'mock-exams'
    activeChapter: 'ch1',
    theme: localStorage.getItem(STORAGE_THEME) || 'light',
    mastered: loadJSON(STORAGE_MASTERED, {}),
    exams: loadJSON(STORAGE_EXAMS, {}),
    // 章节精学筛选
    chOnlyStar3: false,
    chOnlyTocStar: false,
    chOnlyTodo: false,
    openTerms: {},              // { 'dict-1': true }
    expandAllTerms: false,
    ch5TableTab: 't54',         // 't52' | 't53' | 't54' | 't58'
    // 模块：按题型刷题
    examTypeTab: 'cloze',       // 'cloze' | 'choice' | 'judge' | 'short' | 'calc' | 'essay'
    examTypeChapter: 'all',
    clozeRevealAll: false,
    mcqAnswers: {},
    judgeAnswers: {},
    openQA: {},
    calcToolTab: 'var',         // 'var' | 'bore' | 'sample'
    // 模块：全真模拟卷
    activeMockId: 'exam-a'
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { /* ignore quota */ }
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function chapterLabel(chId) {
    const c = CHAPTER_MAP[chId];
    return c ? `${c.num} ${c.title}` : chId;
  }

  function starsHTML(n) {
    return n >= 3 ? '⭐⭐⭐ 必考' : '⭐⭐ 常考';
  }

  // ---------------------- 数学公式渲染（在线 KaTeX + 离线内置引擎） ----------------------
  function extractBraceGroup(str, startIdx) {
    if (str[startIdx] !== '{') return null;
    let depth = 0;
    for (let i = startIdx; i < str.length; i++) {
      if (str[i] === '{') depth++;
      else if (str[i] === '}') {
        depth--;
        if (depth === 0) return { content: str.slice(startIdx + 1, i), end: i + 1 };
      }
    }
    return null;
  }

  function parseLatexFallback(src) {
    let s = String(src || '');
    const symMap = [
      [/\\qquad/g, '&emsp;&emsp;'],
      [/\\quad/g, '&emsp;'],
      [/\\;/g, '&nbsp;'],
      [/\\,/g, '&thinsp;'],
      [/\\%/g, '%'],
      [/\\implies/g, ' &rArr; '],
      [/\\Rightarrow/g, ' &rArr; '],
      [/\\times/g, '&times;'],
      [/\\cdot/g, '&middot;'],
      [/\\le/g, '&le;'],
      [/\\ge/g, '&ge;'],
      [/\\approx/g, '&approx;'],
      [/\\in/g, '&isin;'],
      [/\\sigma/g, '&sigma;'],
      [/\\mu/g, '&mu;'],
      [/\\Delta/g, '&Delta;'],
      [/\\pi/g, '&pi;'],
      [/\\sum/g, '&sum;'],
      [/\\log/g, 'log'],
      [/\\left\(/g, '('],
      [/\\right\)/g, ')'],
      [/\\left\[/g, '['],
      [/\\right\]/g, ']']
    ];
    symMap.forEach(([re, rep]) => { s = s.replace(re, rep); });

    function walk(str) {
      let out = '';
      let i = 0;
      while (i < str.length) {
        if (str.startsWith('\\frac', i)) {
          let p = i + 5;
          while (str[p] === ' ') p++;
          const g1 = extractBraceGroup(str, p);
          if (g1) {
            let p2 = g1.end;
            while (str[p2] === ' ') p2++;
            const g2 = extractBraceGroup(str, p2);
            if (g2) {
              out += `<span class="m-frac"><span class="m-num">${walk(g1.content)}</span><span class="m-den">${walk(g2.content)}</span></span>`;
              i = g2.end;
              continue;
            }
          }
        }
        if (str.startsWith('\\sqrt', i)) {
          let p = i + 5;
          while (str[p] === ' ') p++;
          const g = extractBraceGroup(str, p);
          if (g) {
            out += `<span class="m-sqrt"><span class="m-rad">&radic;</span><span class="m-rad-body">${walk(g.content)}</span></span>`;
            i = g.end;
            continue;
          }
        }
        if (str.startsWith('\\text', i)) {
          let p = i + 5;
          while (str[p] === ' ') p++;
          const g = extractBraceGroup(str, p);
          if (g) {
            out += `<span class="m-text">${escapeHTML(g.content)}</span>`;
            i = g.end;
            continue;
          }
        }
        if (str.startsWith('\\bar', i)) {
          let p = i + 4;
          while (str[p] === ' ') p++;
          const g = extractBraceGroup(str, p);
          if (g) {
            out += `<span class="m-bar">${walk(g.content)}</span>`;
            i = g.end;
            continue;
          }
        }
        if (str[i] === '^') {
          if (str[i + 1] === '{') {
            const g = extractBraceGroup(str, i + 1);
            if (g) { out += `<sup>${walk(g.content)}</sup>`; i = g.end; continue; }
          } else if (i + 1 < str.length) {
            out += `<sup>${escapeHTML(str[i + 1])}</sup>`; i += 2; continue;
          }
        }
        if (str[i] === '_') {
          if (str[i + 1] === '{') {
            const g = extractBraceGroup(str, i + 1);
            if (g) { out += `<sub>${walk(g.content)}</sub>`; i = g.end; continue; }
          } else if (i + 1 < str.length) {
            out += `<sub>${escapeHTML(str[i + 1])}</sub>`; i += 2; continue;
          }
        }
        out += str[i];
        i++;
      }
      return out;
    }
    return walk(s);
  }

  function renderMath(latex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(latex, {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: 'ignore'
        });
      } catch (e) { /* fallback */ }
    }
    const cls = displayMode ? 'math-block' : 'math-inline';
    return `<span class="${cls}">${parseLatexFallback(latex)}</span>`;
  }

  // 自动将教材原话与术语文本中嵌入的 $...$ 行内公式渲染为高清 KaTeX / 离线数学排版
  function renderRichMath(htmlStr) {
    if (!htmlStr || !htmlStr.includes('$')) return htmlStr || '';
    return String(htmlStr).replace(/\$([^$]+)\$/g, (_, expr) => renderMath(expr.trim(), false));
  }

  // ---------------------- 掌握度统计 ----------------------
  function getTrackableIds() {
    const ids = [];
    HIGHLIGHTS.forEach(h => ids.push(h.id));
    DICTIONARY.forEach(d => ids.push(d.id));
    (EXAM_TYPES.shortAnswers || []).forEach(s => ids.push(s.id));
    (EXAM_TYPES.essays || []).forEach(e => ids.push(e.id));
    return ids;
  }

  function getMasteryStats() {
    const all = getTrackableIds();
    const done = all.filter(id => !!state.mastered[id]).length;
    const pct = all.length ? Math.round((done / all.length) * 100) : 0;
    return { done, total: all.length, pct };
  }

  function getChapterMastery(chId) {
    const hls = HIGHLIGHTS.filter(h => h.chapter === chId);
    const done = hls.filter(h => !!state.mastered[h.id]).length;
    return { done, total: hls.length, pct: hls.length ? Math.round((done / hls.length) * 100) : 0 };
  }

  function updateMasteryUI() {
    const { done, total, pct } = getMasteryStats();
    const textEl = document.getElementById('sidebarMasteryText');
    const fillEl = document.getElementById('sidebarMasteryFill');
    if (textEl) textEl.textContent = `${done} / ${total} (${pct}%)`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  function toggleMastery(id) {
    if (state.mastered[id]) delete state.mastered[id];
    else state.mastered[id] = true;
    saveJSON(STORAGE_MASTERED, state.mastered);
    updateMasteryUI();
  }

  function masteryBtnHTML(id) {
    const isDone = !!state.mastered[id];
    return `<button type="button" class="mastery-btn ${isDone ? 'mastered' : ''}" data-mastery-id="${id}">
      <span>${isDone ? '✓ 已掌握' : '○ 待巩固'}</span>
    </button>`;
  }

  // ---------------------- 主题切换 ----------------------
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    if (icon && label) {
      if (state.theme === 'dark') {
        icon.textContent = '☀️';
        label.textContent = '浅色模式';
      } else {
        icon.textContent = '🌙';
        label.textContent = '深色模式';
      }
    }
  }

  // ---------------------- 导航与路由 ----------------------
  function navigateTo(route, opts = {}) {
    state.route = route;
    if (opts.chapter) state.activeChapter = opts.chapter;
    if (opts.subtab) state.examTypeTab = opts.subtab;
    if (opts.etChapter) state.examTypeChapter = opts.etChapter;
    if (opts.mockId) state.activeMockId = opts.mockId;

    // 同步侧边栏高亮
    document.querySelectorAll('#sidebarNav .nav-item').forEach(btn => {
      const r = btn.getAttribute('data-route');
      const ch = btn.getAttribute('data-chapter');
      const sub = btn.getAttribute('data-subtab');
      const mk = btn.getAttribute('data-mock');
      let active = false;
      if (r === 'overview') active = route === 'overview';
      else if (r === 'chapter') active = route === 'chapter' && ch === state.activeChapter;
      else if (r === 'exam-types') active = route === 'exam-types' && sub === state.examTypeTab;
      else if (r === 'mock-exams') active = route === 'mock-exams' && mk === state.activeMockId;
      btn.classList.toggle('active', active);
    });

    document.getElementById('appShell').classList.remove('mobile-sidebar-open');

    // 更新顶部面包屑
    const bc = document.getElementById('topbarBreadcrumb');
    if (bc) {
      let title = '复习总览与进度';
      if (route === 'chapter') title = `一站式精学 · ${chapterLabel(state.activeChapter)}`;
      else if (route === 'exam-types') title = '按期末 6 大题型刷题';
      else if (route === 'mock-exams') title = `全真期末模拟卷 ${state.activeMockId === 'exam-b' ? 'B' : 'A'}`;
      bc.innerHTML = `<span>矿产勘查学</span><span>/</span><strong>${title}</strong>`;
    }

    renderCurrentView();
    if (!opts.targetId) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      setTimeout(() => {
        const target = document.getElementById(opts.targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          target.classList.remove('jump-flash');
          void target.offsetWidth;
          target.classList.add('jump-flash');
        }
      }, 60);
    }
  }

  function renderChapterChips(activeVal, attrName) {
    const items = [{ id: 'all', label: '全部章节' }].concat(
      CHAPTERS.map(c => ({ id: c.id, label: `${c.num} ${c.title}` }))
    );
    return `<div class="chip-group">
      ${items.map(it => `<button type="button" class="chip ${activeVal === it.id ? 'active' : ''}" data-${attrName}="${it.id}">${it.label}</button>`).join('')}
    </div>`;
  }

  // ========================================================================
  // 视图 0：复习总览 Dashboard（以 7 章一站式图文精学为核心入口）
  // ========================================================================
  function renderOverview() {
    const { done, total, pct } = getMasteryStats();
    const star3Count = HIGHLIGHTS.filter(h => h.importance >= 3).length;
    const tocStarCount = HIGHLIGHTS.filter(h => !!h.tocMark).length;

    return `
      <div class="page-header">
        <div class="page-eyebrow">福州大学紫金地矿 · 资源勘查工程 · 期末闭卷冲刺工作台</div>
        <h1 class="page-title">《矿产勘查学》图文一体化期末复习工作台</h1>
        <p class="page-desc">
          已逐页审查老师全部 <strong>22 份授课课件（第 1–8 章，1,224 页）</strong>及每章目录与小结。按章节将<strong>目录标星(★)/标「重」「难」核心重点、标色原话、大白话与类比、${DIAGRAMS.length} 张真实立体地质插画与原理图、${DICTIONARY.length} 个易混术语口诀</strong>直接融合在对应知识点位置，全部 <strong>6 大题型题库与两套 100 分全真模拟卷均 100% 紧扣目录标星/标重重点重制</strong>。
        </p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">标色 &amp; 目录标星考点</div>
          <div class="stat-value">${HIGHLIGHTS.length} <span style="font-size:13px;font-weight:500;color:var(--text-muted)">条</span></div>
          <div class="stat-sub">★/重/难 ${tocStarCount} 条 · ⭐⭐⭐必考 ${star3Count} 条</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">实景地质插画 &amp; 作业标准图</div>
          <div class="stat-value">${DIAGRAMS.length} <span style="font-size:13px;font-weight:500;color:var(--text-muted)">张</span></div>
          <div class="stat-sub">含第5章16点作业图与第8章圈矿/断面图</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">内联易混术语与口诀</div>
          <div class="stat-value">${DICTIONARY.length} <span style="font-size:13px;font-weight:500;color:var(--text-muted)">词</span></div>
          <div class="stat-sub">原位挂载 · 一键展开避坑提示</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">全局复习掌握度</div>
          <div class="stat-value">${pct}%</div>
          <div class="stat-sub">已掌握 ${done} / ${total} 项（本地保存）</div>
        </div>
      </div>

      <!-- 课件目录标星(★) / 标「重」「难」核心考点地图（按老师原始 PPT 目录提取） -->
      <div class="toc-priority-banner">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="pill pill-toc-star">★ 课件目录特殊标记核查</span>
              <strong style="font-size:15.5px;">全书 22 份课件目录中标红星（★）、标「重」/「难」及 4 次课后作业清单</strong>
            </div>
            <p style="margin:4px 0 0;font-size:12.8px;color:var(--text-muted);">
              逐页核对老师原版 PPT 目录页图形徽章（红星 ★、红色盾牌「重」与「难」）及章节小结，点击任意章节直达核心复习区：
            </p>
          </div>
          <button type="button" class="icon-btn primary" data-jump-ch5-calc="1">🔥 直达第5章计算专题 &amp; 16点大作业 →</button>
        </div>
        <div class="toc-priority-grid">
          ${CHAPTERS.map(c => `
            <button type="button" class="toc-priority-row" data-open-chapter="${c.id}">
              <span class="mono" style="font-weight:700;color:var(--accent-text);flex-shrink:0;">${c.num}</span>
              <span style="display:flex;flex-wrap:wrap;gap:5px;">
                ${(c.tocPriority || []).map(tp => `<span class="pill ${tp.includes('★') || tp.includes('重') ? 'pill-toc-star' : tp.includes('难') ? 'pill-purple' : 'pill-amber'}" style="font-size:11.5px;">${tp}</span>`).join('')}
              </span>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- 期末考卷分值分布 -->
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <strong style="font-size:15.5px;">期末闭卷考卷分值分布（卷面 100 分，占总评 70%）</strong>
          </div>
          <span class="pill pill-blue">客观题 50 分 · 主观题 50 分</span>
        </div>
        <div class="score-bar">
          <div class="score-seg" style="width:20%;background:#2563EB" title="填空题 20分"></div>
          <div class="score-seg" style="width:20%;background:#0284C7" title="选择题 20分"></div>
          <div class="score-seg" style="width:10%;background:#0D9488" title="判断题 10分"></div>
          <div class="score-seg" style="width:20%;background:#D97706" title="简答题 20分"></div>
          <div class="score-seg" style="width:10%;background:#DC2626" title="计算题 10分"></div>
          <div class="score-seg" style="width:20%;background:#7C3AED" title="论述题 20分"></div>
        </div>
        <div class="score-legend">
          <span class="score-legend-item"><span class="score-dot" style="background:#2563EB"></span>一、填空 <strong>20分</strong></span>
          <span class="score-legend-item"><span class="score-dot" style="background:#0284C7"></span>二、选择 <strong>20分</strong></span>
          <span class="score-legend-item"><span class="score-dot" style="background:#0D9488"></span>三、判断 <strong>10分</strong></span>
          <span class="score-legend-item"><span class="score-dot" style="background:#D97706"></span>四、简答 <strong>20分</strong></span>
          <span class="score-legend-item"><span class="score-dot" style="background:#DC2626"></span>五、计算 <strong>10分</strong></span>
          <span class="score-legend-item"><span class="score-dot" style="background:#7C3AED"></span>六、论述 <strong>20分</strong></span>
        </div>
      </div>

      <!-- 核心入口一：7章一站式图文精学卡片墙 -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin:26px 0 12px;">
        <h2 style="margin:0;font-size:18px;">一、按章节一站式图文精学（点击任意章节直接通读）</h2>
        <span class="pill pill-green">标色重点 + 大白话 + 真实插画 + 术语合一</span>
      </div>
      <div class="module-grid" style="margin-top:0;">
        ${CHAPTERS.map(c => {
          const cm = getChapterMastery(c.id);
          const figCount = DIAGRAMS.filter(d => d.chapter === c.id).length;
          const termCount = DICTIONARY.filter(d => d.chapter === c.id).length;
          return `
            <button type="button" class="module-entry" data-open-chapter="${c.id}">
              <div class="module-entry-head">
                <h3>${c.num} · ${c.title}</h3>
                <span class="pill pill-blue">${c.tag}</span>
              </div>
              <p style="font-size:12.5px;font-family:var(--font-mono);color:var(--text-faint);">${c.files.join(' · ')}</p>
              ${(c.tocPriority && c.tocPriority.length) ? `
                <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px;">
                  ${c.tocPriority.map(tp => `<span class="pill ${tp.includes('★') || tp.includes('重') ? 'pill-toc-star' : 'pill-amber'}" style="font-size:11px;">${tp}</span>`).join('')}
                </div>
              ` : ''}
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px;">
                <span style="font-size:12.5px;color:var(--text-secondary);">
                  <strong>${cm.total}</strong> 标色考点 · <strong>${figCount}</strong> 实景配图 · <strong>${termCount}</strong> 易混术语
                </span>
                <span class="mono" style="font-size:11.5px;color:var(--accent-text);font-weight:700;">已掌握 ${cm.done}/${cm.total}</span>
              </div>
              <div class="progress-bar-track" style="margin-top:2px;">
                <div class="progress-bar-value" style="width:${cm.pct}%"></div>
              </div>
            </button>
          `;
        }).join('')}
      </div>

      <!-- 核心入口二：刷题与全真模拟 -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin:28px 0 12px;">
        <h2 style="margin:0;font-size:18px;">二、专项提分刷题 &amp; 全真模拟实战</h2>
      </div>
      <div class="module-grid" style="margin-top:0;">
        <button type="button" class="module-entry" data-jump-route="exam-types" data-jump-subtab="cloze">
          <div class="module-entry-head">
            <h3>按期末 6 大题型逐步击破（目录重点专版）</h3>
            <span class="pill pill-toc-star">★ 紧扣目录标星/重/难</span>
          </div>
          <p>${(EXAM_TYPES.cloze || []).length} 条目录重点挖空、${(EXAM_TYPES.choiceTables || []).length} 张易混对比表+${(EXAM_TYPES.choiceQuestions || []).length} 单选、${(EXAM_TYPES.judgements || []).length} 陷阱判断、${(EXAM_TYPES.shortAnswers || []).length} 简答口诀、${((EXAM_TYPES.calculations && EXAM_TYPES.calculations.formulas) || []).length} 组公式+${((EXAM_TYPES.calculations && EXAM_TYPES.calculations.workedExamples) || []).length} 道原例与作业精讲+在线验算台、${(EXAM_TYPES.essays || []).length} 篇总分总论述范文。</p>
        </button>

        <button type="button" class="module-entry" data-jump-route="mock-exams" data-jump-mock="exam-a">
          <div class="module-entry-head">
            <h3>两套 100 分全真期末模拟卷（A / B 卷）</h3>
            <span class="pill pill-purple">自动判分 + PDF打印</span>
          </div>
          <p>全面重写！A 卷紧扣全 8 章目录标星/标重核心主干，B 卷深挖目录重点细微陷阱与 4 次课后作业。客观题 50 分一键判分，主观题 50 分采分点自评核算。</p>
        </button>
      </div>
    `;
  }

  // ========================================================================
  // 视图 1：按章节一站式精学（标色重点 + 大白话 + 真实插画 + 关联术语合一）
  // ========================================================================
  function renderChapterView() {
    const chId = state.activeChapter;
    const chObj = CHAPTER_MAP[chId] || CHAPTERS[0];
    const chIdx = CHAPTERS.findIndex(c => c.id === chObj.id);
    const prevCh = chIdx > 0 ? CHAPTERS[chIdx - 1] : null;
    const nextCh = chIdx < CHAPTERS.length - 1 ? CHAPTERS[chIdx + 1] : null;

    const allInChapter = HIGHLIGHTS.filter(h => h.chapter === chObj.id);
    const filtered = allInChapter.filter(h => {
      if (state.chOnlyStar3 && h.importance < 3) return false;
      if (state.chOnlyTocStar && !h.tocMark) return false;
      if (state.chOnlyTodo && state.mastered[h.id]) return false;
      return true;
    });

    const cm = getChapterMastery(chObj.id);
    const chFigs = DIAGRAMS.filter(d => d.chapter === chObj.id).length;
    const chTerms = DICTIONARY.filter(d => d.chapter === chObj.id).length;
    const chTocStarCount = allInChapter.filter(h => !!h.tocMark).length;

    const colorPillMap = {
      red: 'pill-red',
      blue: 'pill-blue',
      amber: 'pill-amber',
      green: 'pill-green'
    };

    return `
      <!-- 章节顶部导学卡 -->
      <section class="chapter-hero">
        <div class="chapter-hero-top">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="pill pill-blue">一站式图文精学</span>
              <span class="pill pill-amber">${chObj.tag}</span>
              <span class="pill pill-green">${allInChapter.length} 标色考点 · ${chFigs} 实景图 · ${chTerms} 核心术语</span>
            </div>
            <h1 class="page-title" style="font-size:25px;">${chObj.num} · ${chObj.title}</h1>
            <p style="margin:6px 0 0;font-size:12.5px;font-family:var(--font-mono);color:var(--text-muted);">
              对应课件：${chObj.files.join(' · ')}（共 ${chObj.pages} 页）
            </p>
            ${(chObj.tocPriority && chObj.tocPriority.length) ? `
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:9px;">
                <span style="font-size:12px;font-weight:700;color:var(--text-muted);">原课件目录重点标记：</span>
                ${chObj.tocPriority.map(tp => `<span class="pill ${tp.includes('★') || tp.includes('重') ? 'pill-toc-star' : tp.includes('难') ? 'pill-purple' : 'pill-amber'}">${tp}</span>`).join('')}
              </div>
            ` : ''}
          </div>
          <div style="min-width:170px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);margin-bottom:5px;">
              <span>本章掌握进度</span>
              <strong class="mono" style="color:var(--text-primary);">${cm.done} / ${cm.total} (${cm.pct}%)</strong>
            </div>
            <div class="progress-bar-track"><div class="progress-bar-value" style="width:${cm.pct}%"></div></div>
          </div>
        </div>

        <!-- 本章知识点快捷定位条（带★标记目录重点、🖼标记含实景配图） -->
        <div class="chapter-toc-strip">
          ${allInChapter.map((h, i) => {
            const hasFig = !!(HIGHLIGHT_DIAGRAMS_MAP[h.id] && HIGHLIGHT_DIAGRAMS_MAP[h.id].length);
            const isToc = !!h.tocMark;
            return `<button type="button" class="toc-pill ${hasFig ? 'has-fig' : ''} ${isToc ? 'is-toc-star' : ''}" data-scroll-to="${h.id}">
              <span class="mono" style="opacity:0.65;">${i + 1}.</span>
              ${isToc ? '<span style="color:var(--pill-red-text);font-weight:700;">★</span>' : ''}
              <span>${h.title.length > 20 ? h.title.slice(0, 20) + '…' : h.title}</span>
            </button>`;
          }).join('')}
          ${chObj.id === 'ch5' ? `<button type="button" class="toc-pill is-toc-star" data-scroll-to="ch5-calc-mastery" style="font-weight:700;">🔥 第5章计算保姆级专题 &amp; 16点大作业</button>` : ''}
        </div>
      </section>

      <!-- 极简筛选栏 -->
      <div class="toolbar">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${chTocStarCount > 0 ? `<button type="button" class="chip ${state.chOnlyTocStar ? 'active' : ''}" id="toggleChTocStar">★ 仅看目录标星/重/难 (${chTocStarCount})</button>` : ''}
          <button type="button" class="chip ${state.chOnlyStar3 ? 'active' : ''}" id="toggleChStar3">仅看 ⭐⭐⭐ 必考</button>
          <button type="button" class="chip ${state.chOnlyTodo ? 'active' : ''}" id="toggleChTodo">仅看待巩固</button>
          <button type="button" class="chip ${state.expandAllTerms ? 'active' : ''}" id="toggleExpandAllTerms">
            ${state.expandAllTerms ? '收起全部术语详情' : '展开全部术语详情'}
          </button>
        </div>
        <button type="button" class="icon-btn" data-jump-route="exam-types" data-jump-subtab="${chObj.id === 'ch5' ? 'calc' : 'cloze'}" data-jump-et-ch="${chObj.id}">
          ${chObj.id === 'ch5' ? '🧮 打开第5章全套在线验算台 →' : `🎯 去刷${chObj.num}对应填空/选择/判断 →`}
        </button>
      </div>

      ${filtered.length === 0
        ? `<div class="card" style="text-align:center;color:var(--text-muted);padding:44px;">本章当前筛选下暂无待巩固考点，太棒了！点击上方筛选按钮可显示本章全部内容。</div>`
        : filtered.map((item, idx) => {
          const figs = HIGHLIGHT_DIAGRAMS_MAP[item.id] || [];
          const termIds = HIGHLIGHT_TERMS_MAP[item.id] || [];
          const terms = termIds.map(id => DICT_MAP[id]).filter(Boolean);

          return `
            <article class="kp-card ${state.mastered[item.id] ? 'is-mastered' : ''}" id="${item.id}">
              <!-- 头部标签 + 标题 + 掌握打卡 -->
              <div class="hl-card-header">
                <div>
                  <div class="hl-card-title-row">
                    ${item.tocMark ? `<span class="pill pill-toc-star">★ ${item.tocMark}</span>` : ''}
                    <span class="pill ${colorPillMap[item.colorTag] || 'pill-red'}">【${item.colorLabel}】</span>
                    <span class="pill pill-amber">${starsHTML(item.importance)}</span>
                    ${figs.length ? '<span class="pill pill-green">含真实插画</span>' : ''}
                    <span style="font-size:12px;font-family:var(--font-mono);color:var(--text-faint);">${item.source}</span>
                  </div>
                  <h2 class="hl-card-title" style="margin-top:8px;font-size:17.5px;">${idx + 1}. ${item.title}</h2>
                </div>
                ${masteryBtnHTML(item.id)}
              </div>

              <!-- 三段式精讲：教材原话 + 一句话大白话 + 生活/工程类比 -->
              <div class="tri-block">
                <div class="tri-row">
                  <div class="tri-label">教材原话</div>
                  <div>${renderRichMath(item.original)}</div>
                </div>
                <div class="tri-row">
                  <div class="tri-label">大白话秒懂</div>
                  <div class="tri-plain">${renderRichMath(item.plain)}</div>
                </div>
                <div class="tri-row">
                  <div class="tri-label">生活/工程类比</div>
                  <div class="tri-analogy">${renderRichMath(item.analogy)}</div>
                </div>
              </div>

              <!-- 原位嵌入：对应真实立体插画 / 高清原理图 -->
              ${figs.map(fig => `
                <div class="kp-figure" id="${fig.id}">
                  <div class="kp-figure-head">
                    <span class="kp-figure-title">
                      <span>🖼</span>
                      <span>${fig.title}</span>
                    </span>
                    <button type="button" class="icon-btn" data-zoom-diag="${fig.id}" style="height:28px;font-size:12px;">🔍 全屏放大看细节</button>
                  </div>
                  <div class="kp-figure-stage ${fig.kind === 'photo-art' ? 'is-photo-art' : 'is-svg-diagram'}" data-zoom-diag="${fig.id}" title="点击全屏放大查看">
                    ${fig.svg}
                  </div>
                  <div class="kp-figure-caption"><strong>📖 看图抓重点：</strong>${fig.caption}</div>
                </div>
              `).join('')}

              <!-- 原位嵌入：本知识点相关易混术语 / 口诀速记卡片 -->
              ${terms.length ? `
                <div class="kp-terms-section">
                  <div class="kp-terms-label">
                    <span>💡</span>
                    <span>本节必懂易混术语与口诀（点击展开避坑与标准定义）</span>
                  </div>
                  <div class="kp-terms-grid">
                    ${terms.map(t => {
                      const isOpen = state.expandAllTerms || !!state.openTerms[t.id];
                      return `
                        <div class="inline-term-card ${isOpen ? 'open' : ''}" id="${t.id}">
                          <button type="button" class="inline-term-head" data-term-toggle="${t.id}">
                            <div style="min-width:0;">
                              <div class="inline-term-name">${t.term}</div>
                              <div class="inline-term-brief"><strong>大白话：</strong>${renderRichMath(t.plain)}</div>
                            </div>
                            <svg class="qa-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                          </button>
                          <div class="inline-term-body">
                            <div><strong>标准定义：</strong>${renderRichMath(t.definition)}</div>
                            <div><strong>工程类比：</strong>${renderRichMath(t.analogy)}</div>
                            <div style="color:var(--pill-red-text);"><strong>⚠ 避坑提示：</strong>${renderRichMath(t.pitfall)}</div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px;flex-wrap:wrap;">
                              <div class="mnemonic-box" style="margin:0;flex:1;">💡 口诀：${renderRichMath(t.mnemonic)}</div>
                              ${masteryBtnHTML(t.id)}
                            </div>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : ''}
            </article>
          `;
        }).join('')}

      ${chObj.id === 'ch5' ? renderCh5CalculationDeepDive('ch5') : ''}

      <!-- 章节底部无缝切换条 -->
      <div class="chapter-pager">
        ${prevCh
          ? `<button type="button" class="icon-btn" data-open-chapter="${prevCh.id}">← 上一章：${prevCh.num} ${prevCh.title}</button>`
          : `<button type="button" class="icon-btn" data-jump-route="overview">← 返回总览</button>`}
        ${nextCh
          ? `<button type="button" class="icon-btn primary" data-open-chapter="${nextCh.id}">下一章：${nextCh.num} ${nextCh.title} →</button>`
          : `<button type="button" class="icon-btn primary" data-jump-route="exam-types" data-jump-subtab="cloze">全书学完！去按 6 大题型刷题 →</button>`}
      </div>
    `;
  }

  // ========================================================================
  // 🔥 第 5 章计算题保姆级通关专题（同步嵌入第 5 章精学 & 计算题专区）
  // ========================================================================
  function renderCh5CalculationDeepDive(context) {
    const deep = EXAM_TYPES.calculations && EXAM_TYPES.calculations.ch5DeepDive;
    if (!deep) return '';
    const hw = deep.homework16;
    const hwFig = DIAGRAMS.find(d => d.id === 'fig-ch5-hw16');
    const activeTab = state.ch5TableTab || 't54';
    const curTbl = deep.tables[activeTab] || deep.tables.t54;
    const secId = context === 'ch5' ? 'ch5-calc-mastery' : 'calc-ch5-mastery';

    return `
      <section class="ch5-deep-dive" id="${secId}">
        <div class="ch5-deep-head">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="pill pill-toc-star">★ 第5章期末计算题主战场</span>
              <span class="pill pill-red">5.3 全部 8 节标 ※ · 必考计算</span>
            </div>
            <h2 style="margin:0;font-size:20px;line-height:1.35;">第 5 章计算题保姆级讲透：公式全景 + 4 张必查分级表 + 16 点课后大作业全解</h2>
            <p style="margin:6px 0 0;font-size:13.5px;color:var(--text-secondary);">
              期末计算题核心出题源！一页打通“变化性质（3法）”与“变化程度（5法）”全套公式、查表标准与课后 16 点金矿作业完整手算过程。
            </p>
          </div>
          ${context === 'ch5'
            ? `<button type="button" class="icon-btn primary" data-jump-route="exam-types" data-jump-subtab="calc" data-load-hw16="1">🧮 打开在线验算台跑 16 点作业 →</button>`
            : `<button type="button" class="icon-btn primary" data-var-preset="2, 4, 3, 7, 1, 6, 4, 9, 6, 7, 3, 8, 1, 6, 2, 3" data-scroll-to="calcWidgetBox">⚡ 一键载入 16 点作业到上方验算台</button>`}
        </div>

        <!-- 1. 八大数学表征方法全景对照表（变化性质 vs 变化程度） -->
        <div class="ch5-sub-block">
          <div class="ch5-sub-title">一、第 5 章 8 大数学表征方法全景对照（一眼分清：谁管“变化性质”？谁管“变化程度”？）</div>
          <div class="hw-table-wrap">
            <table class="hw-table">
              <thead>
                <tr>
                  <th style="width:78px;">归属维度</th>
                  <th style="width:180px;">课件方法（全标※）</th>
                  <th style="width:210px;">核心公式</th>
                  <th>大白话作用（测什么）</th>
                  <th>考场必记易错点与局限</th>
                </tr>
              </thead>
              <tbody>
                ${deep.roadmap.map(r => `
                  <tr>
                    <td><span class="pill ${r.cat === '变化性质' ? 'pill-blue' : 'pill-amber'}">${r.cat}</span></td>
                    <td><strong>${r.method}</strong></td>
                    <td class="mono" style="font-size:12px;color:var(--accent-text);">${r.formula}</td>
                    <td>${r.role}</td>
                    <td style="color:var(--pill-red-text);font-size:12.5px;">${r.pitfall}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 2. 课件 4 张必查分级标准表（Tab 切换） -->
        <div class="ch5-sub-block">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">
            <div class="ch5-sub-title" style="margin:0;">二、第 5 章必查 4 张分级表（计算完数字必须对照查表写中文结论！）</div>
            <div class="tabs-bar">
              <button type="button" class="tab-btn ${activeTab === 't52' ? 'active' : ''}" data-ch5-tbl="t52">表5-2 (指数 t)</button>
              <button type="button" class="tab-btn ${activeTab === 't53' ? 'active' : ''}" data-ch5-tbl="t53">表5-3 (单项 C₁/C₂)</button>
              <button type="button" class="tab-btn ${activeTab === 't54' ? 'active' : ''}" data-ch5-tbl="t54">表5-4 (综合 Ⅰ~Ⅴ类)</button>
              <button type="button" class="tab-btn ${activeTab === 't58' ? 'active' : ''}" data-ch5-tbl="t58">表5-8 (含矿系数 Kp)</button>
            </div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <strong style="font-size:13.8px;color:var(--text-primary);">${curTbl.title}</strong>
            <span class="mono" style="font-size:11.5px;color:var(--text-faint);">来源：${curTbl.source}</span>
          </div>
          <div class="hw-table-wrap">
            <table class="hw-table">
              <thead>
                <tr>${curTbl.headers.map(h => `<th>${h}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${curTbl.rows.map(row => {
                  const isStar = row.some(c => String(c).includes('★') || String(c).includes('原例'));
                  return `<tr class="${isStar ? 'hw-row-highlight' : ''}">${row.map((cell, ci) => `<td class="${ci === 0 ? 'mono' : ''}" style="${ci === 0 ? 'font-weight:700;text-align:center;' : ''}">${cell}</td>`).join('')}</tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 3. 课后经典大作业全解：16 点河北金矿 -->
        <div class="ch5-sub-block">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
            <div class="ch5-sub-title" style="margin:0;">三、${hw.title}</div>
            <span class="mono" style="font-size:11.5px;color:var(--text-faint);">${hw.source}</span>
          </div>
          <div style="background:var(--bg-subtle);border:1px solid var(--border-subtle);border-radius:10px;padding:13px 16px;font-size:13.6px;line-height:1.72;margin-bottom:14px;">
            <strong>【完整题干】</strong>${hw.stem}
          </div>

          <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;color:var(--text-primary);">
            📊 表 2 · 某金矿体品位平差与离差平方完整手算答案表（16 行 × 7 列 + 逐点单调性判定）
          </div>
          <div class="hw-table-wrap">
            <table class="hw-table hw-table-compact">
              <thead>
                <tr>
                  <th>编号</th>
                  <th>品位 C<br><span style="font-weight:400;font-size:11px;">(×10⁻⁶)</span></th>
                  <th>平差样品号</th>
                  <th>一次平差<br>C₁</th>
                  <th>二次平差<br>C₂</th>
                  <th>品位离差平方<br>(Cᵢ - C̄)²</th>
                  <th>二次平差离差平方<br>(C₂ᵢ - C̄₂)²</th>
                  <th>原始 vs C₂ 拐点与相依判定</th>
                </tr>
              </thead>
              <tbody>
                ${hw.table2Rows.map(r => {
                  const isPeak = r[0] === 8 || r[0] === 4 || r[0] === 5;
                  return `
                    <tr class="${r[0] === 8 ? 'hw-row-highlight' : ''}">
                      <td class="mono" style="text-align:center;font-weight:700;">${r[0]}</td>
                      <td class="mono" style="text-align:center;font-weight:700;">${r[1]}</td>
                      <td class="mono" style="text-align:center;">${r[2]}</td>
                      <td class="mono" style="text-align:center;">${r[3]}</td>
                      <td class="mono" style="text-align:center;font-weight:700;color:${isPeak ? 'var(--pill-red-text)' : 'var(--accent-text)'};">${r[4]}</td>
                      <td class="mono" style="text-align:center;">${r[5]}</td>
                      <td class="mono" style="text-align:center;">${r[6]}</td>
                      <td style="font-size:12px;">${r[7]}</td>
                    </tr>
                  `;
                }).join('')}
                <tr class="hw-row-summary">
                  <td colspan="1" style="text-align:center;"><strong>合计/均值</strong></td>
                  <td class="mono" style="text-align:center;">Σ=<strong>${hw.summaryRow.sumC}</strong><br>C̄=<strong>${hw.summaryRow.meanC}</strong></td>
                  <td style="text-align:center;font-size:11.5px;">均值严格守恒<br>C̄=C̄₁=C̄₂=4.50</td>
                  <td class="mono" style="text-align:center;">Σ=${hw.summaryRow.sumC1}</td>
                  <td class="mono" style="text-align:center;">Σ=<strong>72.00</strong><br>C̄₂=<strong>4.50</strong></td>
                  <td class="mono" style="text-align:center;"><strong>Σ = ${hw.summaryRow.sumD1}</strong><br><span style="font-size:11px;">σ=2.53, V=56.2%</span></td>
                  <td class="mono" style="text-align:center;"><strong>Σ = ${hw.summaryRow.sumD2}</strong><br><span style="font-size:11px;">降幅 76.8%!</span></td>
                  <td style="font-size:12px;"><strong>原始：14折返 / 0相依</strong><br><strong>C₂：3拐点(4,5,8) / 11相依</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="ch5-pitfall-note">${hw.pitfallTip}</div>

          ${(context === 'calc' && hwFig) ? `
            <div class="kp-figure" style="margin:16px 0;">
              <div class="kp-figure-head">
                <span class="kp-figure-title"><span>📈</span><span>${hwFig.title}</span></span>
                <button type="button" class="icon-btn" data-zoom-diag="${hwFig.id}" style="height:28px;font-size:12px;">🔍 全屏放大看细节</button>
              </div>
              <div class="kp-figure-stage is-svg-diagram" data-zoom-diag="${hwFig.id}" title="点击全屏放大查看">${hwFig.svg}</div>
              <div class="kp-figure-caption"><strong>📖 看图抓重点：</strong>${hwFig.caption}</div>
            </div>
          ` : ''}

          <!-- 4 大必做任务分步详解 -->
          <div class="step-list" style="margin-top:14px;">
            ${hw.fourParts.map(pt => `
              <div class="step-item">
                <div class="step-head">${pt.title}</div>
                <div class="step-plain">${pt.plain}</div>
                <div class="formula-math-box" style="margin:6px 0 0;padding:10px 14px;">${renderMath(pt.math, true)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // ========================================================================
  // 视图 2：按期末 6 大题型逐步击破
  // ========================================================================
  function formatClozeText(str) {
    return escapeHTML(str).replace(/\{\{([^}]+)\}\}/g, (_, ans) => {
      return `<span class="cloze-blank" title="悬停或点击显示答案">${ans}</span>`;
    });
  }

  function renderExamTypes() {
    const tabs = [
      { id: 'cloze', label: '一、填空题', score: '20分' },
      { id: 'choice', label: '二、选择题', score: '20分' },
      { id: 'judge', label: '三、判断题', score: '10分' },
      { id: 'short', label: '四、简答题', score: '20分' },
      { id: 'calc', label: '五、计算题', score: '10分' },
      { id: 'essay', label: '六、论述题', score: '20分' }
    ];

    let bodyHTML = '';
    const ch = state.examTypeChapter;

    if (state.examTypeTab === 'cloze') {
      const list = (EXAM_TYPES.cloze || []).filter(it => ch === 'all' || it.chapter === ch);
      bodyHTML = `
        <div class="toolbar">
          ${renderChapterChips(ch, 'et-chapter')}
          <button type="button" class="icon-btn ${state.clozeRevealAll ? 'primary' : ''}" id="toggleClozeAllBtn">
            ${state.clozeRevealAll ? '🙈 隐藏全部答案' : '👁 一键显示全部答案'}
          </button>
        </div>
        <div class="${state.clozeRevealAll ? 'cloze-reveal-all' : ''}">
          ${list.map((it, idx) => `
            <div class="cloze-item" id="${it.id}">
              <div class="cloze-body">
                <span class="mono" style="color:var(--text-faint);margin-right:8px;">${String(idx + 1).padStart(2, '0')}</span>
                ${formatClozeText(it.text)}
              </div>
              <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;">
                <span class="pill pill-gray">${chapterLabel(it.chapter)}</span>
                <span class="pill ${/[★重难]|作业|重点/.test(it.tag) ? 'pill-toc-star' : 'pill-blue'}">${it.tag}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (state.examTypeTab === 'choice') {
      const tables = (EXAM_TYPES.choiceTables || []).filter(t => ch === 'all' || t.chapter === ch);
      const mcqs = (EXAM_TYPES.choiceQuestions || []).filter(q => ch === 'all' || q.chapter === ch);
      bodyHTML = `
        <div class="toolbar">
          ${renderChapterChips(ch, 'et-chapter')}
          <span class="pill pill-blue">${tables.length} 张对比表 · ${mcqs.length} 道精选单选</span>
        </div>
        <h3 style="margin:6px 0 12px;font-size:16.5px;">A. 易混概念对比速查表（含典型易错提示）</h3>
        ${tables.map(t => `
          <div class="card" id="${t.id}">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <strong style="font-size:15.5px;">${t.title}</strong>
              <span class="pill pill-gray">${chapterLabel(t.chapter)}</span>
            </div>
            <div class="table-wrap">
              <table class="acad-table">
                <thead><tr>${t.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
                <tbody>
                  ${t.rows.map(r => `<tr>${r.map((cell, i) => i === 0 ? `<td><strong>${cell}</strong></td>` : `<td>${cell}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
            <div style="background:var(--pill-red-bg);border:1px solid var(--pill-red-border);border-radius:8px;padding:10px 14px;font-size:13.3px;color:var(--pill-red-text);">
              <strong>⚠ 易错点提示：</strong>
              <ul style="margin:6px 0 0;padding-left:18px;">
                ${t.pitfalls.map(p => `<li style="margin-bottom:3px;">${p}</li>`).join('')}
              </ul>
            </div>
          </div>
        `).join('')}
        <h3 style="margin:28px 0 12px;font-size:16.5px;">B. 高频选择题即测即判（共 ${mcqs.length} 题）</h3>
        ${mcqs.map((q, idx) => {
          const picked = state.mcqAnswers[q.id];
          return `
            <div class="mcq-card" id="${q.id}">
              <div style="display:flex;justify-content:space-between;gap:10px;margin-bottom:10px;align-items:flex-start;">
                <div style="font-size:14.8px;font-weight:600;">${idx + 1}. ${q.stem}</div>
                <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;flex-shrink:0;">
                  ${q.tocTag ? `<span class="pill pill-toc-star">${q.tocTag}</span>` : ''}
                  <span class="pill pill-gray">${chapterLabel(q.chapter)}</span>
                </div>
              </div>
              <div class="exam-options">
                ${q.options.map(opt => {
                  const letter = opt.trim()[0];
                  let cls = 'exam-option';
                  if (picked) {
                    if (letter === q.answer) cls += ' opt-correct';
                    else if (letter === picked) cls += ' opt-wrong';
                  }
                  return `<button type="button" class="${cls}" data-mcq-id="${q.id}" data-mcq-opt="${letter}">${opt}</button>`;
                }).join('')}
              </div>
              ${picked ? `
                <div class="exam-explain-box">
                  <strong>${picked === q.answer ? '✅ 回答正确！' : `❌ 回答有误，正确答案：${q.answer}`}</strong><br/>
                  ${q.explain}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      `;
    } else if (state.examTypeTab === 'judge') {
      const list = (EXAM_TYPES.judgements || []).filter(j => ch === 'all' || j.chapter === ch);
      const answeredCount = list.filter(j => state.judgeAnswers[j.id] !== undefined).length;
      const rightCount = list.filter(j => state.judgeAnswers[j.id] === j.answer).length;
      bodyHTML = `
        <div class="toolbar">
          ${renderChapterChips(ch, 'et-chapter')}
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="pill pill-green">已自测 ${answeredCount}/${list.length} · 正确 ${rightCount}</span>
            <button type="button" class="icon-btn" id="resetJudgeBtn">↺ 重置自测</button>
          </div>
        </div>
        ${list.map((j, idx) => {
          const picked = state.judgeAnswers[j.id];
          const answered = picked !== undefined;
          const trueCls = answered ? (j.answer === true ? 'picked-correct' : (picked === true ? 'picked-wrong' : '')) : '';
          const falseCls = answered ? (j.answer === false ? 'picked-correct' : (picked === false ? 'picked-wrong' : '')) : '';
          return `
            <div class="judge-card ${answered ? 'answered' : ''}" id="${j.id}">
              <div class="judge-top">
                <div class="judge-stmt">
                  <span class="mono" style="color:var(--text-faint);margin-right:8px;">${String(idx + 1).padStart(2, '0')}</span>
                  ${j.stmt}
                  ${j.tocTag ? `<span class="pill pill-toc-star" style="margin-left:8px;">${j.tocTag}</span>` : ''}
                  <span class="pill pill-gray" style="margin-left:6px;">${chapterLabel(j.chapter)}</span>
                </div>
                <div class="judge-actions">
                  <button type="button" class="judge-btn ${trueCls}" data-judge-id="${j.id}" data-judge-val="true">✓ 正确</button>
                  <button type="button" class="judge-btn ${falseCls}" data-judge-id="${j.id}" data-judge-val="false">✕ 错误</button>
                </div>
              </div>
              <div class="judge-explain">
                <strong>${picked === j.answer ? '✅ 判断准确：' : '❌ 踩坑提醒：'}</strong>${j.correction}
              </div>
            </div>
          `;
        }).join('')}
      `;
    } else if (state.examTypeTab === 'short') {
      const list = (EXAM_TYPES.shortAnswers || []).filter(s => ch === 'all' || s.chapter === ch);
      bodyHTML = `
        <div class="toolbar">
          ${renderChapterChips(ch, 'et-chapter')}
          <div style="display:flex;gap:8px;">
            <button type="button" class="icon-btn" id="expandAllShortBtn">展开全部</button>
            <button type="button" class="icon-btn" id="collapseAllShortBtn">收起全部</button>
          </div>
        </div>
        ${list.map((s, idx) => {
          const isOpen = state.openQA[s.id] !== false;
          return `
            <div class="qa-card ${isOpen ? 'open' : ''}" id="${s.id}">
              <button type="button" class="qa-header" data-qa-toggle="${s.id}">
                <div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:5px;">
                    ${s.tocTag ? `<span class="pill pill-toc-star">${s.tocTag}</span>` : ''}
                    <span class="pill pill-gray">${chapterLabel(s.chapter)}</span>
                    <span class="pill pill-amber">${starsHTML(s.importance)}</span>
                    <span style="font-size:12px;font-family:var(--font-mono);color:var(--text-faint);">${s.source}</span>
                  </div>
                  <div class="qa-title">${idx + 1}. ${s.question}</div>
                </div>
                <svg class="qa-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="qa-body">
                <ol class="score-points">
                  ${s.points.map((pt, pIdx) => `<li><span class="point-num">${pIdx + 1}</span><span>${pt}</span></li>`).join('')}
                </ol>
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                  <div class="mnemonic-box" style="margin:0;flex:1;">💡 ${s.mnemonic}</div>
                  ${masteryBtnHTML(s.id)}
                </div>
              </div>
            </div>
          `;
        }).join('')}
      `;
    } else if (state.examTypeTab === 'calc') {
      const calc = EXAM_TYPES.calculations || {};
      bodyHTML = `
        <div class="card">
          <strong style="font-size:16px;">🎯 计算题高分 4 步通用套路（稳拿 10/10 分）</strong>
          <div class="step-list">
            ${(calc.playbook || []).map(p => `
              <div class="step-item">
                <div class="step-head">${p.step}</div>
                <div style="font-size:13.8px;color:var(--text-secondary);">${p.desc}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="calc-widget" id="calcWidgetBox">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <strong style="font-size:16px;color:var(--accent-text);">🧮 互动公式验算台（支持一键载入课件例题与课后作业验证）</strong>
            <div class="tabs-bar">
              <button type="button" class="tab-btn ${state.calcToolTab === 'var' ? 'active' : ''}" data-calc-tab="var">矿体变化性全套</button>
              <button type="button" class="tab-btn ${state.calcToolTab === 'reserve' ? 'active' : ''}" data-calc-tab="reserve">第8章断面储量/内插</button>
              <button type="button" class="tab-btn ${state.calcToolTab === 'bore' ? 'active' : ''}" data-calc-tab="bore">换层孔深验算</button>
              <button type="button" class="tab-btn ${state.calcToolTab === 'sample' ? 'active' : ''}" data-calc-tab="sample">切乔特与涂蜡体重</button>
            </div>
          </div>
          <div id="calcWidgetBody" style="margin-top:14px;">${renderCalcToolBody()}</div>
        </div>

        ${renderCh5CalculationDeepDive('calc')}

        <h3 style="margin:26px 0 12px;font-size:16.5px;">A. 全课程计算公式速查表（共 ${(calc.formulas || []).length} 组，含符号物理意义与单位）</h3>
        ${(calc.formulas || []).map((f, idx) => `
          <div class="formula-card" id="${f.id}">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
              <strong style="font-size:15px;">${idx + 1}. ${f.name}</strong>
              <span class="pill pill-gray">${chapterLabel(f.chapter)}</span>
            </div>
            <div class="formula-math-box">${renderMath(f.latex, true)}</div>
            <div class="var-list">
              ${f.vars.map(([sym, desc, unit]) => `
                <div><code style="color:var(--accent-text);font-weight:700;">${escapeHTML(sym)}</code>：${desc} <span class="pill pill-gray" style="font-size:10.5px;padding:0 6px;">${unit}</span></div>
              `).join('')}
            </div>
          </div>
        `).join('')}

        <h3 style="margin:28px 0 12px;font-size:16.5px;">B. 课件原例题 + 课后大作业逐步大白话拆解（共 ${(calc.workedExamples || []).length} 道）</h3>
        ${(calc.workedExamples || []).map(ex => {
          const isOpen = state.openQA[ex.id] !== false;
          return `
            <div class="qa-card ${isOpen ? 'open' : ''}" id="${ex.id}">
              <button type="button" class="qa-header" data-qa-toggle="${ex.id}">
                <div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:5px;">
                    <span class="pill pill-red">${ex.badge}</span>
                    <span class="pill pill-gray">${chapterLabel(ex.chapter)}</span>
                    <span style="font-size:12px;font-family:var(--font-mono);color:var(--text-faint);">${ex.source}</span>
                  </div>
                  <div class="qa-title">${ex.title}</div>
                </div>
                <svg class="qa-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="qa-body">
                <div style="background:var(--bg-subtle);padding:12px 16px;border-radius:8px;font-size:14px;white-space:pre-line;margin-bottom:14px;"><strong>【原题】</strong>${ex.problem}</div>
                <div class="step-list">
                  ${ex.steps.map(st => `
                    <div class="step-item">
                      <div class="step-head">${st.head}</div>
                      <div class="step-plain">${st.plain}</div>
                      <div class="formula-math-box" style="margin:6px 0 0;padding:10px 14px;">${renderMath(st.math, true)}</div>
                    </div>
                  `).join('')}
                </div>
                <div class="calc-result" style="margin-top:12px;"><strong>✅ 规范作答结论：</strong>${ex.conclusion}</div>
              </div>
            </div>
          `;
        }).join('')}

        <h3 style="margin:28px 0 12px;font-size:16.5px;">C. 同类变式巩固训练（点击展开详尽解答）</h3>
        ${(calc.variants || []).map(v => {
          const isOpen = !!state.openQA[v.id];
          return `
            <div class="qa-card ${isOpen ? 'open' : ''}" id="${v.id}">
              <button type="button" class="qa-header" data-qa-toggle="${v.id}">
                <div>
                  <span class="pill pill-blue" style="margin-right:8px;">${chapterLabel(v.chapter)}</span>
                  <span class="qa-title">${v.title}</span>
                </div>
                <svg class="qa-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="qa-body">
                <div style="font-size:14.2px;margin-bottom:12px;"><strong>题目：</strong>${v.problem}</div>
                <div class="exam-explain-box" style="white-space:pre-line;margin-top:0;"><strong>详细解答：</strong>\n${v.solution}</div>
              </div>
            </div>
          `;
        }).join('')}
      `;
    } else if (state.examTypeTab === 'essay') {
      const list = (EXAM_TYPES.essays || []).filter(e => ch === 'all' || e.chapter === ch);
      bodyHTML = `
        <div class="toolbar">
          ${renderChapterChips(ch, 'et-chapter')}
          <span class="pill pill-purple">含老师 2 道课后大作业原题高分范文</span>
        </div>
        ${list.map(e => {
          const isOpen = state.openQA[e.id] !== false;
          return `
            <div class="qa-card ${isOpen ? 'open' : ''}" id="${e.id}">
              <button type="button" class="qa-header" data-qa-toggle="${e.id}">
                <div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
                    <span class="pill pill-red">${e.badge}</span>
                    <span class="pill pill-amber">${starsHTML(e.importance)}</span>
                    <span class="pill pill-gray">${chapterLabel(e.chapter)}</span>
                    <span style="font-size:12px;font-family:var(--font-mono);color:var(--text-faint);">${e.source}</span>
                  </div>
                  <div class="qa-title">${e.title}</div>
                </div>
                <svg class="qa-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="qa-body">
                <div style="font-size:13px;font-weight:700;color:var(--text-muted);margin-bottom:8px;">📐 答题框架（总 — 分 — 总）</div>
                <div class="essay-framework">
                  <div class="essay-stage"><strong>一、总起破题</strong>${e.framework.head}</div>
                  <div class="essay-stage"><strong>二、分点精论</strong>${e.framework.body}</div>
                  <div class="essay-stage"><strong>三、总结升华</strong>${e.framework.tail}</div>
                </div>
                <div style="margin-bottom:14px;">
                  <div style="font-size:13px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">🔑 阅卷老师必看专业术语</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    ${e.keywords.map(k => `<span class="pill pill-blue">${k}</span>`).join('')}
                  </div>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                  <span style="font-size:13px;font-weight:700;color:var(--text-muted);">📝 高分参考范文</span>
                  ${masteryBtnHTML(e.id)}
                </div>
                <div class="essay-sample">${escapeHTML(e.sample)}</div>
              </div>
            </div>
          `;
        }).join('')}
      `;
    }

    return `
      <div class="page-header">
        <div class="page-eyebrow">二、专项提分刷题 · 100% 紧扣全 8 章目录标星(★)/「重」「难」重点</div>
        <h1 class="page-title">按期末题型逐步击破（目录重点专版）</h1>
        <p class="page-desc">
          严格按 <strong>填空(20) + 选择(20) + 判断(10) + 简答(20) + 计算(10) + 论述(20)</strong> 命制，全面锚定全 8 章课件目录红星(★)、红色盾牌「重」「难」、第5章全部※节及 4 次课后作业。
        </p>
      </div>

      <div class="tabs-bar" style="margin-bottom:20px;">
        ${tabs.map(t => `
          <button type="button" class="tab-btn ${state.examTypeTab === t.id ? 'active' : ''}" data-et-tab="${t.id}">
            <span>${t.label}</span>
            <span class="mono" style="font-size:11px;opacity:0.75;">${t.score}</span>
          </button>
        `).join('')}
      </div>

      ${bodyHTML}
    `;
  }

  // ---------------------- 在线互动计算器 ----------------------
  function renderCalcToolBody() {
    if (state.calcToolTab === 'var') {
      return `
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;align-items:center;">
          <span style="font-size:12px;color:var(--text-muted);">一键载入课件数据：</span>
          <button type="button" class="chip" data-var-preset="2, 4, 3, 7, 1, 6, 4, 9, 6, 7, 3, 8, 1, 6, 2, 3">🔥 16点课后大作业</button>
          <button type="button" class="chip" data-var-preset="1, 3, 5, 4, 2, 6, 8">7点相依原例 (1,3,5,4,2,6,8)</button>
          <button type="button" class="chip" data-var-preset="2, 4, 3, 7, 1, 6, 4">7点平差原例 (2,4,3,7,1,6,4)</button>
          <button type="button" class="chip" data-var-preset="9, 3, 15, 5, 11, 1, 13, 7">乙组锯齿厚度 (J=2.33)</button>
        </div>
        <label class="field-label" for="calcVarInput">输入等距采样序列（英文逗号或空格分隔，至少 4 个数）：</label>
        <div style="display:flex;gap:8px;">
          <input type="text" id="calcVarInput" class="field-input" value="2, 4, 3, 7, 1, 6, 4, 9, 6, 7, 3, 8, 1, 6, 2, 3" />
          <button type="button" class="icon-btn primary" id="runVarCalcBtn" style="height:auto;padding:0 18px;">实时计算</button>
        </div>
        <div class="calc-result" id="calcVarOut" style="margin-top:12px;"></div>
      `;
    }
    if (state.calcToolTab === 'reserve') {
      return `
        <div style="font-size:13px;font-weight:700;color:var(--text-primary);margin-bottom:8px;">① 平行断面法体积（自动判别 40% 梯形 vs 截锥体）+ 湿度≥3%校正 + 矿石量/金属量</div>
        <div class="calc-grid">
          <div><label class="field-label">较大断面面积 S1 (m²)</label><input type="number" step="10" id="resS1" class="field-input" value="600"/></div>
          <div><label class="field-label">较小断面面积 S2 (m²)</label><input type="number" step="10" id="resS2" class="field-input" value="300"/></div>
          <div><label class="field-label">两平行剖面间距 L (m)</label><input type="number" step="5" id="resL" class="field-input" value="80"/></div>
          <div><label class="field-label">矿石体重 d (t/m³)</label><input type="number" step="0.05" id="resD" class="field-input" value="2.80"/></div>
          <div><label class="field-label">矿石湿度 B (%，≥3%自动校正)</label><input type="number" step="0.5" id="resB" class="field-input" value="0"/></div>
          <div><label class="field-label">S1 / S2 平均品位 C1, C2 (%)</label><div style="display:flex;gap:6px;"><input type="number" step="0.1" id="resC1" class="field-input" value="1.40"/><input type="number" step="0.1" id="resC2" class="field-input" value="0.80"/></div></div>
        </div>
        <div style="font-size:13px;font-weight:700;color:var(--text-primary);margin:10px 0 8px;">② 可采边界计算内插法：x = [(mB - mE) / (mB - mA)] · R</div>
        <div class="calc-grid">
          <div><label class="field-label">不合格工程 mA (% 或 m)</label><input type="number" step="0.05" id="intMA" class="field-input" value="0.20"/></div>
          <div><label class="field-label">合格工程 mB (% 或 m)</label><input type="number" step="0.05" id="intMB" class="field-input" value="0.70"/></div>
          <div><label class="field-label">最低工业指标 mE (% 或 m)</label><input type="number" step="0.05" id="intME" class="field-input" value="0.30"/></div>
          <div><label class="field-label">两工程间距 R (m)</label><input type="number" step="5" id="intR" class="field-input" value="100"/></div>
        </div>
        <button type="button" class="icon-btn primary" id="runReserveCalcBtn">实时计算断面储量与内插边界</button>
        <div class="calc-result" id="calcReserveOut" style="margin-top:12px;"></div>
      `;
    }
    if (state.calcToolTab === 'bore') {
      return `
        <div class="calc-grid">
          <div><label class="field-label">上回次止孔深 H1 (m)</label><input type="number" step="0.1" id="boreH1" class="field-input" value="20.0"/></div>
          <div><label class="field-label">本回次止孔深 H2 (m)</label><input type="number" step="0.1" id="boreH2" class="field-input" value="23.5"/></div>
          <div><label class="field-label">换层上段岩心长 lm (m)</label><input type="number" step="0.1" id="boreLm" class="field-input" value="1.4"/></div>
          <div><label class="field-label">换层下段岩心长 l'm (m)</label><input type="number" step="0.1" id="boreLm2" class="field-input" value="1.4"/></div>
          <div><label class="field-label">上回次残留 l1 (m，无填0)</label><input type="number" step="0.1" id="boreL1" class="field-input" value="0"/></div>
          <div><label class="field-label">本回次残留 l2 (m，无填0)</label><input type="number" step="0.1" id="boreL2" class="field-input" value="0"/></div>
        </div>
        <button type="button" class="icon-btn primary" id="runBoreCalcBtn">计算采取率与换层孔深</button>
        <div class="calc-result" id="calcBoreOut" style="margin-top:12px;"></div>
      `;
    }
    return `
      <div class="calc-grid">
        <div><label class="field-label">缩分前样重 Q1 (kg)</label><input type="number" step="0.1" id="smpQ1" class="field-input" value="32"/></div>
        <div><label class="field-label">缩分系数 K (如铁铜0.2)</label><input type="number" step="0.05" id="smpK" class="field-input" value="0.2"/></div>
        <div><label class="field-label">当前最大粒径 d (mm)</label><input type="number" step="0.5" id="smpD" class="field-input" value="6"/></div>
      </div>
      <div class="calc-grid">
        <div><label class="field-label">涂蜡前块重 W (g)</label><input type="number" step="1" id="waxW" class="field-input" value="450"/></div>
        <div><label class="field-label">涂蜡后总重 W1 (g)</label><input type="number" step="0.1" id="waxW1" class="field-input" value="468.6"/></div>
        <div><label class="field-label">涂蜡排水总体积 V1 (cm³)</label><input type="number" step="1" id="waxV1" class="field-input" value="170"/></div>
      </div>
      <button type="button" class="icon-btn primary" id="runSampleCalcBtn">计算切乔特缩分方案与小体重</button>
      <div class="calc-result" id="calcSampleOut" style="margin-top:12px;"></div>
    `;
  }

  function classifyDependence(c1, c2) {
    if (c2 >= 0.9) return c1 >= 0.7 ? 'Ⅰ类 · 规则变化' : c1 >= 0.3 ? 'Ⅱ类 · 较规则变化' : 'Ⅲ类 · 明显方向性变化';
    if (c2 >= 0.7) return c1 >= 0.5 ? 'Ⅱ类 · 较规则变化' : 'Ⅲ类 · 明显方向性变化';
    if (c2 >= 0.5) return c1 >= 0.5 ? 'Ⅲ类 · 明显方向性变化' : 'Ⅳ类 · 不明显方向性变化';
    return 'Ⅴ类 · 不规则变化';
  }

  function computeVarTool() {
    const inp = document.getElementById('calcVarInput');
    const out = document.getElementById('calcVarOut');
    if (!inp || !out) return;
    const arr = inp.value.split(/[,，\s]+/).map(Number).filter(v => !Number.isNaN(v));
    if (arr.length < 4) { out.innerHTML = '请输入至少 4 个有效数字（用逗号或空格分隔）。'; return; }
    const n = arr.length;
    const mean = arr.reduce((a, b) => a + b, 0) / n;
    const ss = arr.reduce((a, b) => a + (b - mean) ** 2, 0);
    const sd = Math.sqrt(ss / (n - 1));
    const V = mean !== 0 ? (sd / mean) * 100 : 0;

    const smooth3 = a => a.map((_, i) => {
      const val = i === 0 ? (2 * a[0] + a[1]) / 3
        : i === a.length - 1 ? (a[a.length - 2] + 2 * a[a.length - 1]) / 3
          : (a[i - 1] + a[i] + a[i + 1]) / 3;
      return Math.round(val * 100) / 100;
    });
    const s1 = smooth3(arr), s2 = smooth3(s1);
    const meanC2 = Math.round((s2.reduce((a, b) => a + b, 0) / n) * 100) / 100;
    const ssC2 = s2.reduce((a, b) => a + (b - meanC2) ** 2, 0);

    const d1 = [];
    for (let i = 0; i < n - 1; i++) d1.push(arr[i + 1] - arr[i]);
    const signs = d1.map(d => (d > 0 ? 1 : d < 0 ? -1 : 0)).filter(x => x !== 0);
    let turns = 0;
    for (let i = 0; i < signs.length - 1; i++) if (signs[i] !== signs[i + 1]) turns++;
    const tIdx = turns / (n - 2);

    const d2 = [];
    for (let i = 0; i < d1.length - 1; i++) d2.push(d1[i + 1] - d1[i]);
    const d2cp = d2.reduce((a, b) => a + Math.abs(b), 0) / (n - 2);
    const J = mean !== 0 ? d2cp / mean : 0;

    const countMono = a => {
      let c = 0;
      for (let i = 1; i < a.length - 1; i++) {
        if ((a[i - 1] < a[i] && a[i] < a[i + 1]) || (a[i - 1] > a[i] && a[i] > a[i + 1])) c++;
      }
      return c;
    };
    const m1 = countMono(arr), m2 = countMono(s2);
    const C1 = m1 / (n - 2), C2 = m2 / (n - 2);
    const grade = classifyDependence(C1, C2);
    const tGrade = tIdx <= 0.25 ? '规则变化' : tIdx <= 0.5 ? '明显方向性变化' : tIdx <= 0.75 ? '不明显方向性变化' : '不规则变化';

    out.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(168px,1fr));gap:8px;margin-bottom:8px;">
        <div><strong>均值 C̄ / C̄₂：</strong><span class="mono">${mean.toFixed(2)} / ${meanC2.toFixed(2)}</span></div>
        <div><strong>Σ(Cᵢ-C̄)² / Σ(C₂ᵢ-C̄₂)²：</strong><span class="mono">${ss.toFixed(2)} / ${ssC2.toFixed(2)}</span></div>
        <div><strong>均方差 σ(n-1)：</strong><span class="mono">${sd.toFixed(2)}</span></div>
        <div><strong>变化系数 V：</strong><span class="mono">${V.toFixed(2)}%</span></div>
        <div><strong>变化性指数 t：</strong><span class="mono">${turns}/${n - 2} = ${tIdx.toFixed(2)}</span> (${tGrade})</div>
        <div><strong>二级差均 Δ''cp / J：</strong><span class="mono">${d2cp.toFixed(2)} / ${J.toFixed(2)}</span></div>
      </div>
      <div style="font-size:13px;line-height:1.8;">
        <div><strong>一次平差 C₁：</strong><span class="mono">${s1.map(x => x.toFixed(2)).join(', ')}</span></div>
        <div><strong>二次平差 C₂：</strong><span class="mono">${s2.map(x => x.toFixed(2)).join(', ')}</span></div>
        <div style="margin-top:4px;display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
          <span><strong>局部相依 C₁ = ${m1}/${n - 2} = ${C1.toFixed(2)}</strong> ｜ <strong>总体相依 C₂ = ${m2}/${n - 2} = ${C2.toFixed(2)}</strong></span>
          <span class="pill pill-green">表 5-4 评定：${grade}</span>
          <span class="pill pill-blue">验算 C₁ + t = ${(C1 + tIdx).toFixed(2)}</span>
        </div>
      </div>
      <details style="margin-top:10px;">
        <summary style="cursor:pointer;font-size:12.5px;font-weight:600;color:var(--accent-text);">📋 展开逐行「表 2」平差与离差平方明细表（共 ${n} 行）</summary>
        <div class="hw-table-wrap" style="margin-top:8px;">
          <table class="hw-table hw-table-compact">
            <thead>
              <tr><th>编号</th><th>C</th><th>平差样号</th><th>C₁</th><th>C₂</th><th>(Cᵢ-C̄)²</th><th>(C₂ᵢ-C̄₂)²</th></tr>
            </thead>
            <tbody>
              ${arr.map((val, i) => {
                const win = i === 0 ? '1,1,2' : i === n - 1 ? `${n - 1},${n},${n}` : `${i},${i + 1},${i + 2}`;
                return `<tr>
                  <td class="mono" style="text-align:center;">${i + 1}</td>
                  <td class="mono" style="text-align:center;">${val}</td>
                  <td class="mono" style="text-align:center;">${win}</td>
                  <td class="mono" style="text-align:center;">${s1[i].toFixed(2)}</td>
                  <td class="mono" style="text-align:center;font-weight:700;">${s2[i].toFixed(2)}</td>
                  <td class="mono" style="text-align:center;">${((val - mean) ** 2).toFixed(2)}</td>
                  <td class="mono" style="text-align:center;">${((s2[i] - meanC2) ** 2).toFixed(2)}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </details>
    `;
  }

  function computeReserveTool() {
    const out = document.getElementById('calcReserveOut');
    if (!out) return;
    const rawS1 = parseFloat(document.getElementById('resS1').value);
    const rawS2 = parseFloat(document.getElementById('resS2').value);
    const L = parseFloat(document.getElementById('resL').value);
    const dRaw = parseFloat(document.getElementById('resD').value);
    const B = parseFloat(document.getElementById('resB').value) || 0;
    const C1 = parseFloat(document.getElementById('resC1').value) || 0;
    const C2 = parseFloat(document.getElementById('resC2').value) || 0;

    const Smax = Math.max(rawS1, rawS2);
    const Smin = Math.min(rawS1, rawS2);
    const diffPct = Smax > 0 ? ((Smax - Smin) / Smax) * 100 : 0;
    const isFrustum = diffPct > 40;
    const V = isFrustum
      ? (L * (rawS1 + rawS2 + Math.sqrt(Math.max(0, rawS1 * rawS2)))) / 3
      : (L * (rawS1 + rawS2)) / 2;
    const dDry = B >= 3 ? dRaw * (1 - B / 100) : dRaw;
    const Q = V * dDry;
    const Cbar = (rawS1 + rawS2) > 0 ? (C1 * rawS1 + C2 * rawS2) / (rawS1 + rawS2) : 0;
    const P = Q * (Cbar / 100);

    const mA = parseFloat(document.getElementById('intMA').value);
    const mB = parseFloat(document.getElementById('intMB').value);
    const mE = parseFloat(document.getElementById('intME').value);
    const R = parseFloat(document.getElementById('intR').value);
    const xDist = (mB - mA) !== 0 ? ((mB - mE) / (mB - mA)) * R : NaN;

    out.innerHTML = `
      <div><strong>① 平行断面法判定：</strong>相对面积差 <span class="mono">${diffPct.toFixed(1)}%</span> ${isFrustum ? '<span class="pill pill-red">&gt;40% → 选用截锥体公式</span>' : '<span class="pill pill-green">&lt;40% → 选用梯形公式</span>'}</div>
      <div style="margin-top:6px;">
        <strong>块段体积 V = <span class="mono" style="color:var(--accent-text);">${V.toFixed(1)} m³</span></strong> ｜
        <strong>采纳体重 = <span class="mono">${dDry.toFixed(3)} t/m³</span></strong>${B >= 3 ? ` (湿度 ${B}%≥3% 已校正)` : ''} ｜
        <strong>面积加权品位 C̄ = <span class="mono">${Cbar.toFixed(2)}%</span></strong>
      </div>
      <div style="margin-top:4px;">
        <strong>矿石储量 Q = <span class="mono">${Q.toFixed(1)} t</span></strong> ｜
        <strong>金属储量 P = <span class="mono" style="color:var(--accent-text);">${P.toFixed(1)} t</span></strong>
      </div>
      <div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-subtle);">
        <strong>② 可采边界内插法：</strong>${!Number.isNaN(xDist) ? `距合格工程 B 的距离 <strong>x = <span class="mono" style="color:var(--accent-text);">${xDist.toFixed(2)} m</span></strong>（距不合格工程 A 为 <span class="mono">${(R - xDist).toFixed(2)} m</span>）` : '请确保 mB ≠ mA。'}
      </div>
    `;
  }

  function computeBoreTool() {
    const out = document.getElementById('calcBoreOut');
    if (!out) return;
    const H1 = parseFloat(document.getElementById('boreH1').value);
    const H2 = parseFloat(document.getElementById('boreH2').value);
    const lm = parseFloat(document.getElementById('boreLm').value);
    const lm2 = parseFloat(document.getElementById('boreLm2').value);
    const l1 = parseFloat(document.getElementById('boreL1').value) || 0;
    const l2 = parseFloat(document.getElementById('boreL2').value) || 0;
    const run = H2 - H1;
    if (!(run > 0) || !(lm + lm2 > 0)) { out.innerHTML = '请确认 H2 > H1 且岩心长度大于 0。'; return; }
    const n = (lm + lm2 - l1) / run;
    const H_top = H1 - l1 + lm / n;
    const H_bot = H2 - l2 - lm2 / n;
    out.innerHTML = `
      <div><strong>本回次进尺：</strong><span class="mono">${run.toFixed(2)} m</span> ｜ <strong>回次采取率 n：</strong><span class="mono">${(n * 100).toFixed(1)}%</span></div>
      <div style="margin-top:6px;">
        <strong>上推式 H = H1 - l1 + lm/n = <span class="mono" style="color:var(--accent-text);">${H_top.toFixed(2)} m</span></strong> ｜
        <strong>下推式 H2 - l2 - l'm/n = <span class="mono">${H_bot.toFixed(2)} m</span></strong>
      </div>
    `;
  }

  function computeSampleTool() {
    const out = document.getElementById('calcSampleOut');
    if (!out) return;
    const Q1 = parseFloat(document.getElementById('smpQ1').value);
    const K = parseFloat(document.getElementById('smpK').value);
    const d = parseFloat(document.getElementById('smpD').value);
    const W = parseFloat(document.getElementById('waxW').value);
    const W1 = parseFloat(document.getElementById('waxW1').value);
    const V1 = parseFloat(document.getElementById('waxV1').value);
    const Q2 = K * d * d;
    const nRaw = Q1 > Q2 ? Math.log(Q1 / Q2) / Math.log(2) : 0;
    const nMax = Math.floor(nRaw);
    const Qrem = Q1 / Math.pow(2, nMax);
    const V2 = (W1 - W) / 0.93;
    const D = (V1 - V2) > 0 ? W / (V1 - V2) : 0;
    out.innerHTML = `
      <div><strong>① 切乔特缩分：</strong>最小可靠质量 Q2 = K·d² = <span class="mono">${Q2.toFixed(2)} kg</span> ｜ log₂(Q1/Q2) = <span class="mono">${nRaw.toFixed(2)}</span> → <strong>最多缩分 ${nMax} 次</strong>，留样 <span class="mono">${Qrem.toFixed(2)} kg</span></div>
      <div style="margin-top:6px;"><strong>② 涂蜡小体重：</strong>蜡体积 V2 = <span class="mono">${V2.toFixed(2)} cm³</span> ｜ 矿石真体积 = <span class="mono">${(V1 - V2).toFixed(2)} cm³</span> → <strong>小体重 D = <span class="mono" style="color:var(--accent-text);">${D.toFixed(2)} g/cm³</span></strong></div>
    `;
  }

  // ========================================================================
  // 视图 3：两套全真期末模拟卷（A/B 卷，严格 100 分）
  // ========================================================================
  function ensureExamRecord(examId) {
    if (!state.exams[examId]) {
      state.exams[examId] = {
        blanks: {}, choices: {}, judges: {}, texts: {}, rubrics: {},
        graded: false, showAllExplains: false, openExplains: {}
      };
    }
    return state.exams[examId];
  }

  function normalizeBlank(str) {
    return String(str || '').trim().toLowerCase()
      .replace(/[（）()《》“”"'’‘、，,。；;\s]/g, '')
      .replace(/～|—|–/g, '~')
      .replace(/×|\*|x/gi, '×');
  }

  function isBlankCorrect(userVal, acceptList) {
    const u = normalizeBlank(userVal);
    if (!u) return false;
    return acceptList.some(a => {
      const target = normalizeBlank(a);
      return u === target || (target.length >= 2 && u.includes(target));
    });
  }

  function computeExamScores(exam, rec) {
    let clozeScore = 0, choiceScore = 0, judgeScore = 0, subjScore = 0;
    exam.sections.cloze.questions.forEach(q => {
      const perBlank = q.score / q.blanks.length;
      q.blanks.forEach((b, bi) => {
        if (isBlankCorrect(rec.blanks[`${q.id}_${bi}`] || '', b.accept)) clozeScore += perBlank;
      });
    });
    exam.sections.choice.questions.forEach(q => {
      if (rec.choices[q.id] === q.answer) choiceScore += q.score;
    });
    exam.sections.judge.questions.forEach(q => {
      if (rec.judges[q.id] === q.answer) judgeScore += q.score;
    });
    ['shortAnswer', 'calculation', 'essay'].forEach(secKey => {
      exam.sections[secKey].questions.forEach(q => {
        q.rubric.forEach((r, ri) => { if (rec.rubrics[`${q.id}_${ri}`]) subjScore += r.pts; });
      });
    });
    const objTotal = clozeScore + choiceScore + judgeScore;
    return {
      clozeScore, choiceScore, judgeScore, objTotal,
      subjScore: Math.round(subjScore * 10) / 10,
      grandTotal: Math.round((objTotal + subjScore) * 10) / 10
    };
  }

  function renderMockExams() {
    const exam = MOCK_EXAMS.find(e => e.id === state.activeMockId) || MOCK_EXAMS[0];
    const rec = ensureExamRecord(exam.id);
    const scores = computeExamScores(exam, rec);
    const explainOpen = qid => rec.showAllExplains || !!rec.openExplains[qid];

    function renderSubjectiveSection(secKey) {
      const sec = exam.sections[secKey];
      return `
        <div class="exam-section-title">
          <span>${sec.title}（${sec.totalPoints} 分）</span>
          <span style="font-size:12.5px;font-weight:400;color:var(--text-muted);">${sec.note}</span>
        </div>
        ${sec.questions.map((q, idx) => {
          const isOpen = explainOpen(q.id);
          const gotPts = q.rubric.reduce((s, r, ri) => s + (rec.rubrics[`${q.id}_${ri}`] ? r.pts : 0), 0);
          return `
            <div class="exam-q-card" id="${q.id}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px;">
                <div class="exam-q-stem" style="margin:0;white-space:pre-line;"><strong>${idx + 1}.</strong> ${q.stem}</div>
                <span class="pill pill-blue" style="flex-shrink:0;">${q.score} 分</span>
              </div>
              <textarea class="exam-textarea" data-exam-text="${q.id}" placeholder="在此输入你的作答草稿（自动保存，展开解析后可按采分点勾选自评得分）...">${escapeHTML(rec.texts[q.id] || '')}</textarea>
              <div class="no-print" style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;">
                <span style="font-size:12px;color:var(--text-muted);">当前自评得分：<strong class="mono">${Math.round(gotPts * 10) / 10} / ${q.score}</strong> 分</span>
                <button type="button" class="icon-btn" data-toggle-explain="${q.id}">${isOpen ? '收起解析与采分点' : '展开采分点与大白话解析'}</button>
              </div>
              ${isOpen ? `
                <div class="exam-explain-box">
                  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                    <span class="pill pill-gray">对应课件：${q.source}</span>
                    <span class="pill pill-amber">大白话解析：${q.plain}</span>
                  </div>
                  <div class="rubric-box">
                    <div style="font-size:12.5px;font-weight:700;color:var(--text-primary);margin-bottom:6px;">📋 标准答案与采分点（勾选你答出的要点，系统自动计入总分）：</div>
                    ${q.rubric.map((r, ri) => {
                      const rk = `${q.id}_${ri}`;
                      return `
                        <label class="rubric-item">
                          <input type="checkbox" class="no-print" data-exam-rubric="${rk}" ${rec.rubrics[rk] ? 'checked' : ''} />
                          <span class="rubric-pts">${r.pts}分</span>
                          <span>${r.text}</span>
                        </label>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      `;
    }

    return `
      <div class="print-only-header">
        <h2 style="margin:0 0 6px;">${exam.title}</h2>
        <div style="font-size:11pt;color:#4B5563;">闭卷考试 ｜ 考试时间：${exam.duration} ｜ 满分：${exam.totalScore} 分</div>
        <div style="margin-top:10px;font-size:10.5pt;">班级：____________　　姓名：____________　　学号：________________　　得分：________</div>
      </div>

      <div class="page-header no-print">
        <div class="page-eyebrow">三、100 分全真期末模拟实战</div>
        <h1 class="page-title">两套全真期末模拟卷</h1>
        <p class="page-desc">
          严格按闭卷期末结构命制（填空20 + 选择20 + 判断10 + 简答20 + 计算10 + 论述20 = 100分）。客观题一键自动判分，主观题支持采分点勾选自评，所有答案自动本地保存。
        </p>
      </div>

      <div class="exam-banner no-print">
        <div>
          <div class="tabs-bar" style="margin-bottom:10px;">
            ${MOCK_EXAMS.map(e => `
              <button type="button" class="tab-btn ${e.id === exam.id ? 'active' : ''}" data-mock-switch="${e.id}">
                模拟卷 ${e.code}（${e.code === 'A' ? '基础与标色重点' : '综合拔高与陷阱'}）
              </button>
            `).join('')}
          </div>
          <div style="font-size:16px;font-weight:700;">${exam.title}</div>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">${exam.subtitle} · 限时 ${exam.duration} · 满分 ${exam.totalScore} 分</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="icon-btn primary" id="gradeExamBtn">✅ 客观题一键判分</button>
          <button type="button" class="icon-btn" id="toggleAllExplainBtn">${rec.showAllExplains ? '🙈 收起全部解析' : '📖 一键展开全部解析'}</button>
          <button type="button" class="icon-btn" id="printBlankExamBtn">🖨 打印空白卷</button>
          <button type="button" class="icon-btn" id="printFullExamBtn">📄 打印含解析版</button>
          <button type="button" class="icon-btn" id="resetExamBtn">↺ 重置本卷</button>
        </div>
      </div>

      ${rec.graded || scores.subjScore > 0 ? `
        <div class="score-summary-bar">
          <div>
            <div style="font-size:12px;color:var(--accent-text);font-weight:600;">模拟卷 ${exam.code} 实时成绩报告</div>
            <div style="font-size:22px;font-weight:700;font-family:var(--font-mono);color:var(--text-primary);margin-top:2px;">
              总估分：${scores.grandTotal} / 100 分
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;font-size:13px;">
            <span class="pill pill-blue">填空 ${scores.clozeScore}/20</span>
            <span class="pill pill-blue">选择 ${scores.choiceScore}/20</span>
            <span class="pill pill-blue">判断 ${scores.judgeScore}/10</span>
            <span class="pill pill-green">客观合计 ${scores.objTotal}/50</span>
            <span class="pill pill-purple">主观自评 ${scores.subjScore}/50</span>
          </div>
        </div>
      ` : ''}

      <div class="exam-section-title">
        <span>${exam.sections.cloze.title}（${exam.sections.cloze.totalPoints} 分）</span>
        <span style="font-size:12.5px;font-weight:400;color:var(--text-muted);">${exam.sections.cloze.note}</span>
      </div>
      ${exam.sections.cloze.questions.map((q, idx) => {
        const isOpen = explainOpen(q.id);
        let cardCls = 'exam-q-card';
        if (rec.graded) {
          const allOk = q.blanks.every((b, bi) => isBlankCorrect(rec.blanks[`${q.id}_${bi}`], b.accept));
          cardCls += allOk ? ' graded-correct' : ' graded-wrong';
        }
        return `
          <div class="${cardCls}" id="${q.id}">
            <div style="display:flex;justify-content:space-between;gap:10px;">
              <div class="exam-q-stem" style="margin-bottom:8px;"><strong>${idx + 1}.</strong> ${q.stem}</div>
              <span class="pill pill-gray" style="height:fit-content;">${q.score} 分</span>
            </div>
            <div class="exam-blank-inputs">
              ${q.blanks.map((b, bi) => {
                const k = `${q.id}_${bi}`;
                const val = rec.blanks[k] || '';
                const ok = rec.graded ? isBlankCorrect(val, b.accept) : null;
                const borderStyle = ok === true ? 'border-color:var(--svg-green);' : ok === false ? 'border-color:var(--svg-red);' : '';
                return `
                  <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;">
                    <span class="mono" style="color:var(--text-muted);">${b.label}</span>
                    <input type="text" class="exam-blank-input" style="${borderStyle}" data-exam-blank="${k}" value="${escapeHTML(val)}" placeholder="填写空 ${b.label}" />
                    ${ok === true ? '<span style="color:var(--svg-green);font-weight:700;">✓</span>' : ''}
                    ${ok === false ? `<span style="color:var(--svg-red);font-size:12px;">✕ 参考：${b.display}</span>` : ''}
                  </label>
                `;
              }).join('')}
            </div>
            <div class="no-print" style="text-align:right;margin-top:8px;">
              <button type="button" class="icon-btn" data-toggle-explain="${q.id}">${isOpen ? '收起解析' : '查看解析'}</button>
            </div>
            ${isOpen ? `
              <div class="exam-explain-box">
                <strong>参考答案：</strong>${q.blanks.map(b => `${b.label} ${b.display}`).join('　｜　')}<br/>
                <span class="pill pill-gray" style="margin-top:4px;">对应课件：${q.source}</span>　${q.plain}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}

      <div class="exam-section-title">
        <span>${exam.sections.choice.title}（${exam.sections.choice.totalPoints} 分）</span>
        <span style="font-size:12.5px;font-weight:400;color:var(--text-muted);">${exam.sections.choice.note}</span>
      </div>
      ${exam.sections.choice.questions.map((q, idx) => {
        const picked = rec.choices[q.id];
        const isOpen = explainOpen(q.id);
        let cardCls = 'exam-q-card';
        if (rec.graded) cardCls += (picked === q.answer ? ' graded-correct' : ' graded-wrong');
        return `
          <div class="${cardCls}" id="${q.id}">
            <div style="display:flex;justify-content:space-between;gap:10px;margin-bottom:10px;">
              <div class="exam-q-stem" style="margin:0;"><strong>${idx + 1}.</strong> ${q.stem}</div>
              <span class="pill pill-gray" style="height:fit-content;">${q.score} 分</span>
            </div>
            <div class="exam-options">
              ${q.options.map(opt => {
                const letter = opt.trim()[0];
                let cls = 'exam-option';
                if (rec.graded) {
                  if (letter === q.answer) cls += ' opt-correct';
                  else if (letter === picked) cls += ' opt-wrong';
                } else if (letter === picked) cls += ' selected';
                return `<button type="button" class="${cls}" data-exam-choice="${q.id}" data-choice-val="${letter}">${opt}</button>`;
              }).join('')}
            </div>
            <div class="no-print" style="text-align:right;margin-top:8px;">
              <button type="button" class="icon-btn" data-toggle-explain="${q.id}">${isOpen ? '收起解析' : '查看解析'}</button>
            </div>
            ${isOpen ? `
              <div class="exam-explain-box">
                <strong>正确答案：${q.answer}</strong>　<span class="pill pill-gray">对应课件：${q.source}</span><br/>
                <strong>大白话解析：</strong>${q.plain}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}

      <div class="exam-section-title">
        <span>${exam.sections.judge.title}（${exam.sections.judge.totalPoints} 分）</span>
        <span style="font-size:12.5px;font-weight:400;color:var(--text-muted);">${exam.sections.judge.note}</span>
      </div>
      ${exam.sections.judge.questions.map((q, idx) => {
        const picked = rec.judges[q.id];
        const isOpen = explainOpen(q.id);
        let cardCls = 'exam-q-card';
        if (rec.graded) cardCls += (picked === q.answer ? ' graded-correct' : ' graded-wrong');
        let tCls = 'judge-btn', fCls = 'judge-btn';
        if (rec.graded) {
          if (q.answer === true) tCls += ' picked-correct';
          else if (picked === true) tCls += ' picked-wrong';
          if (q.answer === false) fCls += ' picked-correct';
          else if (picked === false) fCls += ' picked-wrong';
        }
        return `
          <div class="${cardCls}" id="${q.id}">
            <div class="judge-top">
              <div class="exam-q-stem" style="margin:0;">
                <strong>${idx + 1}.</strong> ${q.stem}
                <span class="pill pill-gray" style="margin-left:6px;">${q.score}分</span>
                ${rec.graded ? (picked === q.answer
                  ? '<span class="pill pill-green" style="margin-left:4px;">✓ 判对 +1分</span>'
                  : (picked === undefined
                    ? '<span class="pill pill-red" style="margin-left:4px;">未作答 0分</span>'
                    : '<span class="pill pill-red" style="margin-left:4px;">✕ 判错 0分</span>')) : ''}
              </div>
              <div class="judge-actions">
                <button type="button" class="${tCls}" style="${!rec.graded && picked === true ? 'background:var(--accent-soft);border-color:var(--accent-bright);color:var(--accent-text);' : ''}" data-exam-judge="${q.id}" data-judge-val="true">✓ 正确</button>
                <button type="button" class="${fCls}" style="${!rec.graded && picked === false ? 'background:var(--accent-soft);border-color:var(--accent-bright);color:var(--accent-text);' : ''}" data-exam-judge="${q.id}" data-judge-val="false">✕ 错误</button>
                <button type="button" class="icon-btn no-print" data-toggle-explain="${q.id}">${isOpen ? '收起' : '解析'}</button>
              </div>
            </div>
            ${isOpen ? `
              <div class="exam-explain-box">
                <strong>标准判断：${q.answer ? '✓ 正确' : '✕ 错误'}</strong>　<span class="pill pill-gray">对应课件：${q.source}</span><br/>
                <strong>大白话纠错：</strong>${q.plain}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}

      ${renderSubjectiveSection('shortAnswer')}
      ${renderSubjectiveSection('calculation')}
      ${renderSubjectiveSection('essay')}
    `;
  }

  // ========================================================================
  // 主渲染入口
  // ========================================================================
  function renderCurrentView() {
    const container = document.getElementById('mainContent');
    if (!container) return;

    if (state.route === 'overview') container.innerHTML = renderOverview();
    else if (state.route === 'chapter') container.innerHTML = renderChapterView();
    else if (state.route === 'exam-types') container.innerHTML = renderExamTypes();
    else if (state.route === 'mock-exams') container.innerHTML = renderMockExams();

    if (state.route === 'exam-types' && state.examTypeTab === 'calc') {
      if (state.calcToolTab === 'var') computeVarTool();
      else if (state.calcToolTab === 'reserve') computeReserveTool();
      else if (state.calcToolTab === 'bore') computeBoreTool();
      else computeSampleTool();
    }

    updateReadingProgress();
  }

  // ---------------------- 全局搜索索引 (Cmd/Ctrl + K) ----------------------
  let searchIndex = null;
  function buildSearchIndex() {
    if (searchIndex) return searchIndex;
    const list = [];
    HIGHLIGHTS.forEach(h => list.push({
      type: h.tocMark ? `★ ${chapterLabel(h.chapter)}` : chapterLabel(h.chapter), pill: 'pill-red', route: 'chapter', chapter: h.chapter, targetId: h.id,
      title: h.title, snippet: h.plain, text: `${h.title} ${h.tocMark || ''} ${h.original} ${h.plain} ${h.analogy} ${h.source}`.toLowerCase()
    }));
    DICTIONARY.forEach(d => list.push({
      type: '易混术语', pill: 'pill-blue', route: 'chapter', chapter: d.chapter, targetId: d.id, openTermId: d.id,
      title: d.term, snippet: d.plain, text: `${d.term} ${d.en} ${d.definition} ${d.plain} ${d.mnemonic} ${d.pitfall}`.toLowerCase()
    }));
    DIAGRAMS.forEach(d => list.push({
      type: '实景配图', pill: 'pill-green', route: 'chapter', chapter: d.chapter, targetId: d.id,
      title: d.title, snippet: d.caption, text: `${d.title} ${d.caption} ${d.source}`.toLowerCase()
    }));
    (EXAM_TYPES.cloze || []).forEach(c => list.push({
      type: '填空挖空', pill: 'pill-gray', route: 'exam-types', subtab: 'cloze', targetId: c.id,
      title: c.text.replace(/\{\{|\}\}/g, ''), snippet: `${chapterLabel(c.chapter)} · ${c.tag}`, text: `${c.text} ${c.tag}`.toLowerCase()
    }));
    (EXAM_TYPES.shortAnswers || []).forEach(s => list.push({
      type: '简答题', pill: 'pill-amber', route: 'exam-types', subtab: 'short', targetId: s.id,
      title: s.question, snippet: s.mnemonic, text: `${s.question} ${s.points.join(' ')} ${s.mnemonic}`.toLowerCase()
    }));
    ((EXAM_TYPES.calculations && EXAM_TYPES.calculations.formulas) || []).forEach(f => list.push({
      type: '计算公式', pill: 'pill-red', route: 'exam-types', subtab: 'calc', targetId: f.id,
      title: f.name, snippet: f.vars.map(v => `${v[0]}:${v[1]}`).join('；'), text: `${f.name} ${f.latex} ${f.vars.map(v => v.join(' ')).join(' ')}`.toLowerCase()
    }));
    ((EXAM_TYPES.calculations && EXAM_TYPES.calculations.workedExamples) || []).forEach(w => list.push({
      type: '课件原例', pill: 'pill-red', route: 'exam-types', subtab: 'calc', targetId: w.id,
      title: w.title, snippet: w.conclusion, text: `${w.title} ${w.problem} ${w.conclusion}`.toLowerCase()
    }));
    (EXAM_TYPES.essays || []).forEach(e => list.push({
      type: '论述范文', pill: 'pill-purple', route: 'exam-types', subtab: 'essay', targetId: e.id,
      title: e.title, snippet: e.keywords.join(' · '), text: `${e.title} ${e.keywords.join(' ')} ${e.sample}`.toLowerCase()
    }));
    searchIndex = list;
    return list;
  }

  function renderSearchResults(query) {
    const resBox = document.getElementById('globalSearchResults');
    if (!resBox) return;
    const idx = buildSearchIndex();
    const q = (query || '').trim().toLowerCase();
    const matches = q ? idx.filter(item => item.text.includes(q)).slice(0, 24) : idx.slice(0, 10);

    if (matches.length === 0) {
      resBox.innerHTML = `<div style="padding:28px;text-align:center;color:var(--text-muted);font-size:13.5px;">未找到与“${escapeHTML(query)}”相关的内容，可尝试：平行断面、截锥体、边界品位、夹石剔除、切乔特、122b、相依系数、换层孔深、勘查类型、重砂。</div>`;
      return;
    }

    resBox.innerHTML = matches.map((m, i) => `
      <button type="button" class="search-result-item" data-sr-idx="${i}">
        <div class="search-result-title">
          <span class="pill ${m.pill}">${m.type}</span>
          <span>${escapeHTML(m.title)}</span>
        </div>
        <div class="search-result-snippet">${escapeHTML(m.snippet)}</div>
      </button>
    `).join('');

    resBox._currentMatches = matches;
  }

  function openSearchModal() {
    const bd = document.getElementById('searchModalBackdrop');
    const inp = document.getElementById('globalSearchInput');
    if (!bd || !inp) return;
    bd.classList.add('open');
    inp.value = '';
    renderSearchResults('');
    setTimeout(() => inp.focus(), 30);
  }

  function closeSearchModal() {
    const bd = document.getElementById('searchModalBackdrop');
    if (bd) bd.classList.remove('open');
  }

  // ---------------------- 配图高清灯箱 ----------------------
  function openLightbox(diagId) {
    const d = DIAGRAMS.find(x => x.id === diagId);
    if (!d) return;
    document.getElementById('lightboxTitle').textContent = d.title;
    document.getElementById('lightboxSource').textContent = `${chapterLabel(d.chapter)} · ${d.source}`;
    const body = document.getElementById('lightboxBody');
    body.style.background = d.kind === 'photo-art' ? '#FFFFFF' : 'var(--svg-bg)';
    body.innerHTML = d.svg;
    document.getElementById('lightboxCaption').innerHTML = `<strong>📖 看图抓重点：</strong>${d.caption}`;
    document.getElementById('lightboxBackdrop').classList.add('open');
  }

  function closeLightbox() {
    document.getElementById('lightboxBackdrop').classList.remove('open');
  }

  function updateReadingProgress() {
    const fill = document.getElementById('readingProgressFill');
    if (!fill) return;
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.round((scrollTop / maxScroll) * 100)) : 0;
    fill.style.width = `${pct}%`;
  }

  // ---------------------- 全局事件委托 ----------------------
  function bindEvents() {
    document.getElementById('sidebarNav').addEventListener('click', e => {
      const btn = e.target.closest('.nav-item');
      if (!btn) return;
      const route = btn.getAttribute('data-route');
      const chapter = btn.getAttribute('data-chapter');
      const subtab = btn.getAttribute('data-subtab');
      const mock = btn.getAttribute('data-mock');
      if (route) {
        state.chOnlyStar3 = false;
        state.chOnlyTocStar = false;
        state.chOnlyTodo = false;
        navigateTo(route, {
          chapter: chapter || undefined,
          subtab: subtab || undefined,
          mockId: mock || undefined
        });
      }
    });

    document.getElementById('toggleSidebarBtn').addEventListener('click', () => {
      const shell = document.getElementById('appShell');
      if (window.innerWidth <= 960) shell.classList.toggle('mobile-sidebar-open');
      else shell.classList.toggle('sidebar-collapsed');
    });

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(STORAGE_THEME, state.theme);
      applyTheme();
    });

    document.getElementById('openSearchBtn').addEventListener('click', openSearchModal);
    document.getElementById('topbarSearchBtn').addEventListener('click', openSearchModal);
    document.getElementById('searchModalBackdrop').addEventListener('click', e => {
      if (e.target.id === 'searchModalBackdrop') closeSearchModal();
    });
    document.getElementById('globalSearchInput').addEventListener('input', e => renderSearchResults(e.target.value));
    document.getElementById('globalSearchResults').addEventListener('click', e => {
      const item = e.target.closest('.search-result-item');
      if (!item) return;
      const box = document.getElementById('globalSearchResults');
      const m = box._currentMatches && box._currentMatches[Number(item.getAttribute('data-sr-idx'))];
      if (!m) return;
      closeSearchModal();
      state.chOnlyStar3 = false;
      state.chOnlyTocStar = false;
      state.chOnlyTodo = false;
      state.examTypeChapter = 'all';
      if (m.openTermId) state.openTerms[m.openTermId] = true;
      if (m.targetId) state.openQA[m.targetId] = true;
      navigateTo(m.route, { chapter: m.chapter, subtab: m.subtab, targetId: m.targetId });
    });

    document.getElementById('closeLightboxBtn').addEventListener('click', closeLightbox);
    document.getElementById('lightboxBackdrop').addEventListener('click', e => {
      if (e.target.id === 'lightboxBackdrop') closeLightbox();
    });

    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === 'Escape') {
        closeSearchModal();
        closeLightbox();
      }
    });

    window.addEventListener('scroll', updateReadingProgress, { passive: true });

    const main = document.getElementById('mainContent');
    main.addEventListener('click', e => {
      const target = e.target;

      // 掌握度打卡按钮
      const mBtn = target.closest('[data-mastery-id]');
      if (mBtn) {
        e.stopPropagation();
        toggleMastery(mBtn.getAttribute('data-mastery-id'));
        renderCurrentView();
        return;
      }

      // 打开章节
      const openCh = target.closest('[data-open-chapter]');
      if (openCh) {
        state.chOnlyStar3 = false;
        state.chOnlyTocStar = false;
        state.chOnlyTodo = false;
        navigateTo('chapter', { chapter: openCh.getAttribute('data-open-chapter') });
        return;
      }

      // 直达第5章计算专题
      if (target.closest('[data-jump-ch5-calc]')) {
        state.chOnlyStar3 = false;
        state.chOnlyTocStar = false;
        state.chOnlyTodo = false;
        navigateTo('chapter', { chapter: 'ch5', targetId: 'ch5-calc-mastery' });
        return;
      }

      // 通用跳转
      const jumpRoute = target.closest('[data-jump-route]');
      if (jumpRoute) {
        const loadHw16 = jumpRoute.getAttribute('data-load-hw16');
        if (loadHw16) state.calcToolTab = 'var';
        navigateTo(jumpRoute.getAttribute('data-jump-route'), {
          subtab: jumpRoute.getAttribute('data-jump-subtab') || undefined,
          etChapter: jumpRoute.getAttribute('data-jump-et-ch') || undefined,
          mockId: jumpRoute.getAttribute('data-jump-mock') || undefined
        });
        return;
      }

      // 本章内锚点滚动
      const scrollToBtn = target.closest('[data-scroll-to]');
      if (scrollToBtn) {
        const el = document.getElementById(scrollToBtn.getAttribute('data-scroll-to'));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          el.classList.remove('jump-flash');
          void el.offsetWidth;
          el.classList.add('jump-flash');
        }
        return;
      }

      // 章节筛选与内联术语展开
      if (target.closest('#toggleChTocStar')) { state.chOnlyTocStar = !state.chOnlyTocStar; renderCurrentView(); return; }
      if (target.closest('#toggleChStar3')) { state.chOnlyStar3 = !state.chOnlyStar3; renderCurrentView(); return; }
      if (target.closest('#toggleChTodo')) { state.chOnlyTodo = !state.chOnlyTodo; renderCurrentView(); return; }
      if (target.closest('#toggleExpandAllTerms')) { state.expandAllTerms = !state.expandAllTerms; renderCurrentView(); return; }

      // 第5章必查分级表切换
      const ch5Tbl = target.closest('[data-ch5-tbl]');
      if (ch5Tbl) { state.ch5TableTab = ch5Tbl.getAttribute('data-ch5-tbl'); renderCurrentView(); return; }

      const termToggle = target.closest('[data-term-toggle]');
      if (termToggle) {
        const tid = termToggle.getAttribute('data-term-toggle');
        const card = termToggle.closest('.inline-term-card');
        const nextOpen = !card.classList.contains('open');
        state.openTerms[tid] = nextOpen;
        card.classList.toggle('open', nextOpen);
        return;
      }

      // 配图全屏灯箱放大
      const zoomDiag = target.closest('[data-zoom-diag]');
      if (zoomDiag) { openLightbox(zoomDiag.getAttribute('data-zoom-diag')); return; }

      // 题型刷题交互
      const etTab = target.closest('[data-et-tab]');
      if (etTab) { navigateTo('exam-types', { subtab: etTab.getAttribute('data-et-tab') }); return; }
      const etCh = target.closest('[data-et-chapter]');
      if (etCh) { state.examTypeChapter = etCh.getAttribute('data-et-chapter'); renderCurrentView(); return; }
      if (target.closest('#toggleClozeAllBtn')) { state.clozeRevealAll = !state.clozeRevealAll; renderCurrentView(); return; }
      const clozeBlank = target.closest('.cloze-blank');
      if (clozeBlank) { clozeBlank.classList.toggle('revealed'); return; }

      const mcqBtn = target.closest('[data-mcq-id]');
      if (mcqBtn) {
        state.mcqAnswers[mcqBtn.getAttribute('data-mcq-id')] = mcqBtn.getAttribute('data-mcq-opt');
        renderCurrentView();
        return;
      }
      const jBtn = target.closest('[data-judge-id]');
      if (jBtn) {
        state.judgeAnswers[jBtn.getAttribute('data-judge-id')] = jBtn.getAttribute('data-judge-val') === 'true';
        renderCurrentView();
        return;
      }
      if (target.closest('#resetJudgeBtn')) { state.judgeAnswers = {}; renderCurrentView(); return; }

      const qaToggle = target.closest('[data-qa-toggle]');
      if (qaToggle) {
        const qid = qaToggle.getAttribute('data-qa-toggle');
        const card = qaToggle.closest('.qa-card');
        const nextOpen = !card.classList.contains('open');
        state.openQA[qid] = nextOpen;
        card.classList.toggle('open', nextOpen);
        return;
      }
      if (target.closest('#expandAllShortBtn')) { (EXAM_TYPES.shortAnswers || []).forEach(s => { state.openQA[s.id] = true; }); renderCurrentView(); return; }
      if (target.closest('#collapseAllShortBtn')) { (EXAM_TYPES.shortAnswers || []).forEach(s => { state.openQA[s.id] = false; }); renderCurrentView(); return; }

      // 互动计算器
      const cTab = target.closest('[data-calc-tab]');
      if (cTab) { state.calcToolTab = cTab.getAttribute('data-calc-tab'); renderCurrentView(); return; }
      const preset = target.closest('[data-var-preset]');
      if (preset) {
        const inp = document.getElementById('calcVarInput');
        if (inp) { inp.value = preset.getAttribute('data-var-preset'); computeVarTool(); }
        const scrollId = preset.getAttribute('data-scroll-to');
        if (scrollId) {
          const el = document.getElementById(scrollId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }
      if (target.closest('#runVarCalcBtn')) { computeVarTool(); return; }
      if (target.closest('#runReserveCalcBtn')) { computeReserveTool(); return; }
      if (target.closest('#runBoreCalcBtn')) { computeBoreTool(); return; }
      if (target.closest('#runSampleCalcBtn')) { computeSampleTool(); return; }

      // 模拟卷交互
      const mockSwitch = target.closest('[data-mock-switch]');
      if (mockSwitch) { navigateTo('mock-exams', { mockId: mockSwitch.getAttribute('data-mock-switch') }); return; }
      const exChoice = target.closest('[data-exam-choice]');
      if (exChoice) {
        const rec = ensureExamRecord(state.activeMockId);
        rec.choices[exChoice.getAttribute('data-exam-choice')] = exChoice.getAttribute('data-choice-val');
        saveJSON(STORAGE_EXAMS, state.exams);
        renderCurrentView();
        return;
      }
      const exJudge = target.closest('[data-exam-judge]');
      if (exJudge) {
        const rec = ensureExamRecord(state.activeMockId);
        rec.judges[exJudge.getAttribute('data-exam-judge')] = exJudge.getAttribute('data-judge-val') === 'true';
        saveJSON(STORAGE_EXAMS, state.exams);
        renderCurrentView();
        return;
      }
      const togExp = target.closest('[data-toggle-explain]');
      if (togExp) {
        const rec = ensureExamRecord(state.activeMockId);
        const qid = togExp.getAttribute('data-toggle-explain');
        rec.openExplains[qid] = !(rec.showAllExplains || !!rec.openExplains[qid]);
        if (!rec.openExplains[qid]) rec.showAllExplains = false;
        saveJSON(STORAGE_EXAMS, state.exams);
        renderCurrentView();
        return;
      }
      if (target.closest('#gradeExamBtn')) {
        const rec = ensureExamRecord(state.activeMockId);
        rec.graded = true;
        rec.showAllExplains = true;
        saveJSON(STORAGE_EXAMS, state.exams);
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (target.closest('#toggleAllExplainBtn')) {
        const rec = ensureExamRecord(state.activeMockId);
        rec.showAllExplains = !rec.showAllExplains;
        rec.openExplains = {};
        saveJSON(STORAGE_EXAMS, state.exams);
        renderCurrentView();
        return;
      }
      if (target.closest('#printBlankExamBtn')) {
        document.body.classList.add('print-paper-only');
        window.print();
        setTimeout(() => document.body.classList.remove('print-paper-only'), 300);
        return;
      }
      if (target.closest('#printFullExamBtn')) {
        const rec = ensureExamRecord(state.activeMockId);
        const prev = rec.showAllExplains;
        rec.showAllExplains = true;
        renderCurrentView();
        setTimeout(() => {
          window.print();
          rec.showAllExplains = prev;
          renderCurrentView();
        }, 120);
        return;
      }
      if (target.closest('#resetExamBtn')) {
        if (window.confirm('确定清空本套模拟卷的全部作答与自评记录吗？')) {
          delete state.exams[state.activeMockId];
          saveJSON(STORAGE_EXAMS, state.exams);
          renderCurrentView();
        }
        return;
      }
    });

    main.addEventListener('input', e => {
      const t = e.target;
      const blankKey = t.getAttribute('data-exam-blank');
      if (blankKey) {
        const rec = ensureExamRecord(state.activeMockId);
        rec.blanks[blankKey] = t.value;
        saveJSON(STORAGE_EXAMS, state.exams);
        return;
      }
      const textKey = t.getAttribute('data-exam-text');
      if (textKey) {
        const rec = ensureExamRecord(state.activeMockId);
        rec.texts[textKey] = t.value;
        saveJSON(STORAGE_EXAMS, state.exams);
      }
    });

    main.addEventListener('change', e => {
      const t = e.target;
      const rk = t.getAttribute('data-exam-rubric');
      if (rk) {
        const rec = ensureExamRecord(state.activeMockId);
        rec.rubrics[rk] = t.checked;
        saveJSON(STORAGE_EXAMS, state.exams);
        renderCurrentView();
      }
    });
  }

  function init() {
    applyTheme();
    updateMasteryUI();
    bindEvents();
    renderCurrentView();

    window.addEventListener('load', () => {
      if (window.katex && (state.route === 'chapter' || (state.route === 'exam-types' && state.examTypeTab === 'calc'))) {
        renderCurrentView();
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
