(() => {
  'use strict';

  const STORAGE_SOLVED = 'sigproc_solved_v1';
  const STORAGE_CHECK = 'sigproc_check_v1';
  const STORAGE_THEME = 'sigproc_theme_v1';

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try { localStorage.setItem(STORAGE_THEME, theme); } catch {}
    const btn = document.getElementById('btn-theme-toggle');
    if (btn) {
      const icon = btn.querySelector('.theme-icon');
      if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === 'dark' ? 'ライトモードに切替' : 'ダークモードに切替');
    }
    drawTwiddle();
    drawConv();
  }

  const CHECKLIST_ITEMS = [
    'サンプリング定理の条件 f_s > 2f_m（ω_m T < π）と折り返し雑音を説明できる',
    '回転子 W_N^(nk) を N=4, N=8 の単位円上に「時計回り」で正確に図示できる',
    '回転子の巡回性（W_8^36 = W_8^4 = -1 など）を使って即座に簡約できる',
    'N=4 の回転子行列 W_44 と W*_44 を暗記・導出し、DFT/IDFT の行列積を計算できる',
    'IDFT の先頭に 1/N を掛け忘れず、オイラーの公式で sin / cos の解析式に直せる',
    'LTI システムのインパルス応答 aδ(t - t0) → a g(t - t0) を図示・数式化できる',
    '畳み込み積分で g(-τ) → g(t-τ) の反転・スライドを正確に描き、重なりで場合分けできる',
    '畳み込み積分の各区間の境界値（連続性）を代入して検算する習慣がついた'
  ];

  const SLIDE_BOOKMARKS = {
    lec5: [
      { label: 'サンプリング定理 (p14)', page: 14 },
      { label: 'DFT定義 (p22)', page: 22 },
      { label: '回転子 (p25)', page: 25 },
      { label: '回転子行列 (p31)', page: 31 },
      { label: '練習問題1 (p32)', page: 32 },
      { label: '練習問題2 (p33)', page: 33 },
      { label: '逆DFT・練習3 (p34)', page: 34 },
      { label: '課題1・2 (p41)', page: 41 },
      { label: '練習解答 (p44)', page: 44 }
    ],
    lec6: [
      { label: 'インパルス信号 (p4)', page: 4 },
      { label: 'LTIシステム (p8)', page: 8 },
      { label: 'インパルス応答例題 (p23)', page: 23 },
      { label: '畳み込み定義 (p24)', page: 24 },
      { label: '畳み込み例題 (p25)', page: 25 },
      { label: '畳み込み回答 (p31)', page: 31 },
      { label: '畳み込み定理 (p32)', page: 32 },
      { label: '練習問題1〜3 (p34)', page: 34 },
      { label: '課題 (p37)', page: 37 }
    ],
    prob6a: [
      { label: '問題1 三角波 (p2)', page: 2 },
      { label: '問題2 成分分解 (p3)', page: 3 },
      { label: '問題3 スペクトル (p4)', page: 4 },
      { label: '課題 5-35 sin³t (p6)', page: 6 }
    ],
    prob6b: [
      { label: 'インパルス・練習1 (p1)', page: 1 },
      { label: '練習2・3 (p2)', page: 2 }
    ],
    lec1: [
      { label: '単位ステップ u(t) (p4)', page: 4 },
      { label: '矩形信号 rect(t) (p5)', page: 5 },
      { label: '反転・スケーリング・推移 (p6)', page: 6 },
      { label: 'ステップ信号の合成例題 (p14)', page: 14 },
      { label: '問題5 のこぎり波 (p17)', page: 17 }
    ]
  };

  let solvedMap = loadJSON(STORAGE_SOLVED, {});
  let checkMap = loadJSON(STORAGE_CHECK, {});
  let currentView = 'home';
  let currentProblemFilter = 'all';
  let unsolvedOnly = false;
  let currentPastYear = '2025';
  let currentFormulaTab = 'all';

  // Slide viewer state
  let slideManifest = [];
  let activeDeckId = 'lec5';
  let activePageIdx = 0;

  // Visualizer state
  let twiddleN = 4;
  let twiddleM = 1;
  let convT = 0.6;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  function renderMath(el) {
    if (typeof renderMathInElement === 'function') {
      renderMathInElement(el || document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  // ==================== Navigation ====================
  function switchView(viewId, updateHash = true) {
    const valid = ['home', 'formulas', 'problems', 'past-exams', 'slides'];
    if (!valid.includes(viewId)) viewId = 'home';
    currentView = viewId;

    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById('view-' + viewId);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.nav === viewId);
    });

    if (updateHash) {
      history.replaceState(null, '', '#' + viewId);
    }

    if (viewId === 'formulas') {
      drawTwiddle();
      drawConv();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.addEventListener('click', (e) => {
    const navTarget = e.target.closest('[data-nav]');
    if (navTarget) {
      e.preventDefault();
      switchView(navTarget.dataset.nav);
    }
  });

  window.addEventListener('hashchange', () => {
    const h = location.hash.replace('#', '');
    if (h) switchView(h, false);
  });

  // ==================== Home Checklist & Stats ====================
  function renderChecklist() {
    const box = document.getElementById('study-checklist');
    if (!box) return;
    box.innerHTML = CHECKLIST_ITEMS.map((text, idx) => {
      const checked = !!checkMap[idx];
      return `
        <label class="check-item ${checked ? 'checked' : ''}">
          <input type="checkbox" data-check-idx="${idx}" ${checked ? 'checked' : ''} />
          <span>${text}</span>
        </label>
      `;
    }).join('');

    box.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', () => {
        checkMap[cb.dataset.checkIdx] = cb.checked;
        saveJSON(STORAGE_CHECK, checkMap);
        cb.closest('.check-item').classList.toggle('checked', cb.checked);
      });
    });
  }

  function updateStats() {
    const probs = window.PROBLEMS_DATA || [];
    const probDone = probs.filter(p => solvedMap[p.id]).length;
    const pastAll = Object.entries(window.PAST_EXAMS_DATA || {})
      .filter(([yr]) => yr !== 'midterm-ref')
      .flatMap(([, arr]) => arr);
    const pastDone = pastAll.filter(p => solvedMap[p.id]).length;

    const setEl = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setEl('stat-prob-done', probDone);
    setEl('stat-prob-total', probs.length);
    setEl('stat-past-done', pastDone);
    setEl('stat-past-total', pastAll.length);

    const pb = document.getElementById('stat-prob-bar');
    const psb = document.getElementById('stat-past-bar');
    if (pb) pb.style.width = probs.length ? `${Math.round((probDone / probs.length) * 100)}%` : '0%';
    if (psb) psb.style.width = pastAll.length ? `${Math.round((pastDone / pastAll.length) * 100)}%` : '0%';
  }

  // ==================== Formulas ====================
  function renderFormulas() {
    const box = document.getElementById('formulas-container');
    if (!box) return;
    const items = (window.FORMULAS_DATA || []).filter(item =>
      currentFormulaTab === 'all' || item.category === currentFormulaTab
    );

    // Show/hide visualizers according to tab
    document.querySelectorAll('.viz-panel').forEach(vp => {
      const show = currentFormulaTab === 'all' || vp.dataset.fcat === currentFormulaTab;
      vp.style.display = show ? '' : 'none';
    });

    box.innerHTML = items.map(item => `
      <article class="formula-card">
        <div class="formula-card-head">
          <h2>${item.title}</h2>
          <span class="badge ${item.badgeClass}">${item.badge}</span>
        </div>
        ${item.html}
      </article>
    `).join('');

    renderMath(box);
  }

  // ==================== Twiddle Factor Visualizer ====================
  function exactTwiddleText(N, rem) {
    if (N === 4) {
      return ['1', '-i', '-1', 'i'][rem];
    }
    return [
      '1',
      '(√2 - i√2) / 2',
      '-i',
      '(-√2 - i√2) / 2',
      '-1',
      '(-√2 + i√2) / 2',
      'i',
      '(√2 + i√2) / 2'
    ][rem];
  }

  function drawTwiddle() {
    const canvas = document.getElementById('twiddle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const cx = w / 2, cy = h / 2, r = 88;

    ctx.clearRect(0, 0, w, h);
    const dark = isDark();

    // Axes
    ctx.strokeStyle = dark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(16, cy); ctx.lineTo(w - 16, cy);
    ctx.moveTo(cx, 16); ctx.lineTo(cx, h - 16);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = dark ? '#94a3b8' : '#64748b';
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillText('Re', w - 28, cy - 6);
    ctx.fillText('Im', cx + 6, 22);

    // Unit circle
    ctx.strokeStyle = dark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    const rem = ((twiddleM % twiddleN) + twiddleN) % twiddleN;

    // All N points
    for (let j = 0; j < twiddleN; j++) {
      const ang = -2 * Math.PI * j / twiddleN;
      const px = cx + r * Math.cos(ang);
      const py = cy - r * Math.sin(ang);
      const lx = cx + (r + 22) * Math.cos(ang);
      const ly = cy - (r + 22) * Math.sin(ang);

      ctx.beginPath();
      ctx.arc(px, py, j === rem ? 6 : 4, 0, Math.PI * 2);
      ctx.fillStyle = j === rem ? '#38bdf8' : (dark ? '#475569' : '#cbd5e1');
      ctx.fill();

      ctx.fillStyle = j === rem ? (dark ? '#93c5fd' : '#1e3a8a') : (dark ? '#94a3b8' : '#64748b');
      ctx.font = (j === rem ? 'bold ' : '') + '11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`W${twiddleN}^${j}`, lx, ly);
    }
    ctx.textAlign = 'start';
    ctx.textBaseline = 'alphabetic';

    // Active vector
    const activeAng = -2 * Math.PI * rem / twiddleN;
    const ax = cx + r * Math.cos(activeAng);
    const ay = cy - r * Math.sin(activeAng);

    ctx.strokeStyle = dark ? '#60a5fa' : '#1e3a8a';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(ax, ay);
    ctx.stroke();

    // Update readout
    const deg = -(360 / twiddleN) * twiddleM;
    const readout = document.getElementById('twiddle-readout');
    if (readout) {
      readout.innerHTML = `
        <div><strong>$W_{${twiddleN}}^{${twiddleM}} = W_{${twiddleN}}^{${rem}}$</strong>（${twiddleM} = ${twiddleN} × ${Math.floor(twiddleM / twiddleN)} + ${rem}）</div>
        <div>値：<code>${exactTwiddleText(twiddleN, rem)}</code></div>
        <div>角度：<code>${deg}°</code>（時計回り）</div>
      `;
      renderMath(readout);
    }
  }

  // ==================== Convolution Visualizer ====================
  function drawConv() {
    const canvas = document.getElementById('conv-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const dark = isDark();

    // Coordinate mapping: tau in [-1.6, 2.8]
    const tMin = -1.6, tMax = 2.8;
    const padL = 32, padR = 20, baseY = h - 36, topY = 26;
    const scaleY = (baseY - topY) / 1.35;
    const toX = (tau) => padL + ((tau - tMin) / (tMax - tMin)) * (w - padL - padR);
    const toY = (val) => baseY - val * scaleY;

    // Grid ticks
    ctx.strokeStyle = dark ? '#1e293b' : '#e2e8f0';
    ctx.lineWidth = 1;
    for (let k = -1; k <= 2; k++) {
      const gx = toX(k);
      ctx.beginPath(); ctx.moveTo(gx, topY); ctx.lineTo(gx, baseY); ctx.stroke();
      ctx.fillStyle = dark ? '#94a3b8' : '#64748b';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText(String(k), gx - 4, baseY + 16);
    }

    // Axes
    ctx.strokeStyle = dark ? '#64748b' : '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL - 8, baseY); ctx.lineTo(w - padR + 8, baseY);
    ctx.moveTo(toX(0), baseY + 8); ctx.lineTo(toX(0), topY - 8);
    ctx.stroke();
    ctx.fillStyle = dark ? '#cbd5e1' : '#334155';
    ctx.fillText('τ', w - padR + 2, baseY + 15);
    ctx.fillText('1', toX(0) - 14, toY(1) + 4);

    // Draw x(tau) = u(tau) (tau >= 0)
    ctx.fillStyle = dark ? 'rgba(96, 165, 250, 0.12)' : 'rgba(30, 58, 138, 0.08)';
    ctx.fillRect(toX(0), toY(1), toX(tMax) - toX(0), baseY - toY(1));
    ctx.strokeStyle = dark ? '#60a5fa' : '#1e3a8a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(toX(0), baseY);
    ctx.lineTo(toX(0), toY(1));
    ctx.lineTo(toX(tMax), toY(1));
    ctx.stroke();

    // Draw g(t - tau) = 1 - (t - tau) = tau - (t - 1) on [t-1, t]
    const left = convT - 1;
    const right = convT;

    // Overlap region [max(0, left), max(0, right)]
    const ovL = Math.max(0, left);
    const ovR = Math.max(0, right);
    if (ovR > ovL) {
      const yL = ovL - (convT - 1);
      const yR = ovR - (convT - 1);
      ctx.fillStyle = dark ? 'rgba(56, 189, 248, 0.34)' : 'rgba(2, 132, 199, 0.28)';
      ctx.beginPath();
      ctx.moveTo(toX(ovL), baseY);
      ctx.lineTo(toX(ovL), toY(yL));
      ctx.lineTo(toX(ovR), toY(yR));
      ctx.lineTo(toX(ovR), baseY);
      ctx.closePath();
      ctx.fill();
    }

    // Triangle outline for g(t - tau)
    ctx.strokeStyle = dark ? '#2dd4bf' : '#0f766e';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(toX(left), baseY);
    ctx.lineTo(toX(right), toY(1));
    ctx.lineTo(toX(right), baseY);
    ctx.stroke();

    // Labels for t-1 and t
    ctx.fillStyle = dark ? '#2dd4bf' : '#0f766e';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillText('t-1', toX(left) - 10, baseY + 29);
    ctx.fillText('t', toX(right) - 3, baseY + 29);

    // Legend
    ctx.fillStyle = dark ? '#93c5fd' : '#1e3a8a';
    ctx.fillText('x(τ) = u(τ)', w - 96, 22);
    ctx.fillStyle = dark ? '#2dd4bf' : '#0f766e';
    ctx.fillText('g(t-τ)', toX(right) - 20, toY(1) - 8);

    // Calculate y(t)
    let caseLabel, yVal, formulaStr;
    if (convT <= 0) {
      caseLabel = 'ケース①：$t \\le 0$（重なりなし）';
      yVal = 0;
      formulaStr = '$y(t) = 0$';
    } else if (convT <= 1) {
      caseLabel = 'ケース②：$0 < t \\le 1$（重なり区間 $[0, t]$）';
      yVal = convT - 0.5 * convT * convT;
      formulaStr = '$y(t) = \\int_0^t (\\tau - t + 1)\\,d\\tau = t - \\frac{1}{2}t^2$';
    } else {
      caseLabel = 'ケース③：$t > 1$（三角形が完全に重なる $[t-1, t]$）';
      yVal = 0.5;
      formulaStr = '$y(t) = \\int_{t-1}^t (\\tau - t + 1)\\,d\\tau = \\frac{1}{2}$';
    }

    const readout = document.getElementById('conv-readout');
    if (readout) {
      readout.innerHTML = `
        <div><strong>${caseLabel}</strong></div>
        <div>${formulaStr}　→　現在の値：<code>y(${convT.toFixed(2)}) = ${yVal.toFixed(3)}</code></div>
      `;
      renderMath(readout);
    }
  }

  // ==================== Problems & Past Exams ====================
  function buildProblemCardHTML(p, badgeText, badgeClass) {
    const solved = !!solvedMap[p.id];
    return `
      <article class="problem-card ${solved ? 'solved' : ''}" data-pid="${p.id}">
        <div class="problem-top">
          <div>
            <div class="problem-meta">
              <span class="badge ${badgeClass}">${badgeText}</span>
              ${p.difficulty ? `<span class="badge badge-slate">${p.difficulty}</span>` : ''}
            </div>
            <h3 class="problem-title">${p.title}</h3>
          </div>
          <label class="solved-toggle">
            <input type="checkbox" class="prob-done-cb" data-pid="${p.id}" ${solved ? 'checked' : ''} />
            <span>${solved ? '理解した ✓' : '未完了'}</span>
          </label>
        </div>

        <div class="problem-body">${p.body}</div>

        <div class="accordion-group">
          <details class="sol-box hint">
            <summary>ヒントを見る</summary>
            <div class="sol-content">${p.hint}</div>
          </details>
          <details class="sol-box answer">
            <summary>詳しい解答・途中式を見る</summary>
            <div class="sol-content">${p.solution}</div>
          </details>
        </div>
      </article>
    `;
  }

  function bindSolvedCheckboxes(container) {
    container.querySelectorAll('.prob-done-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        const pid = cb.dataset.pid;
        solvedMap[pid] = cb.checked;
        saveJSON(STORAGE_SOLVED, solvedMap);
        const card = cb.closest('.problem-card');
        card.classList.toggle('solved', cb.checked);
        cb.nextElementSibling.textContent = cb.checked ? '理解した ✓' : '未完了';
        updateStats();
      });
    });
  }

  function renderProblems() {
    const box = document.getElementById('problems-container');
    if (!box) return;
    const catBadge = { step: 'badge-amber', dft: 'badge-blue', conv: 'badge-teal', fourier: 'badge-purple' };

    const list = (window.PROBLEMS_DATA || []).filter(p => {
      const matchCat = currentProblemFilter === 'all' || p.category === currentProblemFilter;
      const matchUnsolved = !unsolvedOnly || !solvedMap[p.id];
      return matchCat && matchUnsolved;
    });

    if (!list.length) {
      box.innerHTML = `<div class="panel"><p style="margin:0;color:var(--text-muted);">該当する問題はありません（すべて完了しています！）。</p></div>`;
      return;
    }

    box.innerHTML = list.map(p => buildProblemCardHTML(p, p.source, catBadge[p.category] || 'badge-blue')).join('');
    bindSolvedCheckboxes(box);
    renderMath(box);
  }

  function renderPastExams() {
    const box = document.getElementById('past-exams-container');
    if (!box) return;
    const list = (window.PAST_EXAMS_DATA && window.PAST_EXAMS_DATA[currentPastYear]) || [];
    box.innerHTML = list.map(p => buildProblemCardHTML(p, p.badge, p.badgeClass || 'badge-blue')).join('');
    bindSolvedCheckboxes(box);
    renderMath(box);
  }

  // ==================== Slide Viewer ====================
  async function initSlides() {
    try {
      const res = await fetch('slides_manifest.json');
      slideManifest = await res.json();
      selectDeck('lec5', 0);
    } catch {
      const cap = document.getElementById('slide-title-text');
      if (cap) cap.textContent = 'スライド一覧の読み込みに失敗しました（WebサーバーまたはGitHub Pages上で閲覧してください）。';
    }
  }

  function getActiveDeck() {
    return slideManifest.find(d => d.id === activeDeckId);
  }

  function selectDeck(deckId, pageIdx = 0) {
    activeDeckId = deckId;
    activePageIdx = pageIdx;

    document.querySelectorAll('#deck-tabs .pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.deck === deckId);
    });

    const deck = getActiveDeck();
    if (!deck) return;

    // Bookmarks
    const bmBox = document.getElementById('slide-bookmarks');
    const bms = SLIDE_BOOKMARKS[deckId] || [];
    bmBox.innerHTML = bms.length
      ? `<span class="bookmark-label">重要スライド：</span>` + bms.map(b =>
          `<button class="bookmark-chip" data-jump="${b.page - 1}">${b.label}</button>`
        ).join('')
      : '';
    bmBox.querySelectorAll('.bookmark-chip').forEach(btn => {
      btn.addEventListener('click', () => goToSlide(Number(btn.dataset.jump)));
    });

    // Thumbnails
    const thumbBox = document.getElementById('slide-thumbs');
    thumbBox.innerHTML = deck.pages.map((p, idx) => `
      <button class="thumb-item ${idx === activePageIdx ? 'active' : ''}" data-tidx="${idx}">
        <img src="${p.file}" alt="p.${p.page}" loading="lazy" />
        <span class="thumb-num">p.${p.page}</span>
      </button>
    `).join('');
    thumbBox.querySelectorAll('.thumb-item').forEach(btn => {
      btn.addEventListener('click', () => goToSlide(Number(btn.dataset.tidx)));
    });

    document.getElementById('slide-deck-name').textContent = deck.title;
    document.getElementById('slide-total').textContent = deck.count;
    document.getElementById('slide-jump-input').max = deck.count;

    goToSlide(pageIdx);
  }

  function goToSlide(idx) {
    const deck = getActiveDeck();
    if (!deck) return;
    activePageIdx = Math.max(0, Math.min(deck.count - 1, idx));
    const page = deck.pages[activePageIdx];

    document.getElementById('slide-main-img').src = page.file;
    document.getElementById('slide-curr').textContent = page.page;
    document.getElementById('slide-jump-input').value = page.page;
    document.getElementById('slide-title-text').textContent = `p.${page.page} — ${page.title}`;

    // Sync modal if open
    const modal = document.getElementById('zoom-modal');
    if (modal.classList.contains('open')) {
      document.getElementById('modal-img').src = page.file;
      document.getElementById('modal-counter').textContent = `${page.page} / ${deck.count}`;
    }

    // Highlight active thumb
    document.querySelectorAll('.thumb-item').forEach((el, i) => {
      el.classList.toggle('active', i === activePageIdx);
      if (i === activePageIdx) {
        el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  }

  function openZoomModal() {
    const deck = getActiveDeck();
    if (!deck) return;
    const page = deck.pages[activePageIdx];
    const modal = document.getElementById('zoom-modal');
    document.getElementById('modal-img').src = page.file;
    document.getElementById('modal-counter').textContent = `${page.page} / ${deck.count}`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeZoomModal() {
    const modal = document.getElementById('zoom-modal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  // ==================== Event Wiring ====================
  function initEvents() {
    // Theme toggle
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      const icon = themeBtn.querySelector('.theme-icon');
      if (icon) icon.textContent = isDark() ? '☀️' : '🌙';
      themeBtn.addEventListener('click', () => {
        applyTheme(isDark() ? 'light' : 'dark');
      });
    }

    // Checklist reset
    document.getElementById('btn-reset-checklist')?.addEventListener('click', () => {
      checkMap = {};
      saveJSON(STORAGE_CHECK, checkMap);
      renderChecklist();
    });

    // Formula tabs
    document.querySelectorAll('#formula-tabs .pill').forEach(btn => {
      btn.addEventListener('click', () => {
        currentFormulaTab = btn.dataset.ftab;
        document.querySelectorAll('#formula-tabs .pill').forEach(b => b.classList.toggle('active', b === btn));
        renderFormulas();
      });
    });

    // Twiddle controls
    document.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        twiddleN = Number(btn.dataset.n);
        document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
        drawTwiddle();
      });
    });
    const mSlider = document.getElementById('twiddle-m');
    mSlider?.addEventListener('input', () => {
      twiddleM = Number(mSlider.value);
      document.getElementById('twiddle-m-val').textContent = twiddleM;
      drawTwiddle();
    });

    // Conv controls
    const tSlider = document.getElementById('conv-t');
    tSlider?.addEventListener('input', () => {
      convT = Number(tSlider.value);
      document.getElementById('conv-t-val').textContent = convT.toFixed(2);
      drawConv();
    });

    // Problem filters
    document.querySelectorAll('#problem-filters .pill').forEach(btn => {
      btn.addEventListener('click', () => {
        currentProblemFilter = btn.dataset.pfilter;
        document.querySelectorAll('#problem-filters .pill').forEach(b => b.classList.toggle('active', b === btn));
        renderProblems();
      });
    });
    document.getElementById('filter-unsolved-only')?.addEventListener('change', (e) => {
      unsolvedOnly = e.target.checked;
      renderProblems();
    });

    // Past exam year tabs
    document.querySelectorAll('#past-year-tabs .pill').forEach(btn => {
      btn.addEventListener('click', () => {
        currentPastYear = btn.dataset.year;
        document.querySelectorAll('#past-year-tabs .pill').forEach(b => b.classList.toggle('active', b === btn));
        renderPastExams();
      });
    });

    // Slide viewer controls
    document.querySelectorAll('#deck-tabs .pill').forEach(btn => {
      btn.addEventListener('click', () => selectDeck(btn.dataset.deck, 0));
    });
    document.getElementById('btn-prev-slide')?.addEventListener('click', () => goToSlide(activePageIdx - 1));
    document.getElementById('btn-next-slide')?.addEventListener('click', () => goToSlide(activePageIdx + 1));
    document.getElementById('slide-jump-input')?.addEventListener('change', (e) => {
      goToSlide(Number(e.target.value) - 1);
    });
    document.getElementById('btn-zoom-slide')?.addEventListener('click', openZoomModal);
    document.getElementById('slide-main-img')?.addEventListener('click', openZoomModal);
    document.getElementById('modal-close-btn')?.addEventListener('click', closeZoomModal);
    document.getElementById('modal-close-bg')?.addEventListener('click', closeZoomModal);
    document.getElementById('modal-prev')?.addEventListener('click', () => goToSlide(activePageIdx - 1));
    document.getElementById('modal-next')?.addEventListener('click', () => goToSlide(activePageIdx + 1));

    // Keyboard shortcuts for slides
    document.addEventListener('keydown', (e) => {
      if (currentView !== 'slides') return;
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') goToSlide(activePageIdx - 1);
      if (e.key === 'ArrowRight') goToSlide(activePageIdx + 1);
      if (e.key === 'Escape') closeZoomModal();
    });
  }

  // ==================== Boot ====================
  window.addEventListener('DOMContentLoaded', () => {
    renderChecklist();
    renderFormulas();
    renderProblems();
    renderPastExams();
    updateStats();
    initEvents();
    initSlides();

    const initialHash = location.hash.replace('#', '');
    if (initialHash) switchView(initialHash, false);

    // Wait briefly for deferred KaTeX script
    const tryMath = () => {
      if (typeof renderMathInElement === 'function') {
        renderMath(document.body);
        drawTwiddle();
        drawConv();
      } else {
        setTimeout(tryMath, 120);
      }
    };
    tryMath();
  });
})();
