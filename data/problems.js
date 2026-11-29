window.PROBLEMS_DATA = [
  // ==================== 第1回：基本的な連続時間信号 ====================
  {
    id: 'p-step-1',
    category: 'step',
    source: '第1回 問題2・4・5（ステップ信号）',
    difficulty: '基本・中間大問1型',
    title: '単位ステップ信号の変形・ランプ信号・矩形/符号信号の合成',
    body: `
      <p>次の各問いに答えよ。</p>
      <p>(1) 次の信号を図示し、特徴を述べよ：① $2u(t)$　② $u(2t)$　③ $u(t - 1)$　④ $tu(t)$<br>
      (2) 単位ステップ信号 $u(t)$ を用いて、矩形信号 $\\mathrm{rect}(t)$ と符号信号 $\\mathrm{sgn}(t)$ を表せ。<br>
      (3) $0 \\le t \\le 1$ で傾き $1$ ののこぎり状波形 $x(t) = \\begin{cases} t & (0 \\le t < 1) \\\\ 0 & (\\text{その他}) \\end{cases}$ を $u(t)$ を用いて表せ。</p>
    `,
    hint: `
      <p>区間 $[a, b]$ だけ切り出すには「窓」$u(t-a) - u(t-b)$ を掛けます！または $tu(t)$ から $t=1$ で傾きを打ち消す $-(t-1)u(t-1)$ と高さ $1$ を落とす $-u(t-1)$ を引きます。</p>
    `,
    solution: `
      <div class="sol-step">
        <strong>(1) 各信号の特徴</strong>
        <ul>
          <li>① $2u(t)$：$t \\ge 0$ で高さ $2$、$t < 0$ で $0$</li>
          <li>② $u(2t)$：$2t \\ge 0 \\iff t \\ge 0$ なので $u(t)$ と<strong>全く同じ波形</strong></li>
          <li>③ $u(t-1)$：$t \\ge 1$ で $1$（$u(t)$ を右に $1$ シフト）</li>
          <li>④ $tu(t)$：$t \\ge 0$ で傾き $1$ の直線（ランプ信号）、$t < 0$ で $0$</li>
        </ul>
      </div>
      <div class="sol-step">
        <strong>(2) 矩形信号と符号信号</strong>
        $$\\mathrm{rect}(t) = u(t + 0.5) - u(t - 0.5), \\qquad \\mathrm{sgn}(t) = 2u(t) - 1 = u(t) - u(-t)$$
      </div>
      <div class="sol-step">
        <strong>(3) のこぎり状波形</strong>
        $$x(t) = t\\{u(t) - u(t-1)\\} = tu(t) - tu(t-1) = tu(t) - (t-1)u(t-1) - u(t-1)$$
      </div>
    `
  },
  {
    id: 'p-step-2',
    category: 'step',
    source: '第1回 教室外学習課題 問題1〜3',
    difficulty: '標準',
    title: '正弦波のパラメータ・時間軸操作 x(1-t), x(2t)・u(7-3t)',
    body: `
      <p><strong>問題1：</strong>次の信号の周期 $T$、基本角周波数 $\\omega_0$、位相 $\\phi$、振幅 $A$ を求めよ。<br>
      ① $x(t) = 20\\sin\\left(10t + \\frac{\\pi}{3}\\right)$　　② $x(t) = \\cos(t) + \\sqrt{3}\\sin(t)$</p>
      <p><strong>問題2：</strong>$x(t) = \\begin{cases} t & (0 \\le t < 1) \\\\ 1 & (1 \\le t \\le 2) \\\\ 0 & (\\text{その他}) \\end{cases}$ に対し、① $x(t-1)$　② $x(1-t)$　③ $x(2t)$ を求めよ。</p>
      <p><strong>問題3：</strong>① $u(7 - 3t)$　② $e^{-t}\\cos(10t)\\cdot u(t)$ の波形を説明せよ。</p>
    `,
    hint: `
      <p>問題1②は三角関数の合成 $a\\cos t + b\\sin t = \\sqrt{a^2+b^2}\\sin(t + \\alpha)$（または $\\cos(t - \\beta)$）を使います。問題2②の $x(1-t)$ は「元の $0, 1, 2$ がそれぞれ $t = 1, 0, -1$ に移る」と対応点で見ると一瞬です！</p>
    `,
    solution: `
      <div class="sol-step">
        <strong>問題1</strong>
        <ul>
          <li>① 振幅 $A = 20$、基本角周波数 $\\omega_0 = 10$、周期 $T = \\frac{2\\pi}{10} = \\frac{\\pi}{5}$、位相 $\\phi = \\frac{\\pi}{3}$</li>
          <li>② $\\cos t + \\sqrt{3}\\sin t = 2\\sin\\left(t + \\frac{\\pi}{6}\\right) = 2\\cos\\left(t - \\frac{\\pi}{3}\\right)$ より、振幅 $A = 2$、$\\omega_0 = 1$、周期 $T = 2\\pi$、位相 $\\frac{\\pi}{6}$（$\\sin$ 基準）または $-\\frac{\\pi}{3}$（$\\cos$ 基準）</li>
        </ul>
      </div>
      <div class="sol-step">
        <strong>問題2</strong>
        <ul>
          <li>① $x(t-1)$：全体を右に $1$ シフト（$[1, 2]$ で傾き $1$、$[2, 3]$ で高さ $1$）</li>
          <li>② $x(1-t)$：左右反転して右に $1$ シフト（$[-1, 0]$ で高さ $1$、$[0, 1]$ で $1-t$ に下がる台形）</li>
          <li>③ $x(2t)$：横軸を $\\frac{1}{2}$ 倍に圧縮（$[0, 0.5]$ で傾き $2$、$[0.5, 1]$ で高さ $1$）</li>
        </ul>
      </div>
      <div class="sol-step">
        <strong>問題3</strong>
        <ul>
          <li>① $u(7-3t)$：$7-3t \\ge 0 \\iff t \\le \\frac{7}{3}$ で $1$、$t > \\frac{7}{3}$ で $0$</li>
          <li>② $e^{-t}\\cos(10t)\\cdot u(t)$：$t < 0$ で $0$、$t \\ge 0$ で振幅が $e^{-t}$ に沿って指数減衰しながら振動する減衰余弦波（$t=0$ で $1$）</li>
        </ul>
      </div>
    `
  },

  // ==================== 第5回：離散フーリエ変換 ====================
  {
    id: 'p-dft-1',
    category: 'dft',
    source: '第5回 練習問題（1）',
    difficulty: '基本・必出',
    title: '4点信号のDFT（定義式と回転子行列の2パターン）',
    body: `
      <p>次の4点信号 $x(n)$ の離散フーリエ変換 $\\hat{x}(k)$ を、①定義式から解析する方法、②$N=4$ の回転子行列 $\\mathbf{W}_{44}$ を使う方法の2パターンで求めよ。</p>
      $$x(n) = \\begin{cases} 1 & (n = 0, 1) \\\\ 0 & (n = 2, 3) \\end{cases} \\quad \\text{すなわち } x(n) = [1, 1, 0, 0]$$
    `,
    hint: `
      <p>$N=4$ の回転子は $W_4^0=1,\\; W_4^1=-i,\\; W_4^2=-1,\\; W_4^3=i$。行列計算は $\\hat{\\mathbf{x}} = \\mathbf{W}_{44}\\mathbf{x}$ で一括計算できます。</p>
    `,
    solution: `
      <div class="sol-step">
        <strong>パターン1：定義式から直接計算</strong>
        $$\\hat{x}(k) = \\sum_{n=0}^{3} x(n) e^{-i\\frac{2\\pi}{4}kn} = x(0)\\cdot 1 + x(1)e^{-i\\frac{\\pi}{2}k} = 1 + (-i)^k$$
        <ul>
          <li>$k=0$: $1 + 1 = 2$</li>
          <li>$k=1$: $1 - i$</li>
          <li>$k=2$: $1 + (-1) = 0$</li>
          <li>$k=3$: $1 + i$</li>
        </ul>
      </div>
      <div class="sol-step">
        <strong>パターン2：回転子行列 $\\mathbf{W}_{44}$ を使用</strong>
        $$\\begin{bmatrix} \\hat{x}(0) \\\\ \\hat{x}(1) \\\\ \\hat{x}(2) \\\\ \\hat{x}(3) \\end{bmatrix} = \\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 1-i \\\\ 0 \\\\ 1+i \\end{bmatrix}$$
        <p><strong>答え：</strong>$\\hat{x}(k) = [2,\\; 1-i,\\; 0,\\; 1+i]$</p>
      </div>
    `
  },
  {
    id: 'p-dft-2',
    category: 'dft',
    source: '第5回 練習問題（2）',
    difficulty: '標準',
    title: '8点信号 [2, 0, 2, 0, 2, 0, 2, 0] のDFT',
    body: `
      <p>8点信号 $x(n) = [2, 0, 2, 0, 2, 0, 2, 0]$ の離散フーリエ変換 $\\hat{x}(k)$ を求めよ。</p>
    `,
    hint: `
      <p>$n$ が偶数のときだけ $x(n)=2$ なので、$\\hat{x}(k) = 2(W_8^0 + W_8^{2k} + W_8^{4k} + W_8^{6k})$ となります。$W_8^2 = -i$ に着目しよう！</p>
    `,
    solution: `
      <div class="sol-step">
        <strong>定義式から整理</strong>
        $$\\hat{x}(k) = \\sum_{n=0}^{7} x(n) W_8^{kn} = 2\\left(1 + W_8^{2k} + W_8^{4k} + W_8^{6k}\\right) = 2\\left(1 + (-i)^k + (-1)^k + i^k\\right)$$
        <ul>
          <li>$k=0$: $2(1+1+1+1) = 8$</li>
          <li>$k=1$: $2(1-i-1+i) = 0$</li>
          <li>$k=2$: $2(1-1+1-1) = 0$</li>
          <li>$k=3$: $2(1+i-1-i) = 0$</li>
          <li>$k=4$: $2(1+1+1+1) = 8$</li>
          <li>$k=5, 6, 7$: 周期4で繰り返すためすべて $0$</li>
        </ul>
        <p><strong>答え：</strong>$\\hat{x}(k) = [8, 0, 0, 0, 8, 0, 0, 0]$</p>
      </div>
      <div class="sol-note">直感的な意味：$x(n) = 1 + \\cos(\\pi n)$（直流成分 $1$ とナイキスト周波数成分 $\\cos(\\pi n)$ の和）なので、$k=0$ と $k=N/2=4$ にのみ値が現れます。</div>
    `
  },
  {
    id: 'p-dft-3',
    category: 'dft',
    source: '第5回 練習問題（3）',
    difficulty: '頻出',
    title: '逆離散フーリエ変換（IDFT）を行列と理論式で求める',
    body: `
      <p>離散フーリエ変換の結果が $\\hat{x}(k) = [12, 4, 0, 4]$ となった。元の信号 $x(n)$ を逆離散フーリエ変換（IDFT）により求め、(A) 行列（数列）と (B) 理論式（$\\cos$ を含む式）で示せ。</p>
      <p class="stat-note">※スライドでは「8点信号」と誤記がありますが、要素数4の4点信号（$N=4$）として計算します。</p>
    `,
    hint: `
      <p>IDFTは $x(n) = \\frac{1}{N} \\mathbf{W}^*_{NN} \\hat{\\mathbf{x}}$。先頭の $\\frac{1}{4}$ を忘れずに！また $W_4^{-3n} = W_4^{n}$ を使うと $\\cos$ にまとまります。</p>
    `,
    solution: `
      <div class="sol-step">
        <strong>(A) 回転子行列 $\\mathbf{W}^*_{44}$ による計算</strong>
        $$\\mathbf{x} = \\frac{1}{4} \\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{bmatrix} \\begin{bmatrix} 12 \\\\ 4 \\\\ 0 \\\\ 4 \\end{bmatrix} = \\frac{1}{4} \\begin{bmatrix} 12+4+0+4 \\\\ 12+4i+0-4i \\\\ 12-4+0-4 \\\\ 12-4i+0+4i \\end{bmatrix} = \\frac{1}{4} \\begin{bmatrix} 20 \\\\ 12 \\\\ 4 \\\\ 12 \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 3 \\\\ 1 \\\\ 3 \\end{bmatrix}$$
        <p><strong>(A) 答え：</strong>$x(n) = [5, 3, 1, 3]$</p>
      </div>
      <div class="sol-step">
        <strong>(B) 理論式（解析式）の導出</strong>
        $$x(n) = \\frac{1}{4}\\left(12\\,e^{0} + 4\\,e^{i\\frac{\\pi}{2}n} + 0 + 4\\,e^{i\\frac{3\\pi}{2}n}\\right)$$
        <p>$e^{i\\frac{3\\pi}{2}n} = e^{i(2\\pi - \\frac{\\pi}{2})n} = e^{-i\\frac{\\pi}{2}n}$ より：</p>
        $$x(n) = 3 + \\left(e^{i\\frac{\\pi}{2}n} + e^{-i\\frac{\\pi}{2}n}\\right) = 3 + 2\\cos\\left(\\frac{\\pi}{2}n\\right)$$
        <p>検算：$n=0 \\to 5,\\; n=1 \\to 3,\\; n=2 \\to 1,\\; n=3 \\to 3$ で一致！</p>
      </div>
    `
  },
  {
    id: 'p-dft-hw1',
    category: 'dft',
    source: '第5回 教室外学習課題（1）',
    difficulty: '重要・過去問類似',
    title: '一般の N 点信号のDFT（両端が1）',
    body: `
      <p>次の $N$ 点信号の離散フーリエ変換 $\\hat{x}(k)$ を求めよ。</p>
      $$x(n) = \\begin{cases} 1 & (n = 0, 1, N-1) \\\\ 0 & (n = 2, 3, \\dots, N-2) \\end{cases}$$
    `,
    hint: `
      <p>$n = N-1$ の項は $e^{-i\\frac{2\\pi k(N-1)}{N}} = e^{-2\\pi i k} \\cdot e^{i\\frac{2\\pi k}{N}} = e^{i\\frac{2\\pi k}{N}}$ に変形できます！</p>
    `,
    solution: `
      <div class="sol-step">
        <p>DFTの定義式 $\\hat{x}(k) = \\sum_{n=0}^{N-1} x(n) e^{-i\\frac{2\\pi kn}{N}}$ に代入すると：</p>
        $$\\hat{x}(k) = 1 \\cdot e^0 + 1 \\cdot e^{-i\\frac{2\\pi k}{N}} + 1 \\cdot e^{-i\\frac{2\\pi k(N-1)}{N}}$$
        <p>ここで $e^{-i\\frac{2\\pi k(N-1)}{N}} = e^{-2\\pi i k} e^{i\\frac{2\\pi k}{N}} = e^{i\\frac{2\\pi k}{N}}$ を用いると：</p>
        $$\\hat{x}(k) = 1 + e^{-i\\frac{2\\pi k}{N}} + e^{i\\frac{2\\pi k}{N}} = 1 + 2\\cos\\left(\\frac{2\\pi k}{N}\\right)$$
      </div>
    `
  },
  {
    id: 'p-dft-hw2',
    category: 'dft',
    source: '第5回 教室外学習課題（2）',
    difficulty: '応用',
    title: '一般の N 点信号のDFT（符号反転・奇対称）',
    body: `
      <p>次の2つの $N$ 点信号の離散フーリエ変換 $\\hat{x}(k)$ を求めよ。</p>
      $$\\text{① } x(n) = \\begin{cases} 1 & (n=0) \\\\ -1 & (n=1, N-1) \\\\ 0 & (\\text{上記以外}) \\end{cases} \\qquad \\text{② } x(n) = \\begin{cases} 1 & (n=1, \\dots, \\frac{N-1}{2}) \\\\ -1 & (n=\\frac{N+1}{2}, \\dots, N-1) \\\\ 0 & (n=0) \\end{cases} \\; (N\\text{は奇数})$$
    `,
    hint: `
      <p>①は課題(1)と同じく $n=N-1$ を $+1$ に直して $\\cos$ に。②は後半の和で $m = N-n$ と置換すると $-2i\\sum_{n=1}^{M} \\sin(\\frac{2\\pi kn}{N})$ になり、積和公式で望遠鏡和（打ち消し）になります。</p>
    `,
    solution: `
      <div class="sol-step">
        <strong>① の解答</strong>
        $$\\hat{x}(k) = 1 - e^{-i\\frac{2\\pi k}{N}} - e^{-i\\frac{2\\pi k(N-1)}{N}} = 1 - \\left(e^{-i\\frac{2\\pi k}{N}} + e^{i\\frac{2\\pi k}{N}}\\right) = 1 - 2\\cos\\left(\\frac{2\\pi k}{N}\\right)$$
      </div>
      <div class="sol-step">
        <strong>② の解答</strong>
        <p>$M = \\frac{N-1}{2}$ とおくと、後半の和で $m = N-n$ として $e^{-i\\frac{2\\pi k(N-m)}{N}} = e^{i\\frac{2\\pi km}{N}}$ より：</p>
        $$\\hat{x}(k) = \\sum_{n=1}^{M} \\left(e^{-i\\frac{2\\pi kn}{N}} - e^{i\\frac{2\\pi kn}{N}}\\right) = -2i \\sum_{n=1}^{M} \\sin\\left(\\frac{2\\pi kn}{N}\\right)$$
        <p>$k=0$ のとき $\\hat{x}(0) = 0$。$k \\ne 0$ のとき $\\theta = \\frac{2\\pi k}{N}$ として $2\\sin(\\frac{\\theta}{2})$ を掛けて積和公式を使うと：</p>
        $$2\\sin\\left(\\frac{\\theta}{2}\\right)\\sum_{n=1}^{M} \\sin(n\\theta) = \\cos\\left(\\frac{\\theta}{2}\\right) - \\cos\\left(\\left(M+\\frac{1}{2}\\right)\\theta\\right) = \\cos\\left(\\frac{\\pi k}{N}\\right) - (-1)^k$$
        <p>よって $\\hat{x}(k) = i\\dfrac{(-1)^k - \\cos(\\frac{\\pi k}{N})}{\\sin(\\frac{\\pi k}{N})}$。$k$ の偶奇で整理すると（$k=0$ も偶数に含まれる）：</p>
        $$\\hat{x}(k) = \\begin{cases} i\\tan\\left(\\dfrac{\\pi k}{2N}\\right) & (k\\text{ が偶数}) \\\\[6pt] -i\\cot\\left(\\dfrac{\\pi k}{2N}\\right) & (k\\text{ が奇数}) \\end{cases}$$
      </div>
    `
  },

  // ==================== 第7回：畳み込み積分 ====================
  {
    id: 'p-conv-imp',
    category: 'conv',
    source: '第7回 例題＆練習問題（1）',
    difficulty: '基本・必出',
    title: 'LTIシステムのインパルス応答計算',
    body: `
      <p>インパルス応答が次で与えられる LTI システムがある：</p>
      $$g(t) = \\begin{cases} 1 - t & (0 \\le t \\le 1) \\\\ 0 & (\\text{それ以外}) \\end{cases}$$
      <div class="svg-figure">
        <svg width="210" height="110" viewBox="0 0 210 110">
          <line x1="20" y1="85" x2="195" y2="85" stroke="#334155" stroke-width="1.5"/>
          <line x1="55" y1="100" x2="55" y2="12" stroke="#334155" stroke-width="1.5"/>
          <polygon points="195,85 188,81 188,89" fill="#334155"/>
          <polygon points="55,12 51,19 59,19" fill="#334155"/>
          <polygon points="55,85 55,30 125,85" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.2"/>
          <text x="188" y="102" font-size="13" fill="#334155" font-style="italic">t</text>
          <text x="64" y="24" font-size="13" fill="#0f766e" font-weight="bold">g(t)</text>
          <text x="41" y="34" font-size="12" fill="#334155">1</text>
          <text x="43" y="100" font-size="12" fill="#334155">0</text>
          <text x="121" y="100" font-size="12" fill="#334155">1</text>
        </svg>
      </div>
      <p>次の各信号を入力した際の出力 $y(t)$ を求めよ。</p>
      <p><strong>例題：</strong>① $x(t)=\\delta(t)$　② $x(t)=\\delta(t-2)$　③ $x(t)=\\delta(t)+\\delta(t-2)$　④ $x(t)=\\delta(t)+\\delta(t-0.5)$</p>
      <p><strong>練習問題(1)：</strong>(a) $x(t)=2\\delta(t)$　(b) $x(t)=\\delta(t-3)$　(c) $x(t)=0.5\\delta(t+1)$</p>
    `,
    hint: `
      <p>LTIシステムでは $a\\delta(t-t_0) \\to a\\,g(t-t_0)$。$g(t)$ の三角形を右に $t_0$ ずらし、高さを $a$ 倍するだけ！重なる区間（例題④の $0.5 \\le t \\le 1$）は2つの式を足し算します。</p>
    `,
    solution: `
      <div class="sol-step">
        <strong>例題の解答</strong>
        <ul>
          <li>① $y(t) = g(t)$（$0 \\le t \\le 1$ で $1-t$）</li>
          <li>② $y(t) = g(t-2) = \\begin{cases} 3-t & (2 \\le t \\le 3) \\\\ 0 & (\\text{その他}) \\end{cases}$</li>
          <li>③ $y(t) = g(t) + g(t-2)$（$[0,1]$ と $[2,3]$ に同じ三角形が2つ並ぶ）</li>
          <li>④ $y(t) = g(t) + g(t-0.5) = \\begin{cases} 1-t & (0 \\le t < 0.5) \\\\ (1-t) + (1.5-t) = 2.5 - 2t & (0.5 \\le t \\le 1) \\\\ 1.5 - t & (1 < t \\le 1.5) \\\\ 0 & (\\text{その他}) \\end{cases}$</li>
        </ul>
      </div>
      <div class="sol-step">
        <strong>練習問題(1) の解答と出力波形図</strong>
        <div class="svg-figure">
          ${SVG.plot({
            width: 195, height: 118, xMin: -0.6, xMax: 2, yMin: -0.2, yMax: 2.4,
            title: '(a) 2g(t)', xLabel: 't', ticksX: [0, 1], ticksY: [2],
            curves: [{ pts: [[0, 0], [0, 2], [1, 0]], stroke: '#0f766e', fill: '#ccfbf1' }]
          })}
          ${SVG.plot({
            width: 195, height: 118, xMin: -0.5, xMax: 5, yMin: -0.2, yMax: 1.4,
            title: '(b) g(t - 3)', xLabel: 't', ticksX: [0, 3, 4], ticksY: [1],
            curves: [{ pts: [[3, 0], [3, 1], [4, 0]], stroke: '#0f766e', fill: '#ccfbf1' }]
          })}
          ${SVG.plot({
            width: 195, height: 118, xMin: -2, xMax: 1, yMin: -0.2, yMax: 1.0,
            title: '(c) 0.5g(t + 1)', xLabel: 't', ticksX: [-1, 0], ticksY: [0.5],
            curves: [{ pts: [[-1, 0], [-1, 0.5], [0, 0]], stroke: '#0f766e', fill: '#ccfbf1' }]
          })}
        </div>
        <ul>
          <li>(a) $y(t) = 2g(t) = \\begin{cases} 2(1-t) & (0 \\le t \\le 1) \\\\ 0 & (\\text{その他}) \\end{cases}$（高さ2の直角三角形）</li>
          <li>(b) $y(t) = g(t-3) = \\begin{cases} 4-t & (3 \\le t \\le 4) \\\\ 0 & (\\text{その他}) \\end{cases}$（右に3シフト）</li>
          <li>(c) $y(t) = 0.5g(t+1) = \\begin{cases} -0.5t & (-1 \\le t \\le 0) \\\\ 0 & (\\text{その他}) \\end{cases}$（左に1シフト、高さ0.5）</li>
        </ul>
      </div>
    `
  },
  {
    id: 'p-conv-ex2',
    category: 'conv',
    source: '第7回 練習問題（2）・（3）',
    difficulty: '超頻出',
    title: '矩形パルスとランプ波（三角形）の畳み込み積分',
    body: `
      <p>次の2つの信号の畳み込み積分 $y(t) = (x * g)(t)$ を求めよ。</p>
      $$x(t) = \\begin{cases} 1 & (0 < t \\le 1) \\\\ 0 & (\\text{それ以外}) \\end{cases}, \\qquad g(t) = \\begin{cases} t & (0 < t \\le 2) \\\\ 0 & (\\text{それ以外}) \\end{cases}$$
      <div class="svg-figure">
        <svg width="170" height="105" viewBox="0 0 170 105">
          <line x1="15" y1="82" x2="155" y2="82" stroke="#334155" stroke-width="1.5"/>
          <line x1="45" y1="96" x2="45" y2="12" stroke="#334155" stroke-width="1.5"/>
          <rect x="45" y="42" width="50" height="40" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>
          <text x="54" y="34" font-size="12" fill="#1e3a8a" font-weight="bold">x(t)</text>
          <text x="32" y="46" font-size="12">1</text>
          <text x="34" y="96" font-size="12">0</text>
          <text x="92" y="96" font-size="12">1</text>
        </svg>
        <span style="font-size:1.3rem;font-weight:700;color:#475569;">*</span>
        <svg width="190" height="105" viewBox="0 0 190 105">
          <line x1="15" y1="82" x2="175" y2="82" stroke="#334155" stroke-width="1.5"/>
          <line x1="45" y1="96" x2="45" y2="12" stroke="#334155" stroke-width="1.5"/>
          <polygon points="45,82 135,22 135,82" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
          <text x="54" y="28" font-size="12" fill="#0f766e" font-weight="bold">g(t)</text>
          <text x="32" y="28" font-size="12">2</text>
          <text x="34" y="96" font-size="12">0</text>
          <text x="131" y="96" font-size="12">2</text>
        </svg>
      </div>
      <p class="stat-note">※練習問題(3)のスライドは図の高さが1と描かれていますが数式は練習問題(2)と同一です。図の通り高さ1（傾き $1/2$）の場合は2022年度過去問・問題1と全く同じになります！</p>
    `,
    hint: `
      <p>$g(t-\\tau) = t-\\tau$ が値を持つのは $0 < t-\\tau \\le 2 \\iff t-2 \\le \\tau < t$。$x(\\tau)$ の区間 $[0, 1]$ との重なり方は $0 < t \\le 1$、$1 < t \\le 2$、$2 < t \\le 3$ の3つに分かれます。</p>
    `,
    solution: `
      <div class="sol-formula">
        <strong>【この問題で使う公式】</strong>
        <ul>
          <li>畳み込み積分：$y(t) = \\int_{-\\infty}^{\\infty} x(\\tau)\\,g(t-\\tau)\\,d\\tau$</li>
          <li>積分公式：$\\int (t - \\tau)\\,d\\tau = -\\frac{1}{2}(t-\\tau)^2$（または $t\\tau - \\frac{1}{2}\\tau^2$）</li>
        </ul>
      </div>
      <div class="sol-step">
        <strong>1. $g(t-\\tau)$ の式と範囲</strong>
        <p>$g(\\square) = \\square \\; (0 < \\square \\le 2)$ に $\\square = t-\\tau$ を代入：</p>
        <p>範囲：$0 < t - \\tau \\le 2 \\iff \\mathbf{t-2 \\le \\tau < t}$、式：$g(t-\\tau) = \\mathbf{t - \\tau}$。</p>
      </div>
      <div class="sol-step">
        <strong>2. $t$ の範囲ごとに積分（途中式フル展開）</strong>
        <p><strong>① $t \\le 0$ または $t > 3$：</strong>$x(\\tau)$ の区間 $(0, 1]$ と重ならない $\\implies y(t) = \\mathbf{0}$</p>
        <p><strong>② $0 < t \\le 1$</strong>（重なり $[0, t]$）：</p>
        $$y(t) = \\int_0^t 1\\cdot(t-\\tau)\\,d\\tau = \\left[t\\tau - \\frac{1}{2}\\tau^2\\right]_0^t = \\left(t^2 - \\frac{1}{2}t^2\\right) - 0 = \\mathbf{\\frac{1}{2}t^2}$$
        <p><strong>③ $1 < t \\le 2$</strong>（重なり $[0, 1]$）：</p>
        $$y(t) = \\int_0^1 (t-\\tau)\\,d\\tau = \\left[t\\tau - \\frac{1}{2}\\tau^2\\right]_0^1 = \\left(t - \\frac{1}{2}\\right) - 0 = \\mathbf{t - \\frac{1}{2}}$$
        <p><strong>④ $2 < t \\le 3$</strong>（重なり $[t-2, 1]$）：</p>
        $$y(t) = \\int_{t-2}^{1} (t-\\tau)\\,d\\tau = \\left[-\\frac{1}{2}(t-\\tau)^2\\right]_{t-2}^{1} = -\\frac{1}{2}(t-1)^2 - \\left(-\\frac{1}{2}\\cdot 2^2\\right)$$
        $$= -\\frac{1}{2}(t^2 - 2t + 1) + 2 = \\mathbf{-\\frac{1}{2}t^2 + t + \\frac{3}{2}}$$
      </div>
      <div class="sol-note">検算：$t=1$ で ②・③とも $\\frac{1}{2}$、$t=2$ で ③・④とも $\\frac{3}{2}$、$t=3$ で $0$ に一致！</div>
    `
  },
  {
    id: 'p-conv-hw1',
    category: 'conv',
    source: '第7回 教室外学習課題（1）',
    difficulty: '標準',
    title: '同じ矩形パルス同士の畳み込み積分（三角波になる！）',
    body: `
      <p>次の2つの信号の畳み込み積分 $y(t) = (x * g)(t)$ を求めよ。</p>
      $$x(t) = g(t) = \\begin{cases} 1 & (-1 < t < 1) \\\\ 0 & (\\text{それ以外}) \\end{cases}$$
    `,
    hint: `
      <p>$g(t-\\tau)$ は $t-1 < \\tau < t+1$ で $1$。$x(\\tau)$ の区間 $(-1, 1)$ との重なり幅がそのまま面積（積分値）になります。</p>
    `,
    solution: `
      <div class="sol-step">
        <ul>
          <li>$t \\le -2$ または $t \\ge 2$：重なりなし $\\implies y(t) = 0$</li>
          <li>$-2 < t \\le 0$（重なり $[-1, t+1]$）：
            $$y(t) = \\int_{-1}^{t+1} 1\\,d\\tau = (t+1) - (-1) = t + 2$$
          </li>
          <li>$0 < t < 2$（重なり $[t-1, 1]$）：
            $$y(t) = \\int_{t-1}^{1} 1\\,d\\tau = 1 - (t-1) = 2 - t$$
          </li>
        </ul>
        <p><strong>答え：</strong>$y(t) = \\begin{cases} 2 - |t| & (-2 < t < 2) \\\\ 0 & (\\text{それ以外}) \\end{cases}$（底辺 $[-2,2]$、高さ $2$ の二等辺三角形）</p>
        <div class="svg-figure">
          ${SVG.plot({
            width: 240, height: 125, xMin: -3, xMax: 3, yMin: -0.2, yMax: 2.5,
            title: '出力波形 y(t) = 2 - |t|', xLabel: 't',
            ticksX: [-2, 0, 2], ticksY: [2],
            curves: [{ pts: [[-2, 0], [0, 2], [2, 0]], stroke: '#0f766e', fill: '#ccfbf1' }]
          })}
        </div>
      </div>
    `
  },
  {
    id: 'p-conv-hw2',
    category: 'conv',
    source: '第7回 教室外学習課題（2）',
    difficulty: '標準・重要',
    title: '単位ステップ信号と三角パルスの畳み込み積分',
    body: `
      <p>次の2つの信号の畳み込み積分 $y(t) = (x * g)(t)$ を求めよ。</p>
      $$x(t) = u(t), \\qquad g(t) = \\begin{cases} t & (0 < t \\le 1) \\\\ 2-t & (1 \\le t < 2) \\\\ 0 & (\\text{それ以外}) \\end{cases}$$
    `,
    hint: `
      <p>交換法則 $(u * g)(t) = \\int_{-\\infty}^{\\infty} g(\\tau) u(t-\\tau)\\,d\\tau = \\int_{-\\infty}^{t} g(\\tau)\\,d\\tau$ を使うと、単に「$g(\\tau)$ を $0$ から $t$ まで積分するだけ」になって超ラクです！</p>
    `,
    solution: `
      <div class="sol-formula">
        <strong>【この問題で使う公式】</strong>
        <ul>
          <li>畳み込みの交換法則：$u * g = g * u$</li>
          <li>単位ステップとの畳み込み：$(u * g)(t) = \\int_{-\\infty}^{\\infty} g(\\tau)u(t-\\tau)\\,d\\tau = \\int_{-\\infty}^{t} g(\\tau)\\,d\\tau$</li>
        </ul>
      </div>
      <div class="sol-step">
        <p>$u(t-\\tau)$ は $t-\\tau \\ge 0 \\iff \\tau \\le t$ で $1$ なので、$y(t) = \\int_{-\\infty}^{t} g(\\tau)\\,d\\tau$（$g$ を $t$ まで積分するだけ！）になる。</p>
        <p><strong>① $t \\le 0$：</strong>$y(t) = \\mathbf{0}$</p>
        <p><strong>② $0 < t \\le 1$：</strong></p>
        $$y(t) = \\int_0^t \\tau\\,d\\tau = \\left[\\frac{1}{2}\\tau^2\\right]_0^t = \\mathbf{\\frac{1}{2}t^2}$$
        <p><strong>③ $1 < t \\le 2$：</strong></p>
        $$y(t) = \\int_0^1 \\tau\\,d\\tau + \\int_1^t (2-\\tau)\\,d\\tau = \\frac{1}{2} + \\left[2\\tau - \\frac{1}{2}\\tau^2\\right]_1^t = \\frac{1}{2} + \\left(2t - \\frac{1}{2}t^2\\right) - \\left(2 - \\frac{1}{2}\\right) = \\mathbf{-\\frac{1}{2}t^2 + 2t - 1}$$
        <p><strong>④ $t > 2$：</strong></p>
        $$y(t) = \\int_0^1 \\tau\\,d\\tau + \\int_1^2 (2-\\tau)\\,d\\tau = \\frac{1}{2} + \\frac{1}{2} = \\mathbf{1}$$
      </div>
      <div class="sol-note">検算：$t=1$ で ②・③とも $\\frac{1}{2}$、$t=2$ で ③・④とも $1$。滑らかに一致！</div>
    `
  },

  // ==================== 複素フーリエ展開（6問題.pdf） ====================
  {
    id: 'p-cf-1',
    category: 'fourier',
    source: '配布資料 6問題.pdf 問題1',
    difficulty: '標準',
    title: '三角波の複素フーリエ係数 c_n を求める',
    body: `
      <p>周期 $T = \\pi$ で、$-\\frac{\\pi}{2} \\le t \\le \\frac{\\pi}{2}$ の範囲で $f(t) = |t|$ となる三角波の複素フーリエ係数 $c_n$ を求めよ。</p>
      <div class="svg-figure">
        <svg width="310" height="105" viewBox="0 0 310 105">
          <line x1="15" y1="82" x2="295" y2="82" stroke="#334155" stroke-width="1.5"/>
          <line x1="155" y1="95" x2="155" y2="12" stroke="#334155" stroke-width="1.2" stroke-dasharray="3,3"/>
          <line x1="25" y1="26" x2="285" y2="26" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/>
          <polyline points="25,54 55,82 105,26 155,82 205,26 255,82 285,54" fill="none" stroke="#1e3a8a" stroke-width="2.2"/>
          <text x="5" y="30" font-size="11" fill="#334155">π/2</text>
          <text x="45" y="98" font-size="11">-π</text>
          <text x="90" y="98" font-size="11">-π/2</text>
          <text x="152" y="98" font-size="11">0</text>
          <text x="195" y="98" font-size="11">π/2</text>
          <text x="250" y="98" font-size="11">π</text>
        </svg>
      </div>
    `,
    hint: `
      <p>周期 $T = \\pi$ なので $2\\pi f_0 = \\frac{2\\pi}{\\pi} = 2$。$f(t)=|t|$ は偶関数なので、$c_n = \\frac{2}{\\pi}\\int_0^{\\pi/2} t\\cos(2nt)\\,dt$ として部分積分します（$n=0$ は別計算！）。</p>
    `,
    solution: `
      <div class="sol-step">
        <p>周期 $T = \\pi$ より $2\\pi f_0 = 2$。定義より $c_n = \\frac{1}{\\pi}\\int_{-\\pi/2}^{\\pi/2} |t| e^{-i 2nt}\\,dt$。</p>
        <p><strong>$n = 0$ のとき：</strong></p>
        $$c_0 = \\frac{2}{\\pi}\\int_0^{\\pi/2} t\\,dt = \\frac{2}{\\pi} \\cdot \\frac{\\pi^2}{8} = \\frac{\\pi}{4}$$
        <p><strong>$n \\ne 0$ のとき：</strong>$|t|$ は偶関数なので虚部（$\\sin$）は消え、</p>
        $$c_n = \\frac{2}{\\pi}\\int_0^{\\pi/2} t\\cos(2nt)\\,dt = \\frac{2}{\\pi}\\left[\\frac{t\\sin(2nt)}{2n} + \\frac{\\cos(2nt)}{4n^2}\\right]_0^{\\pi/2} = \\frac{\\cos(n\\pi) - 1}{2\\pi n^2} = \\frac{(-1)^n - 1}{2\\pi n^2}$$
        <p>すなわち、$n$ が偶数のとき $c_n = 0$、$n$ が奇数のとき $c_n = -\\dfrac{1}{\\pi n^2}$。</p>
      </div>
    `
  },
  {
    id: 'p-cf-2',
    category: 'fourier',
    source: '配布資料 6問題.pdf 問題2',
    difficulty: '基本',
    title: '複素フーリエ係数から直流・基本波・第2次高調波を求める',
    body: `
      <p>基本周期 $T = 2\\pi$ の周期信号 $f(t) = \\sum_{n=-2}^{2} c_n e^{2\\pi i f_0 n t}$ において、</p>
      $$c_0 = 1, \\qquad c_1 = c_{-1} = 0.25, \\qquad c_2 = c_{-2} = 0.5$$
      <p>のとき、直流成分、基本波成分、第2次高調波成分を求めよ。</p>
    `,
    hint: `
      <p>$T = 2\\pi \\implies 2\\pi f_0 = 1$。$e^{int} + e^{-int} = 2\\cos(nt)$ を使って実数式にまとめます。</p>
    `,
    solution: `
      <div class="sol-step">
        <ul>
          <li><strong>直流成分（$n=0$）：</strong>$c_0 = 1$</li>
          <li><strong>基本波成分（$n=\\pm 1$）：</strong>$0.25(e^{it} + e^{-it}) = 0.25 \\cdot 2\\cos t = 0.5\\cos t$</li>
          <li><strong>第2次高調波成分（$n=\\pm 2$）：</strong>$0.5(e^{i2t} + e^{-i2t}) = 0.5 \\cdot 2\\cos(2t) = \\cos(2t)$</li>
        </ul>
        <p><strong>全体の信号：</strong>$f(t) = 1 + 0.5\\cos t + \\cos(2t)$</p>
      </div>
    `
  },
  {
    id: 'p-cf-3',
    category: 'fourier',
    source: '配布資料 6問題.pdf 問題3',
    difficulty: '応用',
    title: '矩形波の振幅スペクトルと位相スペクトル',
    body: `
      <p>周期 $T$ で、$0 \\le t \\le \\frac{2T}{3}$ のとき $1$、$\\frac{2T}{3} < t < T$ のとき $0$（$-\\frac{T}{3} < t < 0$ で $0$）となる矩形波の振幅スペクトル $|c_n|$ と位相スペクトル $\\theta_n$ を求めよ。</p>
      <p><strong>ヒント公式：</strong>$1 - \\cos 2A = 2\\sin^2 A,\\quad \\sin 2A = 2\\sin A\\cos A$</p>
    `,
    hint: `
      <p>$c_n = \\frac{1}{T}\\int_0^{2T/3} e^{-i\\frac{2\\pi n}{T}t}\\,dt = \\frac{1 - e^{-i\\frac{4\\pi n}{3}}}{i 2\\pi n}$。分子から $e^{-i\\frac{2\\pi n}{3}}$ をくくり出すと一気に極形式になります！</p>
    `,
    solution: `
      <div class="sol-step">
        <p><strong>$n = 0$ のとき：</strong>$c_0 = \\frac{1}{T} \\cdot \\frac{2T}{3} = \\frac{2}{3}$（振幅 $\\frac{2}{3}$、位相 $0$）</p>
        <p><strong>$n \\ne 0$ のとき：</strong></p>
        $$c_n = \\frac{1}{T}\\int_0^{2T/3} e^{-i\\frac{2\\pi n}{T}t}\\,dt = \\frac{1 - e^{-i\\frac{4\\pi n}{3}}}{i 2\\pi n} = e^{-i\\frac{2\\pi n}{3}} \\cdot \\frac{e^{i\\frac{2\\pi n}{3}} - e^{-i\\frac{2\\pi n}{3}}}{2i \\cdot \\pi n} = \\frac{\\sin\\left(\\frac{2\\pi n}{3}\\right)}{\\pi n} e^{-i\\frac{2\\pi n}{3}}$$
        <ul>
          <li><strong>振幅スペクトル：</strong>$|c_n| = \\left|\\dfrac{\\sin\\left(\\frac{2\\pi n}{3}\\right)}{\\pi n}\\right|$（$n$ が $3$ の倍数のとき $0$）</li>
          <li><strong>位相スペクトル：</strong>$\\dfrac{\\sin(\\frac{2\\pi n}{3})}{\\pi n} > 0$ のとき $\\theta_n = -\\dfrac{2\\pi n}{3}$、負のときは $\\pm\\pi$ ずれる</li>
        </ul>
      </div>
    `
  },
  {
    id: 'p-cf-4',
    category: 'fourier',
    source: '配布資料 6問題.pdf 章末問題 5-35',
    difficulty: '標準・頻出',
    title: 'x(t) = sin³t の複素フーリエ展開・振幅/位相スペクトル',
    body: `
      <p>次の関数（周期 $2\\pi$）を複素フーリエ展開し、振幅スペクトル $|c_n|$ と位相スペクトル $\\theta_n$ を求めよ。</p>
      $$x_8(t) = \\sin^3 t$$
    `,
    hint: `
      <p>積分する必要はありません！$\\sin t = \\frac{e^{it}-e^{-it}}{2i}$ をそのまま3乗して展開するだけで $c_n$ がすべて読み取れます。</p>
    `,
    solution: `
      <div class="sol-step">
        <strong>オイラーの公式で直接展開</strong>
        $$\\sin^3 t = \\left(\\frac{e^{it} - e^{-it}}{2i}\\right)^3 = \\frac{e^{i3t} - 3e^{it} + 3e^{-it} - e^{-i3t}}{-8i} = \\frac{i}{8}e^{i3t} - \\frac{3i}{8}e^{it} + \\frac{3i}{8}e^{-it} - \\frac{i}{8}e^{-i3t}$$
        <p>よって非ゼロの複素フーリエ係数は：</p>
        <ul>
          <li>$c_1 = -\\frac{3}{8}i = \\frac{3}{8}e^{-i\\frac{\\pi}{2}} \\implies |c_1| = \\frac{3}{8},\\; \\theta_1 = -\\frac{\\pi}{2}$</li>
          <li>$c_{-1} = \\frac{3}{8}i = \\frac{3}{8}e^{i\\frac{\\pi}{2}} \\implies |c_{-1}| = \\frac{3}{8},\\; \\theta_{-1} = +\\frac{\\pi}{2}$</li>
          <li>$c_3 = \\frac{1}{8}i = \\frac{1}{8}e^{i\\frac{\\pi}{2}} \\implies |c_3| = \\frac{1}{8},\\; \\theta_3 = +\\frac{\\pi}{2}$</li>
          <li>$c_{-3} = -\\frac{1}{8}i = \\frac{1}{8}e^{-i\\frac{\\pi}{2}} \\implies |c_{-3}| = \\frac{1}{8},\\; \\theta_{-3} = -\\frac{\\pi}{2}$</li>
          <li>その他の $n$ はすべて $c_n = 0$</li>
        </ul>
      </div>
    `
  }
];
