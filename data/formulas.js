window.FORMULAS_DATA = [
  {
    id: 'f-step',
    category: 'step',
    badge: '第1回・念のため対策',
    badgeClass: 'badge-amber',
    title: '基本的な連続時間信号（単位ステップ・矩形・符号・時間軸操作）',
    html: `
      <p>第1回後半の筆記内容であり、例年の中間試験で<strong>大問1（14〜20点）</strong>として必出だったテーマです。第7回の畳み込み積分の反転・スライドでもそのまま使います。</p>
      <div class="formula-box amber">
        $$\\text{単位ステップ信号：} \\; u(t) = \\begin{cases} 1 & (t \\ge 0) \\\\ 0 & (t < 0) \\end{cases}, \\qquad \\text{矩形信号：} \\; \\mathrm{rect}(t) = \\begin{cases} 1 & (|t| < 0.5) \\\\ 0 & (|t| > 0.5) \\end{cases}$$
        $$\\text{符号信号：} \\; \\mathrm{sgn}(t) = \\begin{cases} 1 & (t > 0) \\\\ -1 & (t < 0) \\end{cases} = 2u(t) - 1, \\qquad \\mathrm{rect}(t) = u(t + 0.5) - u(t - 0.5)$$
      </div>
      <div class="formula-grid">
        <div class="mini-card">
          <h4>時間軸の3大操作（ミス厳禁！）</h4>
          <ul>
            <li><strong>時間軸推移（シフト）</strong>：$x(t - k)$ は $k > 0$ で<strong>右へ $k$ 移動</strong>（遅れ）、$x(t + k)$ は左へ移動</li>
            <li><strong>反転</strong>：$x(-t)$ は縦軸（$t=0$）を中心に左右反転</li>
            <li><strong>スケーリング</strong>：$x(at)$ は $a > 1$ で横方向に $\\frac{1}{a}$ 倍（縮む）、$0 < a < 1$ で伸びる</li>
            <li><strong>重要ワザ</strong>：$u(at) = u(t)$（$a > 0$ のとき形は変わらない！例：$tu(2t) = tu(t)$）</li>
          </ul>
        </div>
        <div class="mini-card">
          <h4>反転＋シフトの安全な読み方</h4>
          <p>$u(7 - 3t)$ や $x(1 - t)$ のように $-t$ が入るときは、<strong>中身が $0$ 以上になる条件を不等式で解く</strong>のが最も確実！</p>
          <ul>
            <li>$u(7 - 3t) = 1 \\iff 7 - 3t \\ge 0 \\iff t \\le \\frac{7}{3}$</li>
            <li>$x(a - t)$ は「$x(t)$ を反転してから右に $a$ シフト」（点 $t=a$ が元の $0$ に対応）</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 'f-sampling',
    category: 'dft',
    badge: '第5回・基礎',
    badgeClass: 'badge-blue',
    title: 'フーリエ変換・サンプリング定理（標本化定理）',
    html: `
      <p>非周期の連続時間信号 $x(t)$ の周波数成分を調べるのが<strong>フーリエ変換</strong>。計算機で扱うために一定間隔 $\\Delta t$ で抜き出す（サンプリングする）ときの条件が<strong>サンプリング定理</strong>です。</p>
      <div class="formula-box">
        $$\\hat{x}(f) = \\int_{-\\infty}^{\\infty} x(t) e^{-2\\pi i f t} \\, dt, \\qquad x(t) = \\int_{-\\infty}^{\\infty} \\hat{x}(f) e^{2\\pi i f t} \\, df$$
      </div>
      <div class="formula-grid">
        <div class="mini-card">
          <h4>サンプリング定理（標本化定理）</h4>
          <p>アナログ信号の最大周波数 $f_m$（角周波数 $\\omega_m$）に対し、元の信号を完全に復元するには<strong>2倍より高い周波数</strong>でサンプリングする必要がある：</p>
          $$f_s > 2 f_m \\quad (\\omega_m T < \\pi)$$
          <p>限界の周波数 $f_N = f_s / 2$ を<strong>ナイキスト周波数</strong>と呼ぶ。</p>
        </div>
        <div class="mini-card">
          <h4>折り返し雑音（エイリアシング）</h4>
          <p>$\\omega_m T \\ge \\pi$（サンプリング周波数が不足）すると、周波数領域でスペクトル同士が重なり合い、元の信号に戻せなくなる現象。</p>
        </div>
      </div>
    `
  },
  {
    id: 'f-dft',
    category: 'dft',
    badge: '第5回・超頻出',
    badgeClass: 'badge-blue',
    title: '離散フーリエ変換（DFT）・逆変換（IDFT）と回転子',
    html: `
      <p>長さ $N$ の離散信号 $x(0), x(1), \\dots, x(N-1)$ を周波数領域 $\\hat{x}(k)$ に変換する式です。<strong>定義式・回転子・行列</strong>の3つを自在に行き来できるのが最重要です。</p>
      <div class="formula-box">
        $$\\text{DFT：} \\quad \\hat{x}(k) = \\sum_{n=0}^{N-1} x(n) e^{-i\\frac{2\\pi}{N}kn} = \\sum_{n=0}^{N-1} x(n) W_N^{kn} \\qquad (k = 0, 1, \\dots, N-1)$$
        $$\\text{IDFT：} \\quad x(n) = \\frac{1}{N} \\sum_{k=0}^{N-1} \\hat{x}(k) e^{i\\frac{2\\pi}{N}nk} = \\frac{1}{N} \\sum_{k=0}^{N-1} \\hat{x}(k) W_N^{-nk} \\qquad (n = 0, 1, \\dots, N-1)$$
        $$\\text{回転子（Twiddle Factor）：} \\quad W_N = e^{-i\\frac{2\\pi}{N}}, \\qquad W_N^{nk} = e^{-i\\frac{2\\pi}{N}nk}$$
      </div>
      <div class="formula-grid">
        <div class="mini-card">
          <h4>回転子の重要性質（ここがテストに出る！）</h4>
          <ul>
            <li><strong>時計回り</strong>：指数が1増えるごとに $-\\frac{2\\pi}{N}$ だけ<strong>時計回り</strong>に回転</li>
            <li><strong>巡回性（周期性）</strong>：$W_N^{m + N} = W_N^m$（$N$ で割った余りで簡約できる！）</li>
            <li><strong>対称性</strong>：$W_N^{N-k} = W_N^{-k} = \\overline{W_N^k}$</li>
            <li><strong>反転性</strong>：$W_N^{N/2} = -1$（$N$ が偶数のとき）</li>
          </ul>
        </div>
        <div class="mini-card">
          <h4>よく使う値（暗記レベル）</h4>
          <ul>
            <li>$N=4$：$W_4^0 = 1,\\; W_4^1 = -i,\\; W_4^2 = -1,\\; W_4^3 = i$</li>
            <li>$N=8$：$W_8^0 = 1,\\; W_8^1 = \\frac{\\sqrt{2}-i\\sqrt{2}}{2},\\; W_8^2 = -i,\\; W_8^3 = \\frac{-\\sqrt{2}-i\\sqrt{2}}{2},\\; W_8^4 = -1$</li>
            <li>$W_8^5 = \\frac{-\\sqrt{2}+i\\sqrt{2}}{2},\\; W_8^6 = i,\\; W_8^7 = \\frac{\\sqrt{2}+i\\sqrt{2}}{2}$</li>
          </ul>
        </div>
      </div>
      <div class="formula-box">
        $$N=4\\text{ の回転子行列：} \\quad \\mathbf{W}_{44} = \\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{bmatrix}, \\qquad \\mathbf{W}^*_{44} = \\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{bmatrix}$$
      </div>
      <p><strong>注意点：</strong>逆変換（IDFT）のときは必ず先頭に $\\dfrac{1}{N}$ を掛けるのを忘れないこと！また、解析的に $\\sin, \\cos$ に直すときはオイラーの公式 $e^{i\\theta} + e^{-i\\theta} = 2\\cos\\theta$、$e^{i\\theta} - e^{-i\\theta} = 2i\\sin\\theta$ を使います。</p>
    `
  },
  {
    id: 'f-fft',
    category: 'dft',
    badge: '第5回・知識',
    badgeClass: 'badge-slate',
    title: 'DFTの計算量と高速フーリエ変換（FFT）',
    html: `
      <div class="formula-grid">
        <div class="mini-card">
          <h4>計算量の比較</h4>
          <ul>
            <li><strong>通常のDFT</strong>：$N$ 点の行列積なので計算量は $O(N^2)$</li>
            <li><strong>FFT（高速フーリエ変換）</strong>：$N$ が $2^m$ のとき、回転子の対称性・周期性を使って偶数番・奇数番に分割し $O(N \\log_2 N)$ に高速化</li>
          </ul>
        </div>
        <div class="mini-card">
          <h4>実信号のDFTの対称性</h4>
          <p>元の信号 $x(n)$ が実数のとき、周波数スペクトルは共役対称になる：</p>
          $$\\hat{x}(N - k) = \\overline{\\hat{x}(k)}$$
          <p>（例：$N=8$ なら $\\hat{x}(7)=\\overline{\\hat{x}(1)},\\; \\hat{x}(6)=\\overline{\\hat{x}(2)},\\; \\hat{x}(5)=\\overline{\\hat{x}(3)}$）</p>
        </div>
      </div>
    `
  },
  {
    id: 'f-lti',
    category: 'conv',
    badge: '第7回・基礎',
    badgeClass: 'badge-teal',
    title: '単位インパルス信号・LTIシステム・インパルス応答',
    html: `
      <p>任意の連続時間信号は単位インパルス信号 $\\delta(t)$ の和（積分）で表せるため、LTIシステムの出力は<strong>インパルス応答 $g(t)$ との畳み込み積分</strong>で完全に決まります。</p>
      <div class="formula-box teal">
        $$\\text{単位インパルス信号：} \\quad \\delta(t) = \\begin{cases} \\infty & (t=0) \\\\ 0 & (t \\ne 0) \\end{cases}, \\qquad \\int_{-\\infty}^{\\infty} \\delta(t) \\, dt = 1$$
        $$\\text{ステップ信号との関係：} \\quad \\delta(t) = \\frac{d}{dt} u(t), \\qquad u(t) = \\int_{-\\infty}^{t} \\delta(\\tau) \\, d\\tau$$
      </div>
      <div class="formula-grid">
        <div class="mini-card">
          <h4>LTIシステム（線形時不変システム）</h4>
          <ul>
            <li><strong>線形性（Linear）</strong>：$a x_1(t) + b x_2(t) \\to a y_1(t) + b y_2(t)$（重ね合わせの理）</li>
            <li><strong>時不変性（Time-Invariant）</strong>：$x(t - t_0) \\to y(t - t_0)$（入力をずらすと出力も同じだけずれる）</li>
          </ul>
        </div>
        <div class="mini-card">
          <h4>インパルス入力に対する出力（超基本！）</h4>
          <p>インパルス応答が $g(t)$ の LTI システムに $x(t) = a\\,\\delta(t - t_0)$ を入力すると：</p>
          $$y(t) = a\\,g(t - t_0)$$
          <p>和の入力 $a\\,\\delta(t-t_1) + b\\,\\delta(t-t_2)$ ならそのまま $a\\,g(t-t_1) + b\\,g(t-t_2)$！</p>
        </div>
      </div>
    `
  },
  {
    id: 'f-conv',
    category: 'conv',
    badge: '第7回・超頻出',
    badgeClass: 'badge-teal',
    title: '畳み込み積分（Convolution）の定義と必勝4ステップ',
    html: `
      <div class="formula-box teal">
        $$y(t) = (x * g)(t) = \\int_{-\\infty}^{\\infty} x(\\tau)\\,g(t - \\tau)\\,d\\tau = \\int_{-\\infty}^{\\infty} x(t - \\tau)\\,g(\\tau)\\,d\\tau$$
      </div>
      <div class="formula-grid">
        <div class="mini-card">
          <h4>テストで絶対にミスしない4ステップ</h4>
          <ol style="margin:0.35rem 0 0;padding-left:1.2rem;font-size:0.88rem;">
            <li><strong>反転する</strong>：$g(\\tau)$ を縦軸で左右反転して $g(-\\tau)$ を描く</li>
            <li><strong>スライドする</strong>：$g(-\\tau)$ を<strong>右に $t$ だけ平行移動</strong>して $g(t - \\tau)$ を描く（$g(-\\tau+1)$ なら右に1、$g(-\\tau-2)$ なら左に2！）</li>
            <li><strong>場合分けする</strong>：$x(\\tau)$ と $g(t-\\tau)$ の重なり方が変わる $t$ の境界をすべて見つける</li>
            <li><strong>積分＆連続性チェック</strong>：各区間で積分し、<strong>境界の $t$ を左右の式に代入して値が一致するか検算</strong>する！</li>
          </ol>
        </div>
        <div class="mini-card">
          <h4>畳み込み定理（フーリエ変換との関係）</h4>
          <p>時間領域の畳み込み積分は、周波数領域では<strong>単なる掛け算</strong>になる：</p>
          $$\\mathcal{F}[x(t) * g(t)] = \\hat{x}(f) \\cdot \\hat{g}(f)$$
          <p>さらに $x * g = g * x$（交換法則）が成り立つので、簡単な方を動かすことも可能（ただし問題で指定された $g(t-\\tau)$ に従うこと）。</p>
        </div>
      </div>
    `
  },
  {
    id: 'f-complex-fourier',
    category: 'fourier',
    badge: '複素フーリエ',
    badgeClass: 'badge-purple',
    title: '複素フーリエ級数展開・振幅スペクトル・位相スペクトル',
    html: `
      <p>周期 $T$（基本周波数 $f_0 = 1/T$）の周期信号 $x(t)$ を複素指数関数で展開する形式です（配布資料「6問題.pdf」の範囲）。</p>
      <div class="formula-box">
        $$x(t) = \\sum_{n=-\\infty}^{\\infty} c_n e^{i 2\\pi f_0 n t}, \\qquad c_n = \\frac{1}{T} \\int_{-T/2}^{T/2} x(t) e^{-i 2\\pi f_0 n t} \\, dt$$
      </div>
      <div class="formula-grid">
        <div class="mini-card">
          <h4>振幅スペクトルと位相スペクトル</h4>
          <p>複素フーリエ係数 $c_n = \\mathrm{Re}(c_n) + i\\,\\mathrm{Im}(c_n)$ を極形式 $c_n = |c_n| e^{i\\theta_n}$ で表したとき：</p>
          <ul>
            <li><strong>振幅スペクトル</strong>：$|c_n| = \\sqrt{\\mathrm{Re}(c_n)^2 + \\mathrm{Im}(c_n)^2}$</li>
            <li><strong>位相スペクトル</strong>：$\\theta_n = \\arg(c_n) = \\tan^{-1}\\!\\left(\\dfrac{\\mathrm{Im}(c_n)}{\\mathrm{Re}(c_n)}\\right)$（象限に注意！）</li>
          </ul>
        </div>
        <div class="mini-card">
          <h4>成分の呼び方とオイラー変換</h4>
          <ul>
            <li>$n = 0$ の項 $c_0$：<strong>直流成分</strong>（平均値）</li>
            <li>$n = \\pm 1$ の和：<strong>基本波成分</strong></li>
            <li>$n = \\pm 2$ の和：<strong>第2次高調波成分</strong></li>
            <li>$\\sin t = \\dfrac{e^{it} - e^{-it}}{2i}, \\quad \\cos t = \\dfrac{e^{it} + e^{-it}}{2}$ を使うと積分なしで一発展開できる問題も多い！</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 'f-sheet',
    category: 'sheet',
    badge: '試験配布公式集',
    badgeClass: 'badge-amber',
    title: '試験で配布される公式集（三角関数・微積分・よく使う変形）',
    html: `
      <p>例年、試験用紙の別紙または末尾に以下の公式集が配布されます。暗記よりも<strong>「どの公式をいつ使うか」</strong>を把握しておきましょう。</p>
      <table class="data-table">
        <thead>
          <tr><th>分類</th><th>公式</th><th>よく使う場面</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>加法定理</td>
            <td>$\\sin(\\alpha \\pm \\beta) = \\sin\\alpha\\cos\\beta \\pm \\cos\\alpha\\sin\\beta$<br>$\\cos(\\alpha \\pm \\beta) = \\cos\\alpha\\cos\\beta \\mp \\sin\\alpha\\sin\\beta$</td>
            <td>端点の $\\sin(\\theta \\pm \\frac{\\pi}{2})$ の簡約</td>
          </tr>
          <tr>
            <td>2倍角・半角</td>
            <td>$\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$<br>$\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha = 2\\cos^2\\alpha - 1 = 1 - 2\\sin^2\\alpha$<br>$\\sin^2\\frac{\\alpha}{2} = \\frac{1-\\cos\\alpha}{2}, \\quad \\cos^2\\frac{\\alpha}{2} = \\frac{1+\\cos\\alpha}{2}$</td>
            <td>複素フーリエの振幅整理（$1-\\cos 2A = 2\\sin^2 A$）、DFTの解析式</td>
          </tr>
          <tr>
            <td>積和の公式</td>
            <td>$\\sin\\alpha\\cos\\beta = \\frac{1}{2}\\{\\sin(\\alpha+\\beta)+\\sin(\\alpha-\\beta)\\}$<br>$\\cos\\alpha\\cos\\beta = \\frac{1}{2}\\{\\cos(\\alpha+\\beta)+\\cos(\\alpha-\\beta)\\}$<br>$\\sin\\alpha\\sin\\beta = -\\frac{1}{2}\\{\\cos(\\alpha+\\beta)-\\cos(\\alpha-\\beta)\\}$</td>
            <td>$\\cos t \\cos(2\\pi f t)$ のフーリエ変換、第5回課題(2)②の和</td>
          </tr>
          <tr>
            <td>部分積分</td>
            <td>$\\int f(x)g'(x)\\,dx = f(x)g(x) - \\int f'(x)g(x)\\,dx$</td>
            <td>三角波などのフーリエ係数計算</td>
          </tr>
          <tr>
            <td>オイラーの公式（必須）</td>
            <td>$e^{\\pm i\\theta} = \\cos\\theta \\pm i\\sin\\theta$<br>$\\cos\\theta = \\frac{e^{i\\theta}+e^{-i\\theta}}{2}, \\quad \\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$</td>
            <td>DFT/IDFTから $\\sin, \\cos$ への変換、$\\sin^3 t$ の展開</td>
          </tr>
        </tbody>
      </table>
    `
  }
];
