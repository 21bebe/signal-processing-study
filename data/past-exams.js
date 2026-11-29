window.PAST_EXAMS_DATA = {
  '2025': [
    {
      id: 'pe-2025-1',
      year: '2025',
      badge: '問題1（15点）',
      badgeClass: 'badge-purple',
      title: '有限区間 cos t のフーリエ変換',
      body: `
        <p>次の関数のフーリエ変換 $\\hat{x}(f) = \\int_{-\\infty}^{\\infty} x(t) e^{-2\\pi i f t}\\,dt$ を求めよ。</p>
        $$x(t) = \\begin{cases} \\cos t & (-\\frac{\\pi}{2} < t \\le \\frac{\\pi}{2}) \\\\ 0 & (t \\le -\\frac{\\pi}{2},\\; \\frac{\\pi}{2} < t) \\end{cases}$$
      `,
      hint: `
        <p>$e^{-2\\pi i f t} = \\cos(2\\pi f t) - i\\sin(2\\pi f t)$ と展開します。$\\cos t \\sin(2\\pi f t)$ は奇関数なので積分が $0$ になり、$\\cos t \\cos(2\\pi f t)$ に積和の公式を使います。</p>
      `,
      solution: `
        <div class="sol-step">
          <p>積分区間を $[-\\pi/2, \\pi/2]$ に絞り、偶奇性を利用する（$e^{-2\\pi i ft}$ のまま2倍にしないよう注意！）：</p>
          $$\\hat{x}(f) = \\int_{-\\pi/2}^{\\pi/2} \\cos t \\, e^{-2\\pi i f t}\\,dt = 2\\int_0^{\\pi/2} \\cos t \\cos(2\\pi f t)\\,dt$$
          <p>積和の公式 $\\cos\\alpha\\cos\\beta = \\frac{1}{2}\\{\\cos(\\alpha+\\beta)+\\cos(\\alpha-\\beta)\\}$ より：</p>
          $$\\hat{x}(f) = \\int_0^{\\pi/2} \\left\\{\\cos(2\\pi f + 1)t + \\cos(2\\pi f - 1)t\\right\\} dt = \\left[\\frac{\\sin(2\\pi f + 1)t}{2\\pi f + 1} + \\frac{\\sin(2\\pi f - 1)t}{2\\pi f - 1}\\right]_0^{\\pi/2}$$
          $$= \\frac{\\sin(\\pi^2 f + \\frac{\\pi}{2})}{2\\pi f + 1} + \\frac{\\sin(\\pi^2 f - \\frac{\\pi}{2})}{2\\pi f - 1} = \\frac{\\cos(\\pi^2 f)}{2\\pi f + 1} - \\frac{\\cos(\\pi^2 f)}{2\\pi f - 1} = \\frac{2\\cos(\\pi^2 f)}{1 - (2\\pi f)^2}$$
        </div>
      `
    },
    {
      id: 'pe-2025-2',
      year: '2025',
      badge: '問題2（15点）',
      badgeClass: 'badge-teal',
      title: '階段信号と三角波（1-t）の畳み込み積分',
      body: `
        <p>次の2つの信号の畳み込み積分 $x(t) = (f * g)(t)$ を考える。</p>
        $$f(t) = \\begin{cases} 1 & (0 \\le t < 1) \\\\ 2 & (1 \\le t < 2) \\\\ 0 & (\\text{上記以外}) \\end{cases}, \\qquad g(t) = \\begin{cases} 1 - t & (0 \\le t \\le 1) \\\\ 0 & (\\text{上記以外}) \\end{cases}$$
        <div class="svg-figure">
          <svg width="190" height="105" viewBox="0 0 190 105">
            <line x1="15" y1="84" x2="175" y2="84" stroke="#334155" stroke-width="1.5"/>
            <line x1="45" y1="98" x2="45" y2="10" stroke="#334155" stroke-width="1.5"/>
            <polygon points="45,84 45,54 90,54 90,24 135,24 135,84" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>
            <text x="55" y="20" font-size="12" fill="#1e3a8a" font-weight="bold">f(t)</text>
            <text x="32" y="58" font-size="11">1</text>
            <text x="32" y="28" font-size="11">2</text>
            <text x="34" y="98" font-size="11">0</text>
            <text x="87" y="98" font-size="11">1</text>
            <text x="132" y="98" font-size="11">2</text>
          </svg>
          <span style="font-size:1.3rem;font-weight:700;color:#475569;">*</span>
          <svg width="170" height="105" viewBox="0 0 170 105">
            <line x1="15" y1="84" x2="155" y2="84" stroke="#334155" stroke-width="1.5"/>
            <line x1="45" y1="98" x2="45" y2="10" stroke="#334155" stroke-width="1.5"/>
            <polygon points="45,84 45,42 95,84" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>
            <text x="55" y="28" font-size="12" fill="#0f766e" font-weight="bold">g(t)</text>
            <text x="32" y="46" font-size="11">1</text>
            <text x="34" y="98" font-size="11">0</text>
            <text x="92" y="98" font-size="11">1</text>
          </svg>
        </div>
        <p>(1) $g(-\\tau - 2)$ を図示せよ（5点）<br>
        (2) $x(t) = f(t) * g(t)$ を重なり方ごとに分類せよ（5点）<br>
        (3) 畳み込み積分の結果を $t$ の範囲ごとに示せ（5点）</p>
      `,
      hint: `
        <p>$g(-\\tau)$ は $[-1, 0]$ で $\\tau + 1$。$g(-\\tau - 2) = g(-(\\tau + 2))$ は左に2ずれて $[-3, -2]$ になります。一般の $g(t-\\tau) = \\tau + 1 - t$ は $[t-1, t]$ で定義されます。</p>
      `,
      solution: `
        <div class="sol-step">
          <strong>(1) $g(-\\tau - 2)$ の図示</strong>
          <p>$0 \\le -\\tau - 2 \\le 1 \\iff -3 \\le \\tau \\le -2$。$\\tau=-3$ で $0$、$\\tau=-2$ で $1$ に上がる右上がりの直角三角形。</p>
        </div>
        <div class="sol-step">
          <strong>(2)・(3) 範囲ごとの分類と積分結果</strong>
          <p>$g(t-\\tau) = 1 - (t-\\tau) = \\tau + 1 - t$（$t-1 \\le \\tau \\le t$）より：</p>
          <ul>
            <li>① $t < 0$：重なりなし $\\implies x(t) = 0$</li>
            <li>② $0 \\le t < 1$（重なり $[0, t]$、$f=1$）：
              $$x(t) = \\int_0^t (\\tau + 1 - t)\\,d\\tau = \\left[\\frac{1}{2}\\tau^2 + (1-t)\\tau\\right]_0^t = -\\frac{1}{2}t^2 + t$$
            </li>
            <li>③ $1 \\le t < 2$（$[t-1, 1]$ で $f=1$、$[1, t]$ で $f=2$）：
              $$x(t) = \\int_{t-1}^1 (\\tau + 1 - t)\\,d\\tau + \\int_1^t 2(\\tau + 1 - t)\\,d\\tau = \\left(\\frac{1}{2}t^2 - 2t + 2\\right) + \\left(-t^2 + 4t - 3\\right) = -\\frac{1}{2}t^2 + 2t - 1$$
            </li>
            <li>④ $2 \\le t \\le 3$（重なり $[t-1, 2]$、$f=2$）：
              $$x(t) = \\int_{t-1}^2 2(\\tau + 1 - t)\\,d\\tau = \\left[\\tau^2 + 2(1-t)\\tau\\right]_{t-1}^2 = t^2 - 6t + 9 = (3-t)^2$$
            </li>
            <li>⑤ $t > 3$：重なりなし $\\implies x(t) = 0$</li>
          </ul>
        </div>
        <div class="sol-note">検算：$t=1$ で両式 $\\frac{1}{2}$、$t=2$ で両式 $1$、$t=3$ で $0$。すべて連続に一致！</div>
      `
    },
    {
      id: 'pe-2025-3',
      year: '2025',
      badge: '問題3（20点）',
      badgeClass: 'badge-blue',
      title: 'N = 8 の回転子・8点信号のDFTと解析的IDFT',
      body: `
        <p>離散フーリエ変換の式を参考に各問いに答えよ。</p>
        <p>① 回転子 $W_N^{nk}$ について $N=8$ の場合を単位円上に図示せよ（3点）<br>
        ② $N=8$ のとき次の回転子要素を求めよ（4点）：$W_8^1$、$W_8^2$、$W_8^8$（$n=2,k=4$）、$W_8^{36}$（$n=6,k=6$）<br>
        ③ 8点信号 $x(n) = \\left[0,\\; \\frac{2+3\\sqrt{2}}{2},\\; 3,\\; \\frac{-2+3\\sqrt{2}}{2},\\; 0,\\; \\frac{2-3\\sqrt{2}}{2},\\; -3,\\; \\frac{-2-3\\sqrt{2}}{2}\\right]$ のDFTについて $\\hat{x}(1),\\; \\hat{x}(2),\\; \\hat{x}(3)$ を求めよ（9点）<br>
        ④ $\\hat{x}(k)$ から解析的に逆フーリエ変換を行い、元の信号を $\\sin$ または $\\cos$ を含む数式で表せ（4点）<br>
        （ヒント：$\\hat{x}(7)=\\overline{\\hat{x}(1)},\\; \\hat{x}(6)=\\overline{\\hat{x}(2)},\\; \\hat{x}(5)=\\overline{\\hat{x}(3)}$、$\\hat{x}(0)=\\hat{x}(4)=0$）</p>
      `,
      hint: `
        <p>$N=8$ は単位円を8等分し、$W_8^0=1$ から<strong>時計回り</strong>に $45^\\circ$ ずつ配置します。$W_8^{36}$ は $36 = 8 \\times 4 + 4$ なので $W_8^4 = -1$！</p>
      `,
      solution: `
        <div class="sol-step">
          <strong>①・② $N=8$ の回転子要素</strong>
          <ul>
            <li>$W_8^1 = e^{-i\\frac{\\pi}{4}} = \\dfrac{\\sqrt{2}}{2} - \\dfrac{\\sqrt{2}}{2}i = \\dfrac{1-i}{\\sqrt{2}}$（第4象限）</li>
            <li>$W_8^2 = e^{-i\\frac{\\pi}{2}} = -i$</li>
            <li>$W_8^{2\\cdot 4} = W_8^8 = W_8^0 = 1$</li>
            <li>$W_8^{6\\cdot 6} = W_8^{36} = W_8^{32+4} = W_8^4 = -1$</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>③ DFTの計算結果</strong>
          <p>各 $k$ に対し $\\hat{x}(k) = \\sum_{n=0}^{7} x(n) W_8^{kn}$ を計算すると（実部は対称性で打ち消し合い純虚数になる）：</p>
          $$\\hat{x}(1) = -12i, \\qquad \\hat{x}(2) = -4i, \\qquad \\hat{x}(3) = 0$$
          <p>全要素は $\\hat{x}(k) = [0,\\; -12i,\\; -4i,\\; 0,\\; 0,\\; 0,\\; 4i,\\; 12i]$。</p>
        </div>
        <div class="sol-step">
          <strong>④ 解析的IDFT</strong>
          $$x(n) = \\frac{1}{8}\\left(-12i\\,W_8^{-n} - 4i\\,W_8^{-2n} + 4i\\,W_8^{-6n} + 12i\\,W_8^{-7n}\\right)$$
          <p>$W_8^{-7n} = W_8^{n} = e^{-i\\frac{\\pi}{4}n}$、$W_8^{-6n} = W_8^{2n} = e^{-i\\frac{\\pi}{2}n}$ より：</p>
          $$x(n) = \\frac{1}{8}\\left\\{-12i\\left(e^{i\\frac{\\pi}{4}n} - e^{-i\\frac{\\pi}{4}n}\\right) - 4i\\left(e^{i\\frac{\\pi}{2}n} - e^{-i\\frac{\\pi}{2}n}\\right)\\right\\} = 3\\sin\\left(\\frac{\\pi}{4}n\\right) + \\sin\\left(\\frac{\\pi}{2}n\\right)$$
        </div>
      `
    }
  ],

  '2024': [
    {
      id: 'pe-2024-1',
      year: '2024',
      badge: '問題1（14点）',
      badgeClass: 'badge-blue',
      title: 'N = 4 の回転子・回転子行列・4点信号のDFT',
      body: `
        <p>① 回転子 $W_N^{nk}$ について $N=4$ の場合を図示せよ（3点）<br>
        ② $N=4$ の場合のフーリエ変換の回転子行列 $\\mathbf{W}_{44}$ を求めよ（4点）<br>
        ③ 4点信号 $x(n) = [5, 2, -5, 2]$ の離散フーリエ変換行列を求めよ（7点）</p>
      `,
      hint: `
        <p>$\\mathbf{W}_{44}$ に縦ベクトル $[5, 2, -5, 2]^T$ を掛けるだけ。$k=1$ と $k=3$ は虚部が打ち消し合って実数になります。</p>
      `,
      solution: `
        <div class="sol-step">
          <strong>①・② 回転子と行列</strong>
          <p>$W_4^0=1,\\; W_4^1=-i,\\; W_4^2=-1,\\; W_4^3=i$。</p>
          $$\\mathbf{W}_{44} = \\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{bmatrix}$$
        </div>
        <div class="sol-step">
          <strong>③ 4点信号のDFT</strong>
          $$\\hat{\\mathbf{x}} = \\mathbf{W}_{44}\\begin{bmatrix} 5 \\\\ 2 \\\\ -5 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 5+2-5+2 \\\\ 5-2i+5+2i \\\\ 5-2-5-2 \\\\ 5+2i+5-2i \\end{bmatrix} = \\begin{bmatrix} 4 \\\\ 10 \\\\ -4 \\\\ 10 \\end{bmatrix}$$
          <p><strong>答え：</strong>$\\hat{x}(k) = [4, 10, -4, 10]$</p>
        </div>
      `
    },
    {
      id: 'pe-2024-2',
      year: '2024',
      badge: '問題2（11点）',
      badgeClass: 'badge-blue',
      title: '4点信号の逆離散フーリエ変換（行列＆解析式）',
      body: `
        <p>① 離散フーリエ変換の結果が $\\hat{x}(k) = [4, 4i, 0, -4i]$ となる信号がある。逆離散フーリエ変換を行い元の4点信号を復元せよ（7点）<br>
        ② $\\hat{x}(k)$ から解析的に逆フーリエ変換を行い、元の信号を $\\sin$ または $\\cos$ を含む数式で表せ（4点）</p>
      `,
      hint: `
        <p>IDFTでは $\\frac{1}{4}$ と共役転置行列 $\\mathbf{W}^*_{44}$ を使います。解析式では $i \\cdot 2i\\sin(\\frac{\\pi}{2}n) = -2\\sin(\\frac{\\pi}{2}n)$ の符号に注意！</p>
      `,
      solution: `
        <div class="sol-step">
          <strong>① 行列によるIDFT</strong>
          $$\\mathbf{x} = \\frac{1}{4}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{bmatrix}\\begin{bmatrix} 4 \\\\ 4i \\\\ 0 \\\\ -4i \\end{bmatrix} = \\frac{1}{4}\\begin{bmatrix} 4 \\\\ 4-4-4 \\\\ 4 \\\\ 4+4+4 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ -1 \\\\ 1 \\\\ 3 \\end{bmatrix}$$
        </div>
        <div class="sol-step">
          <strong>② 解析的IDFT</strong>
          $$x(n) = \\frac{1}{4}\\left(4 + 4i\\,e^{i\\frac{\\pi}{2}n} - 4i\\,e^{-i\\frac{\\pi}{2}n}\\right) = 1 + i\\left(2i\\sin\\frac{\\pi}{2}n\\right) = 1 - 2\\sin\\left(\\frac{\\pi}{2}n\\right)$$
          <p>検算：$n=0 \\to 1,\\; n=1 \\to -1,\\; n=2 \\to 1,\\; n=3 \\to 3$ で一致！</p>
        </div>
      `
    },
    {
      id: 'pe-2024-3',
      year: '2024',
      badge: '問題3（25点）',
      badgeClass: 'badge-teal',
      title: '幅2の矩形波と対称三角波の畳み込み積分',
      body: `
        <p>次の2つの信号の畳み込み積分 $x(t) = f(t) * g(t)$ を考える。</p>
        $$f(t) = \\begin{cases} 1 & (0 \\le t \\le 2) \\\\ 0 & (\\text{上記以外}) \\end{cases}, \\qquad g(t) = \\begin{cases} t & (0 \\le t \\le 1) \\\\ -t + 2 & (1 \\le t \\le 2) \\\\ 0 & (\\text{上記以外}) \\end{cases}$$
        <p>(1) $g(-\\tau)$ を図示せよ（5点）<br>
        (2) $g(-\\tau - 2)$ を図示せよ（5点）<br>
        (3) $x(t) = f(t) * g(t)$ を重なり方ごとに分類せよ（5点）<br>
        (4) 畳み込み積分の結果を $t$ の範囲ごとに示せ（10点）</p>
      `,
      hint: `
        <p>$g(t-\\tau)$ は頂点が $\\tau = t-1$、底辺が $[t-2, t]$ の二等辺三角形です。$t$ の範囲は $0 \\le t \\le 1$、$1 < t \\le 2$、$2 < t \\le 3$、$3 < t \\le 4$ の4区間に分かれます。</p>
      `,
      solution: `
        <div class="sol-step">
          <strong>(1)・(2) 反転と平行移動</strong>
          <p>$g(-\\tau)$ は $[-2, 0]$ を底辺、$\\tau=-1$ で高さ $1$ の二等辺三角形。$g(-\\tau-2)$ はそれを左に2ずらした $[-4, -2]$（頂点 $\\tau=-3$）の二等辺三角形。</p>
        </div>
        <div class="sol-step">
          <strong>(3)・(4) 範囲ごとの積分結果</strong>
          <p>$g(t-\\tau)$ は $[t-2, t-1]$ で $\\tau - (t-2)$、$[t-1, t]$ で $-\\tau + t$。</p>
          <ul>
            <li>$t < 0,\\; t > 4$：$x(t) = 0$</li>
            <li>$0 \\le t \\le 1$：$\\int_0^t (-\\tau+t)\\,d\\tau = \\dfrac{1}{2}t^2$</li>
            <li>$1 < t \\le 2$：$\\int_0^{t-1} (\\tau - t + 2)\\,d\\tau + \\int_{t-1}^t (-\\tau + t)\\,d\\tau = -\\dfrac{1}{2}t^2 + 2t - 1$</li>
            <li>$2 < t \\le 3$：$\\int_{t-2}^{t-1} (\\tau - t + 2)\\,d\\tau + \\int_{t-1}^2 (-\\tau + t)\\,d\\tau = -\\dfrac{1}{2}t^2 + 2t - 1$</li>
            <li>$3 < t \\le 4$：$\\int_{t-2}^2 (\\tau - t + 2)\\,d\\tau = \\dfrac{1}{2}t^2 - 4t + 8 = \\dfrac{1}{2}(4-t)^2$</li>
          </ul>
        </div>
        <div class="sol-note">対称性チェック：$f, g$ がともに左右対称なので、結果 $x(t)$ も $t=2$（最大値 $1$）を中心に完全な左右対称になります！</div>
      `
    }
  ],

  '2023': [
    {
      id: 'pe-2023-1',
      year: '2023',
      badge: '問題1（25点）',
      badgeClass: 'badge-teal',
      title: '階段信号と三角波（t）の畳み込み積分',
      body: `
        <p>次の2つの信号の畳み込み積分を考える。</p>
        $$f(t) = \\begin{cases} 1 & (0 \\le t < 1) \\\\ 2 & (1 \\le t < 2) \\\\ 0 & (\\text{その他}) \\end{cases}, \\qquad g(t) = \\begin{cases} t & (0 \\le t \\le 1) \\\\ 0 & (\\text{その他}) \\end{cases}$$
        <p>(1) $g(-\\tau)$ を図示せよ（5点）<br>
        (2) $g(-\\tau + 1)$ を図示せよ（5点）<br>
        (3) 重なり方ごとに分類せよ（5点）<br>
        (4) 畳み込み積分の結果を $t$ の範囲ごとに示せ（10点）</p>
      `,
      hint: `
        <p>$g(t-\\tau) = t - \\tau$ は $[t-1, t]$ で定義されます。$0 \\le t < 1$、$1 \\le t < 2$、$2 \\le t < 3$ の3区間で計算しましょう。</p>
      `,
      solution: `
        <div class="sol-step">
          <strong>(1)・(2)</strong>
          <p>$g(-\\tau)$ は $[-1, 0]$ で $-\\tau$（$\\tau=-1$ で $1$、$\\tau=0$ で $0$）。$g(-\\tau+1)$ は右に1ずれて $[0, 1]$ で $1-\\tau$。</p>
        </div>
        <div class="sol-step">
          <strong>(3)・(4) 各区間の積分結果</strong>
          <ul>
            <li>$t < 0,\\; t \\ge 3$：$y(t) = 0$</li>
            <li>$0 \\le t < 1$：$\\int_0^t 1\\cdot(t-\\tau)\\,d\\tau = \\dfrac{1}{2}t^2$</li>
            <li>$1 \\le t < 2$：$\\int_{t-1}^1 1\\cdot(t-\\tau)\\,d\\tau + \\int_1^t 2(t-\\tau)\\,d\\tau = \\dfrac{1}{2}t^2 - t + 1$</li>
            <li>$2 \\le t < 3$：$\\int_{t-1}^2 2(t-\\tau)\\,d\\tau = -t^2 + 4t - 3$</li>
          </ul>
        </div>
        <div class="sol-note">検算：$t=1$ で $\\frac{1}{2}$、$t=2$ で $1$、$t=3$ で $0$ に一致！</div>
      `
    },
    {
      id: 'pe-2023-2',
      year: '2023',
      badge: '問題2（20点）',
      badgeClass: 'badge-blue',
      title: '4点信号 [3, 0, -3, 0] のDFTと数式表現',
      body: `
        <p>① 回転子 $W_N^{nk}$ について $N=4$ の場合を図示せよ（4点）<br>
        ② $N=4$ の回転子行列 $\\mathbf{W}_{44}$ を求めよ（4点）<br>
        ③ 4点信号 $x(n) = [3, 0, -3, 0]$ の離散フーリエ変換行列を求めよ（6点）<br>
        ④ ③の変換結果を $\\sin$ または $\\cos$ を含む数式で表せ（6点）</p>
      `,
      hint: `
        <p>$\\hat{x}(k) = 3 e^0 - 3 e^{-i\\pi k} = 3(1 - \\cos\\pi k)$。さらに半角公式 $1 - \\cos\\theta = 2\\sin^2(\\theta/2)$ も使えます！</p>
      `,
      solution: `
        <div class="sol-step">
          <strong>③ DFT行列計算</strong>
          $$\\hat{\\mathbf{x}} = \\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{bmatrix}\\begin{bmatrix} 3 \\\\ 0 \\\\ -3 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 6 \\\\ 0 \\\\ 6 \\end{bmatrix}$$
        </div>
        <div class="sol-step">
          <strong>④ $\\sin / \\cos$ を含む数式</strong>
          $$\\hat{x}(k) = 3 e^0 - 3 e^{-i\\frac{2\\pi}{4}\\cdot 2k} = 3(1 - e^{-i\\pi k}) = 3(1 - \\cos\\pi k) = 6\\sin^2\\left(\\frac{\\pi}{2}k\\right)$$
        </div>
      `
    },
    {
      id: 'pe-2023-3',
      year: '2023',
      badge: '問題3（5点）',
      badgeClass: 'badge-blue',
      title: '一般の N 点信号のDFT（n=1,N-1 で1、n=2,N-2 で2）',
      body: `
        <p>次の数式を離散フーリエ変換せよ。</p>
        $$x(n) = \\begin{cases} 1 & (n = 1, N-1) \\\\ 2 & (n = 2, N-2) \\\\ 0 & (\\text{上記以外}) \\end{cases}$$
      `,
      hint: `
        <p>第5回課題(1)と同じテクニック！$W_N^{k(N-1)} = W_N^{-k}$、$W_N^{k(N-2)} = W_N^{-2k}$ と直して $\\cos$ にまとめます。</p>
      `,
      solution: `
        <div class="sol-step">
          $$\\hat{x}(k) = W_N^{k} + 2W_N^{2k} + 2W_N^{(N-2)k} + W_N^{(N-1)k} = \\left(W_N^k + W_N^{-k}\\right) + 2\\left(W_N^{2k} + W_N^{-2k}\\right)$$
          $$= 2\\cos\\left(\\frac{2\\pi}{N}k\\right) + 4\\cos\\left(\\frac{4\\pi}{N}k\\right)$$
        </div>
      `
    }
  ],

  '2022': [
    {
      id: 'pe-2022-1',
      year: '2022',
      badge: '問題1（30点）',
      badgeClass: 'badge-teal',
      title: '矩形波とランプ波（傾き1/2）の畳み込み積分',
      body: `
        <p>次の2つの信号の畳み込み積分を考える。</p>
        $$f(t) = \\begin{cases} 1 & (0 \\le t \\le 1) \\\\ 0 & (\\text{その他}) \\end{cases}, \\qquad g(t) = \\begin{cases} \\frac{1}{2}t & (0 \\le t \\le 2) \\\\ 0 & (\\text{その他}) \\end{cases}$$
        <p>(1) $g(-\\tau)$ を図示せよ（5点）<br>
        (2) $g(-\\tau + 1)$ を図示せよ（5点）<br>
        (3) 重なり方ごとに分類せよ（10点）<br>
        (4) 畳み込み積分の結果を $t$ の範囲ごとに示せ（10点）</p>
      `,
      hint: `
        <p>第7回練習問題(2)の $g(t)$ がちょうど $\\frac{1}{2}$ 倍になった問題です！各区間の答えも練習問題(2)の $\\frac{1}{2}$ 倍になります。</p>
      `,
      solution: `
        <div class="sol-step">
          <strong>(1)・(2)</strong>
          <p>$g(-\\tau)$ は $[-2, 0]$ で $-\\frac{1}{2}\\tau$（$\\tau=-2$ で $1$）。$g(-\\tau+1)$ は右に1ずれて $[-1, 1]$。</p>
        </div>
        <div class="sol-step">
          <strong>(3)・(4) 積分結果</strong>
          <p>$g(t-\\tau) = \\frac{1}{2}(t-\\tau)$（$t-2 \\le \\tau \\le t$）より：</p>
          <ul>
            <li>$t < 0,\\; t > 3$：$y(t) = 0$</li>
            <li>$0 \\le t \\le 1$：$\\int_0^t \\frac{1}{2}(t-\\tau)\\,d\\tau = \\dfrac{1}{4}t^2$</li>
            <li>$1 < t \\le 2$：$\\int_0^1 \\frac{1}{2}(t-\\tau)\\,d\\tau = \\dfrac{1}{2}t - \\dfrac{1}{4}$</li>
            <li>$2 < t \\le 3$：$\\int_{t-2}^1 \\frac{1}{2}(t-\\tau)\\,d\\tau = -\\dfrac{1}{4}t^2 + \\dfrac{1}{2}t + \\dfrac{3}{4}$</li>
          </ul>
        </div>
        <div class="sol-note">検算：$t=1$ で $\\frac{1}{4}$、$t=2$ で $\\frac{3}{4}$、$t=3$ で $0$ に一致！</div>
      `
    },
    {
      id: 'pe-2022-2',
      year: '2022',
      badge: '問題2（20点）',
      badgeClass: 'badge-blue',
      title: '4点信号のDFTとIDFT（回転子行列フルセット）',
      body: `
        <p>① 回転子 $W_N^{nk}$ について $N=4$ の場合を図示せよ（2点）<br>
        ② $N=4$ のフーリエ変換行列 $\\mathbf{W}_{44}$ と逆フーリエ変換行列 $\\mathbf{W}^*_{44}$ を求めよ（6点）<br>
        ③ 4点信号 $x(n) = [0, 2, 0, -2]$ の離散フーリエ変換行列を求めよ（4点）<br>
        ④ 4点信号 $\\hat{f}(k) = [0, 5, 0, -5]$ を逆フーリエ変換し信号行列を求めよ（4点）<br>
        ⑤ ④の結果を解析的に $\\sin$ または $\\cos$ を含む数式に直せ（4点）</p>
      `,
      hint: `
        <p>③は $\\mathbf{W}_{44}$、④は $\\frac{1}{4}\\mathbf{W}^*_{44}$ を使います。⑤は IDFT の定義式 $\\frac{1}{4}(5e^{i\\frac{\\pi}{2}n} - 5e^{-i\\frac{\\pi}{2}n})$ からそのまま $\\sin$ に直せます。</p>
      `,
      solution: `
        <div class="sol-step">
          <strong>③ DFT</strong>
          $$\\hat{\\mathbf{x}} = \\mathbf{W}_{44}\\begin{bmatrix} 0 \\\\ 2 \\\\ 0 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ -4i \\\\ 0 \\\\ 4i \\end{bmatrix}$$
        </div>
        <div class="sol-step">
          <strong>④ IDFT</strong>
          $$\\mathbf{f} = \\frac{1}{4}\\mathbf{W}^*_{44}\\begin{bmatrix} 0 \\\\ 5 \\\\ 0 \\\\ -5 \\end{bmatrix} = \\frac{1}{4}\\begin{bmatrix} 0 \\\\ 10i \\\\ 0 \\\\ -10i \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ \\frac{5}{2}i \\\\ 0 \\\\ -\\frac{5}{2}i \\end{bmatrix}$$
        </div>
        <div class="sol-step">
          <strong>⑤ 解析式</strong>
          $$f(n) = \\frac{1}{4}\\left(5 e^{i\\frac{\\pi}{2}n} - 5 e^{-i\\frac{\\pi}{2}n}\\right) = \\frac{5}{4}\\left(2i\\sin\\frac{\\pi}{2}n\\right) = \\frac{5}{2}i\\sin\\left(\\frac{\\pi}{2}n\\right)$$
          <p>検算：$n=0 \\to 0,\\; n=1 \\to \\frac{5}{2}i,\\; n=2 \\to 0,\\; n=3 \\to -\\frac{5}{2}i$ で④と完全一致！</p>
        </div>
      `
    }
  ],

  'midterm-ref': [
    {
      id: 'pe-ref-step',
      year: 'midterm-ref',
      badge: '参考：過去中間 大問1（毎年必出）',
      badgeClass: 'badge-amber',
      title: '2023〜2025年度 中間試験 大問1：単位ステップ信号の図示・式（実問まとめ）',
      body: `
        <p>第1回「基本的な連続時間信号」がテストに出る場合、過去3年の中間試験で毎年大問1（14〜20点）に出た以下の形式が最有力です：</p>
        <ul>
          <li><strong>2023年度（R5）</strong>：(1) $u(t-3)$、$-\\frac{1}{2}t\\,u(3t)$ を図示せよ</li>
          <li><strong>2024年度（R6）</strong>：(1) $3u(t-2)$、$2t\\,u(t)$ を図示せよ　(2) $-1$ と $1$ を交互にとる矩形パルス列を $u$ の和で表せ</li>
          <li><strong>2025年度（R7）</strong>：(1) $\\mathrm{rect}(t)$ を $u$ を用いて表せ　(2) 波形を見て $u(t\\pm 2)$、$\\pm u(t-3)$、$2u(t)$ と $t\\,u(2t)$ のどちらの式か選べ</li>
        </ul>
      `,
      hint: `
        <p>$u(3t) = u(2t) = u(t)$（正の定数倍してもステップ位置は変わらない！）がひっかけの定番です。</p>
      `,
      solution: `
        <div class="sol-step">
          <ul>
            <li>$u(t-3)$：$t \\ge 3$ で $1$（右に3シフト）</li>
            <li>$-\\frac{1}{2}t\\,u(3t) = -\\frac{1}{2}t\\,u(t)$：$t < 0$ で $0$、$t \\ge 0$ で傾き $-\\frac{1}{2}$ の右下がり直線（$t=2$ で $-1$）</li>
            <li>$3u(t-2)$：$t \\ge 2$ で高さ $3$</li>
            <li>$2t\\,u(t)$：$t \\ge 0$ で傾き $2$ の直線</li>
            <li>$t\\,u(2t) = t\\,u(t)$：$t \\ge 0$ で傾き $1$ の直線（$2t$ に惑わされないこと！）</li>
            <li>$\\mathrm{rect}(t) = u(t + 0.5) - u(t - 0.5)$</li>
          </ul>
        </div>
      `
    },
    {
      id: 'pe-ref-1',
      year: 'midterm-ref',
      badge: '参考：過去の中間試験',
      badgeClass: 'badge-amber',
      title: '2022〜2024年度 中間試験の傾向と今回の範囲とのつながり',
      body: `
        <p>昨年度までの中間試験（90分・100点・公式集配布）では、シラバス順の違いにより「単位ステップ信号」「周期 $2\\pi$ のフーリエ級数」「連続時間フーリエ変換」が出題されていました。</p>
        <p>今年度（2026年度）は<strong>第5回（DFT）・第7回（畳み込み積分）</strong>が中間試験の主範囲ですが、過去の解答・採点基準から以下の共通ポイントが非常に役立ちます：</p>
      `,
      hint: `
        <p>途中式の書き方・検算のコツはどの年度でも共通しています！</p>
      `,
      solution: `
        <div class="sol-step">
          <ul>
            <li><strong>途中式が採点対象</strong>：答えだけでなく、回転子の変換（$W_4^6 = W_4^2 = -1$ など）や、畳み込みの重なり図・積分区間を明記することで部分点が確実に入ります。</li>
            <li><strong>単位ステップ信号 $u(t)$ の扱い</strong>：第7回の畳み込み積分でも $u(t)$ が登場します。$u(t-a)$ は「$t \\ge a$ で $1$（右に $a$ シフト）」、$u(t-\\tau)$ は「$\\tau \\le t$ で $1$」と即座に書けるようにしておきましょう。</li>
            <li><strong>$\\cos n\\pi = (-1)^n,\\; \\sin n\\pi = 0$ の処理</strong>：複素フーリエ展開（6問題.pdf 問題1など）で必須。答えに $\\cos n\\pi$ を残さず $(-1)^n$ に直すのが減点されないコツです。</li>
            <li><strong>公式集は配布される前提</strong>：三角関数の積和・半角や部分積分の丸暗記より、<strong>計算をミスなく最後までやり切る練習</strong>（特に符号と $\\frac{1}{N}$ の付け忘れ防止）が最優先です。</li>
          </ul>
        </div>
      `
    }
  ]
};
