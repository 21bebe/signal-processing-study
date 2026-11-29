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
        <p>$e^{-2\\pi i f t} = \\cos(2\\pi f t) - i\\sin(2\\pi f t)$ と展開します。$\\cos t \\sin(2\\pi f t)$ は奇関数なので対称区間 $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ で積分すると $0$ になります。</p>
      `,
      solution: `
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>フーリエ変換：$\\hat{x}(f) = \\int_{-\\infty}^{\\infty} x(t)e^{-2\\pi i ft}\\,dt$</li>
            <li>オイラーの公式：$e^{-i\\theta} = \\cos\\theta - i\\sin\\theta$</li>
            <li>対称区間の偶奇性：$\\int_{-a}^{a}(\\text{偶})\\,dt = 2\\int_0^a(\\text{偶})\\,dt$、$\\int_{-a}^{a}(\\text{奇})\\,dt = 0$</li>
            <li>積和の公式（公式集あり）：$\\cos\\alpha\\cos\\beta = \\frac{1}{2}\\{\\cos(\\alpha+\\beta)+\\cos(\\alpha-\\beta)\\}$</li>
            <li>位相ずらし（加法定理）：$\\sin(\\theta+\\frac{\\pi}{2})=\\cos\\theta$、$\\sin(\\theta-\\frac{\\pi}{2})=-\\cos\\theta$</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>手順1：積分区間を $0$ でない範囲に絞る</strong>
          $$\\hat{x}(f) = \\int_{-\\pi/2}^{\\pi/2} \\cos t \\, e^{-2\\pi i f t}\\,dt$$
        </div>
        <div class="sol-step">
          <strong>手順2：オイラーの公式で展開し、偶関数・奇関数を使う</strong>
          <p>※ $e^{-2\\pi i ft}$ のまま $2$ 倍にしてはいけない（虚部が奇関数のため）。先に展開する：</p>
          $$\\hat{x}(f) = \\int_{-\\pi/2}^{\\pi/2} \\cos t \\left\\{\\cos(2\\pi ft) - i\\sin(2\\pi ft)\\right\\} dt$$
          <ul>
            <li>$\\cos t \\cdot \\cos(2\\pi ft)$：偶 × 偶 ＝ <strong>偶関数</strong> → $0 \\sim \\frac{\\pi}{2}$ の $2$ 倍になる</li>
            <li>$\\cos t \\cdot \\sin(2\\pi ft)$：偶 × 奇 ＝ <strong>奇関数</strong> → $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ で積分すると $0$</li>
          </ul>
          $$\\hat{x}(f) = 2\\int_0^{\\pi/2} \\cos t \\cos(2\\pi ft)\\,dt$$
        </div>
        <div class="sol-step">
          <strong>手順3：積和の公式で和に直し、積分して整理</strong>
          <p>$\\alpha = 2\\pi ft,\\; \\beta = t$ として積和の公式を適用（前の $2$ と $\\frac{1}{2}$ が約分）：</p>
          $$\\hat{x}(f) = 2\\int_0^{\\pi/2} \\frac{1}{2}\\left\\{\\cos(2\\pi f + 1)t + \\cos(2\\pi f - 1)t\\right\\} dt$$
          $$= \\left[\\frac{\\sin(2\\pi f + 1)t}{2\\pi f + 1} + \\frac{\\sin(2\\pi f - 1)t}{2\\pi f - 1}\\right]_0^{\\pi/2}$$
          <p>上端 $t=\\frac{\\pi}{2}$ を代入し、下端 $t=0$（$\\sin 0 = 0$）を引く：</p>
          $$= \\frac{\\sin\\left(\\pi^2 f + \\frac{\\pi}{2}\\right)}{2\\pi f + 1} + \\frac{\\sin\\left(\\pi^2 f - \\frac{\\pi}{2}\\right)}{2\\pi f - 1}$$
          <p>$\\sin(\\theta + \\frac{\\pi}{2}) = \\cos\\theta$、$\\sin(\\theta - \\frac{\\pi}{2}) = -\\cos\\theta$ を代入して通分：</p>
          $$= \\frac{\\cos(\\pi^2 f)}{2\\pi f + 1} - \\frac{\\cos(\\pi^2 f)}{2\\pi f - 1} = \\cos(\\pi^2 f) \\cdot \\frac{(2\\pi f - 1) - (2\\pi f + 1)}{(2\\pi f)^2 - 1} = \\mathbf{\\frac{2\\cos(\\pi^2 f)}{1 - (2\\pi f)^2}}$$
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
        <p>$g(\\square) = 1 - \\square \\; (0 \\le \\square \\le 1)$ の $\\square$ に $-\\tau-2$ や $t-\\tau$ をそのまま代入し、不等式を $\\tau$ について解きます。積分のときは $t$ は定数扱い！</p>
      `,
      solution: `
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>畳み込み積分：$x(t) = \\int_{-\\infty}^{\\infty} f(\\tau)\\,g(t-\\tau)\\,d\\tau$</li>
            <li>関数の代入：$g(\\square) = 1 - \\square \\; (0 \\le \\square \\le 1)$ に $\\square = -\\tau-2$ や $\\square = t-\\tau$ を入れる</li>
            <li>$\\tau$ についての積分（$t$ は定数扱い）：$\\int \\tau\\,d\\tau = \\frac{1}{2}\\tau^2$、$\\int c\\,d\\tau = c\\tau$</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>(1) $g(-\\tau - 2)$ の式・範囲と図示</strong>
          <p>$0 \\le -\\tau - 2 \\le 1$ に $+2$ を足すと $2 \\le -\\tau \\le 3$、$-1$ を掛けて $\\mathbf{-3 \\le \\tau \\le -2}$。</p>
          <p>式は $g(-\\tau - 2) = 1 - (-\\tau - 2) = \\tau + 3$。端点は $\\tau=-3$ で $0$、$\\tau=-2$ で $1$。</p>
          <div class="svg-figure">
            ${SVG.plot({
              width: 230, height: 120, xMin: -4, xMax: 1, yMin: -0.2, yMax: 1.4,
              title: '(1) g(-τ - 2) の答え', xLabel: 'τ',
              ticksX: [-3, -2, 0], ticksY: [1],
              curves: [{ pts: [[-3, 0], [-2, 1], [-2, 0]], stroke: '#0f766e', fill: '#ccfbf1' }]
            })}
          </div>
        </div>
        <div class="sol-step">
          <strong>(2) $g(t-\\tau)$ の式と重なり方の5分類（図解）</strong>
          <p>$0 \\le t - \\tau \\le 1 \\iff \\mathbf{t - 1 \\le \\tau \\le t}$ で、式は $g(t-\\tau) = 1 - (t - \\tau) = \\mathbf{\\tau + (1 - t)}$。</p>
          <div class="svg-figure">
            ${SVG.plot({
              width: 205, height: 125, xMin: -1, xMax: 3, yMin: -0.2, yMax: 2.5,
              title: '② 0 ≤ t < 1（[0, t]）', xLabel: 'τ',
              ticksX: [0, { v: 0.65, l: 't', color: '#0f766e' }, 1, 2], ticksY: [1, 2],
              curves: [
                { pts: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[-0.35, 0], [0.65, 1], [0.65, 0]], stroke: '#0f766e' }
              ],
              overlap: [[0, 0], [0, 0.35], [0.65, 1], [0.65, 0]]
            })}
            ${SVG.plot({
              width: 205, height: 125, xMin: -0.5, xMax: 3, yMin: -0.2, yMax: 2.5,
              title: '③ 1 ≤ t < 2（[t-1,1]と[1,t]）', xLabel: 'τ',
              ticksX: [0, { v: 0.5, l: 't-1', color: '#0f766e' }, 1, { v: 1.5, l: 't', color: '#0f766e' }, 2], ticksY: [1, 2],
              curves: [
                { pts: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[0.5, 0], [1.5, 1], [1.5, 0]], stroke: '#0f766e' }
              ],
              overlap: [[0.5, 0], [1.5, 1], [1.5, 0]]
            })}
            ${SVG.plot({
              width: 205, height: 125, xMin: -0.5, xMax: 3.2, yMin: -0.2, yMax: 2.5,
              title: '④ 2 ≤ t ≤ 3（[t-1, 2]）', xLabel: 'τ',
              ticksX: [0, 1, { v: 1.5, l: 't-1', color: '#0f766e' }, 2, { v: 2.5, l: 't', color: '#0f766e' }], ticksY: [1, 2],
              curves: [
                { pts: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[1.5, 0], [2.5, 1], [2.5, 0]], stroke: '#0f766e' }
              ],
              overlap: [[1.5, 0], [2, 0.5], [2, 0]]
            })}
          </div>
          <ul>
            <li>① $t < 0$：重なりなし</li>
            <li>② $0 \\le t < 1$：$[0, t]$ で $f=1$ と重なる</li>
            <li>③ $1 \\le t < 2$：$[t-1, 1]$ で $f=1$、$[1, t]$ で $f=2$ と重なる</li>
            <li>④ $2 \\le t \\le 3$：$[t-1, 2]$ で $f=2$ と重なる</li>
            <li>⑤ $t > 3$：重なりなし</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>(3) 各区間の積分（途中式フル展開）</strong>
          <p>※下端 $\\tau = t-1$ の代入では $(1-t) = -(t-1)$ を使うと計算が速くミスも防げる！</p>
          <p><strong>① $t < 0$：</strong>$x(t) = \\mathbf{0}$</p>
          <p><strong>② $0 \\le t < 1$：</strong></p>
          $$x(t) = \\int_0^t 1\\cdot\\{\\tau + (1-t)\\}\\,d\\tau = \\left[\\frac{1}{2}\\tau^2 + (1-t)\\tau\\right]_0^t = \\left(\\frac{1}{2}t^2 + t - t^2\\right) - 0 = \\mathbf{-\\frac{1}{2}t^2 + t}$$
          <p><strong>③ $1 \\le t < 2$：</strong></p>
          $$x(t) = \\int_{t-1}^{1} \\{\\tau+(1-t)\\}\\,d\\tau + \\int_{1}^{t} 2\\{\\tau+(1-t)\\}\\,d\\tau = \\left[\\frac{1}{2}\\tau^2 + (1-t)\\tau\\right]_{t-1}^{1} + \\left[\\tau^2 + 2(1-t)\\tau\\right]_{1}^{t}$$
          <ul>
            <li>前半上端($\\tau=1$)：$\\frac{1}{2} + 1 - t = \\frac{3}{2} - t$、前半下端($\\tau=t-1$)：$\\frac{1}{2}(t-1)^2 - (t-1)^2 = -\\frac{1}{2}(t-1)^2 = -\\frac{1}{2}t^2 + t - \\frac{1}{2}$<br>→ 前半 $= (\\frac{3}{2}-t) - (-\\frac{1}{2}t^2+t-\\frac{1}{2}) = \\frac{1}{2}t^2 - 2t + 2$</li>
            <li>後半上端($\\tau=t$)：$t^2 + 2t - 2t^2 = -t^2 + 2t$、後半下端($\\tau=1$)：$1 + 2 - 2t = 3 - 2t$<br>→ 後半 $= (-t^2+2t) - (3-2t) = -t^2 + 4t - 3$</li>
          </ul>
          $$x(t) = \\left(\\frac{1}{2}t^2 - 2t + 2\\right) + \\left(-t^2 + 4t - 3\\right) = \\mathbf{-\\frac{1}{2}t^2 + 2t - 1}$$
          <p><strong>④ $2 \\le t \\le 3$：</strong></p>
          $$x(t) = \\int_{t-1}^{2} 2\\{\\tau+(1-t)\\}\\,d\\tau = \\left[\\tau^2 + 2(1-t)\\tau\\right]_{t-1}^{2}$$
          <ul>
            <li>上端($\\tau=2$)：$4 + 4(1-t) = 8 - 4t$</li>
            <li>下端($\\tau=t-1$)：$(t-1)^2 - 2(t-1)^2 = -(t-1)^2 = -t^2 + 2t - 1$</li>
          </ul>
          $$x(t) = (8 - 4t) - (-t^2 + 2t - 1) = \\mathbf{t^2 - 6t + 9}$$
          <p><strong>⑤ $t > 3$：</strong>$x(t) = \\mathbf{0}$</p>
        </div>
        <div class="sol-note">検算（連続性チェック）：$t=1$ で ②・③とも $\\frac{1}{2}$、$t=2$ で ③・④とも $1$、$t=3$ で ④・⑤とも $0$。すべて一致！</div>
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
        <p>③は $x(7)=-x(1),\\; x(6)=-x(2),\\; x(5)=-x(3)$ の奇対称に気づくと、$x(n)W_8^{kn} + x(8-n)W_8^{k(8-n)} = -2i\\,x(n)\\sin(\\frac{\\pi}{4}kn)$ となり3項足すだけで一瞬で終わります！</p>
      `,
      solution: `
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>DFT：$\\hat{x}(k) = \\sum_{n=0}^{N-1} x(n)W_N^{kn}$、IDFT：$x(n) = \\frac{1}{N}\\sum_{k=0}^{N-1} \\hat{x}(k)W_N^{-nk}$</li>
            <li>回転子：$W_N^{nk} = e^{-i\\frac{2\\pi}{N}nk}$、巡回性：$W_N^{m+N} = W_N^m,\\; W_N^{N-m} = W_N^{-m}$</li>
            <li>オイラー変換：$e^{\\pm i\\theta} = \\cos\\theta \\pm i\\sin\\theta$、$e^{i\\theta} - e^{-i\\theta} = 2i\\sin\\theta$</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>①・② $N=8$ の回転子図示と要素</strong>
          <p>$W_8^m = e^{-i\\frac{2\\pi}{8}m} = e^{-i\\frac{\\pi}{4}m}$。単位円上で $W_8^0=1$ から<strong>時計回りに $45^\\circ$ ずつ</strong>配置する。</p>
          <div class="svg-figure">${SVG.unitCircle(8)}</div>
          <ul>
            <li>$W_8^1 = e^{-i\\frac{\\pi}{4}} = \\cos\\frac{\\pi}{4} - i\\sin\\frac{\\pi}{4} = \\mathbf{\\dfrac{\\sqrt{2} - i\\sqrt{2}}{2}}$</li>
            <li>$W_8^2 = e^{-i\\frac{\\pi}{2}} = \\mathbf{-i}$</li>
            <li>$W_8^{2\\cdot 4} = W_8^8 = W_8^0 = \\mathbf{1}$ （$8 = 8\\times 1 + 0$）</li>
            <li>$W_8^{6\\cdot 6} = W_8^{36} = W_8^{8\\times 4 + 4} = W_8^4 = e^{-i\\pi} = \\mathbf{-1}$</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>③ $\\hat{x}(1),\\; \\hat{x}(2),\\; \\hat{x}(3)$ の途中式</strong>
          <p>データを見ると $x(0)=x(4)=0$、かつ $x(7)=-x(1),\\; x(6)=-x(2),\\; x(5)=-x(3)$（奇対称）になっている！</p>
          <p>そこで $n$ と $8-n$ をペアにすると（$W_8^{k(8-n)} = W_8^{-kn}$ より）：</p>
          $$x(n)W_8^{kn} + x(8-n)W_8^{k(8-n)} = x(n)\\left(e^{-i\\frac{\\pi}{4}kn} - e^{i\\frac{\\pi}{4}kn}\\right) = -2i\\,x(n)\\sin\\left(\\frac{\\pi}{4}kn\\right)$$
          <p>よって $\\hat{x}(k) = -2i\\sum_{n=1}^{3} x(n)\\sin\\left(\\frac{\\pi}{4}kn\\right)$。$x(1)=1+\\frac{3\\sqrt{2}}{2},\\; x(2)=3,\\; x(3)=-1+\\frac{3\\sqrt{2}}{2}$ を代入：</p>
          <ul>
            <li><strong>$k=1$</strong>（$\\sin\\frac{\\pi}{4}=\\frac{\\sqrt{2}}{2},\\; \\sin\\frac{\\pi}{2}=1,\\; \\sin\\frac{3\\pi}{4}=\\frac{\\sqrt{2}}{2}$）：
              $$\\hat{x}(1) = -2i\\left\\{\\left(1+\\frac{3\\sqrt{2}}{2}\\right)\\frac{\\sqrt{2}}{2} + 3\\cdot 1 + \\left(-1+\\frac{3\\sqrt{2}}{2}\\right)\\frac{\\sqrt{2}}{2}\\right\\} = -2i\\left(\\frac{\\sqrt{2}+3}{2} + 3 + \\frac{-\\sqrt{2}+3}{2}\\right) = -2i(6) = \\mathbf{-12i}$$
            </li>
            <li><strong>$k=2$</strong>（$\\sin\\frac{\\pi}{2}=1,\\; \\sin\\pi=0,\\; \\sin\\frac{3\\pi}{2}=-1$）：
              $$\\hat{x}(2) = -2i\\left\\{\\left(1+\\frac{3\\sqrt{2}}{2}\\right)\\cdot 1 + 3\\cdot 0 + \\left(-1+\\frac{3\\sqrt{2}}{2}\\right)(-1)\\right\\} = -2i\\left(1+\\frac{3\\sqrt{2}}{2} + 1 - \\frac{3\\sqrt{2}}{2}\\right) = -2i(2) = \\mathbf{-4i}$$
            </li>
            <li><strong>$k=3$</strong>（$\\sin\\frac{3\\pi}{4}=\\frac{\\sqrt{2}}{2},\\; \\sin\\frac{6\\pi}{4}=-1,\\; \\sin\\frac{9\\pi}{4}=\\frac{\\sqrt{2}}{2}$）：
              $$\\hat{x}(3) = -2i\\left\\{\\left(1+\\frac{3\\sqrt{2}}{2}\\right)\\frac{\\sqrt{2}}{2} + 3(-1) + \\left(-1+\\frac{3\\sqrt{2}}{2}\\right)\\frac{\\sqrt{2}}{2}\\right\\} = -2i(3 - 3) = \\mathbf{0}$$
            </li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>④ 解析的IDFT</strong>
          <p>ヒントの共役対称性より $\\hat{x}(k) = [0,\\; -12i,\\; -4i,\\; 0,\\; 0,\\; 0,\\; 4i,\\; 12i]$。IDFTの式（先頭に $\\frac{1}{8}$！）に代入：</p>
          $$x(n) = \\frac{1}{8}\\left(-12i\\,W_8^{-n} - 4i\\,W_8^{-2n} + 4i\\,W_8^{-6n} + 12i\\,W_8^{-7n}\\right)$$
          <p>巡回性 $W_8^{-7n} = W_8^{n} = e^{-i\\frac{\\pi}{4}n}$、$W_8^{-6n} = W_8^{2n} = e^{-i\\frac{\\pi}{2}n}$ を使ってペアでくくる：</p>
          $$= \\frac{1}{8}\\left\\{-12i\\left(e^{i\\frac{\\pi}{4}n} - e^{-i\\frac{\\pi}{4}n}\\right) - 4i\\left(e^{i\\frac{\\pi}{2}n} - e^{-i\\frac{\\pi}{2}n}\\right)\\right\\}$$
          <p>$e^{i\\theta} - e^{-i\\theta} = 2i\\sin\\theta$ と $-i \\cdot i = +1$ を適用：</p>
          $$= \\frac{1}{8}\\left\\{-12i\\left(2i\\sin\\frac{\\pi}{4}n\\right) - 4i\\left(2i\\sin\\frac{\\pi}{2}n\\right)\\right\\} = \\frac{1}{8}\\left(24\\sin\\frac{\\pi}{4}n + 8\\sin\\frac{\\pi}{2}n\\right) = \\mathbf{3\\sin\\left(\\frac{\\pi}{4}n\\right) + \\sin\\left(\\frac{\\pi}{2}n\\right)}$$
        </div>
        <div class="sol-note">検算：$n=1$ を代入すると $3\\cdot\\frac{\\sqrt{2}}{2} + 1 = \\frac{2+3\\sqrt{2}}{2} = x(1)$、$n=2$ で $3\\cdot 1 + 0 = 3 = x(2)$。完全一致！</div>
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
        <p>$W_4^m = e^{-i\\frac{\\pi}{2}m}$ は $90^\\circ$ ずつ時計回り（$1, -i, -1, i$）。行列積 $\\hat{\\mathbf{x}} = \\mathbf{W}_{44}\\mathbf{x}$ で1行ずつ掛け算します。</p>
      `,
      solution: `
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>回転子：$W_4^m = e^{-i\\frac{2\\pi}{4}m} = e^{-i\\frac{\\pi}{2}m}$、巡回性：$W_4^{m+4} = W_4^m$</li>
            <li>行列形式のDFT：$\\hat{\\mathbf{x}} = \\mathbf{W}_{44}\\mathbf{x}$</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>① 回転子 $N=4$ の値と図示</strong>
          <div class="svg-figure">${SVG.unitCircle(4)}</div>
          <ul>
            <li>$W_4^0 = e^0 = 1$（右端）、$W_4^1 = e^{-i\\frac{\\pi}{2}} = -i$（真下）</li>
            <li>$W_4^2 = e^{-i\\pi} = -1$（左端）、$W_4^3 = e^{-i\\frac{3\\pi}{2}} = i$（真上）</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>② 回転子行列 $\\mathbf{W}_{44}$</strong>
          <p>$(k, n)$ 成分に $W_4^{kn}$ を入れ、巡回性（$W_4^4=1,\\; W_4^6=W_4^2=-1,\\; W_4^9=W_4^1=-i$）で簡約：</p>
          $$\\mathbf{W}_{44} = \\begin{bmatrix} W_4^0 & W_4^0 & W_4^0 & W_4^0 \\\\ W_4^0 & W_4^1 & W_4^2 & W_4^3 \\\\ W_4^0 & W_4^2 & W_4^4 & W_4^6 \\\\ W_4^0 & W_4^3 & W_4^6 & W_4^9 \\end{bmatrix} = \\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{bmatrix}$$
        </div>
        <div class="sol-step">
          <strong>③ 4点信号のDFT（各行の途中式）</strong>
          $$\\hat{\\mathbf{x}} = \\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{bmatrix}\\begin{bmatrix} 5 \\\\ 2 \\\\ -5 \\\\ 2 \\end{bmatrix} = \\begin{bmatrix} 1\\cdot 5 + 1\\cdot 2 + 1\\cdot(-5) + 1\\cdot 2 \\\\ 1\\cdot 5 + (-i)\\cdot 2 + (-1)(-5) + i\\cdot 2 \\\\ 1\\cdot 5 + (-1)\\cdot 2 + 1\\cdot(-5) + (-1)\\cdot 2 \\\\ 1\\cdot 5 + i\\cdot 2 + (-1)(-5) + (-i)\\cdot 2 \\end{bmatrix} = \\begin{bmatrix} \\mathbf{4} \\\\ \\mathbf{10} \\\\ \\mathbf{-4} \\\\ \\mathbf{10} \\end{bmatrix}$$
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
        <p>IDFTでは $\\frac{1}{4}$ と共役行列 $\\mathbf{W}^*_{44}$（$\\mathbf{W}_{44}$ の $i$ の符号を反転）を使います。$i^2 = -1$ の符号に注意！</p>
      `,
      solution: `
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>IDFT：$x(n) = \\frac{1}{N}\\sum_{k=0}^{N-1} \\hat{x}(k)W_N^{-nk} = \\frac{1}{N}\\mathbf{W}^*_{NN}\\hat{\\mathbf{x}}$</li>
            <li>指数→三角関数：$e^{i\\theta} - e^{-i\\theta} = 2i\\sin\\theta$</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>① 行列によるIDFT（各行の途中式）</strong>
          $$\\mathbf{x} = \\frac{1}{4}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{bmatrix}\\begin{bmatrix} 4 \\\\ 4i \\\\ 0 \\\\ -4i \\end{bmatrix}$$
          <ul>
            <li>$n=0$：$\\frac{1}{4}(4 + 4i + 0 - 4i) = \\frac{4}{4} = \\mathbf{1}$</li>
            <li>$n=1$：$\\frac{1}{4}(4 + 4i^2 + 0 + 4i^2) = \\frac{1}{4}(4 - 4 - 4) = \\frac{-4}{4} = \\mathbf{-1}$</li>
            <li>$n=2$：$\\frac{1}{4}(4 - 4i + 0 + 4i) = \\frac{4}{4} = \\mathbf{1}$</li>
            <li>$n=3$：$\\frac{1}{4}(4 - 4i^2 + 0 - 4i^2) = \\frac{1}{4}(4 + 4 + 4) = \\frac{12}{4} = \\mathbf{3}$</li>
          </ul>
          <p><strong>答え：</strong>$x(n) = [1, -1, 1, 3]$</p>
        </div>
        <div class="sol-step">
          <strong>② 解析的IDFT</strong>
          $$x(n) = \\frac{1}{4}\\left(4e^0 + 4i\\,e^{i\\frac{\\pi}{2}n} + 0 - 4i\\,e^{i\\frac{3\\pi}{2}n}\\right)$$
          <p>$e^{i\\frac{3\\pi}{2}n} = e^{i(2\\pi - \\frac{\\pi}{2})n} = e^{-i\\frac{\\pi}{2}n}$ を用いて整理：</p>
          $$= 1 + i\\left(e^{i\\frac{\\pi}{2}n} - e^{-i\\frac{\\pi}{2}n}\\right) = 1 + i\\left(2i\\sin\\frac{\\pi}{2}n\\right) = \\mathbf{1 - 2\\sin\\left(\\frac{\\pi}{2}n\\right)}$$
        </div>
        <div class="sol-note">検算：$n=0\\to 1,\\; n=1\\to -1,\\; n=2\\to 1,\\; n=3\\to 3$ で①と一致！</div>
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
        <p>$g(t-\\tau)$ は $[t-2, t-1]$ で $\\tau-t+2$、$[t-1, t]$ で $t-\\tau$ の二等辺三角形。$t=0, 1, 2, 3, 4$ の4区間に分かれます。</p>
      `,
      solution: `
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>畳み込み積分：$x(t) = \\int_{-\\infty}^{\\infty} f(\\tau)\\,g(t-\\tau)\\,d\\tau$</li>
            <li>$g(\\square)$ の代入：$0 \\le \\square \\le 1$ で $\\square$、$1 \\le \\square \\le 2$ で $-\\square + 2$</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>(1)・(2) $g(-\\tau)$ と $g(-\\tau - 2)$ の答え図</strong>
          <div class="svg-figure">
            ${SVG.plot({
              width: 215, height: 120, xMin: -3, xMax: 1, yMin: -0.2, yMax: 1.4,
              title: '(1) g(-τ)', xLabel: 'τ',
              ticksX: [-2, -1, 0], ticksY: [1],
              curves: [{ pts: [[-2, 0], [-1, 1], [0, 0]], stroke: '#0f766e', fill: '#ccfbf1' }]
            })}
            ${SVG.plot({
              width: 215, height: 120, xMin: -5, xMax: 1, yMin: -0.2, yMax: 1.4,
              title: '(2) g(-τ - 2)', xLabel: 'τ',
              ticksX: [-4, -3, -2, 0], ticksY: [1],
              curves: [{ pts: [[-4, 0], [-3, 1], [-2, 0]], stroke: '#0f766e', fill: '#ccfbf1' }]
            })}
          </div>
          <ul>
            <li>$g(-\\tau)$：$[-1, 0]$ で $-\\tau$、$[-2, -1]$ で $\\tau+2$ → <strong>底辺 $[-2, 0]$、頂点 $(-1, 1)$ の二等辺三角形</strong></li>
            <li>$g(-\\tau - 2)$：左に $2$ ずらす → <strong>底辺 $[-4, -2]$、頂点 $(-3, 1)$ の二等辺三角形</strong></li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>(3)・(4) 重なり方の図解と範囲ごとの積分（途中式フル展開）</strong>
          <div class="svg-figure">
            ${SVG.plot({
              width: 195, height: 118, xMin: -1.6, xMax: 2.6, yMin: -0.2, yMax: 1.45,
              title: '② 0 ≤ t ≤ 1（[0, t]）', xLabel: 'τ',
              ticksX: [0, { v: 0.6, l: 't', color: '#0f766e' }, 2], ticksY: [1],
              curves: [
                { pts: [[0, 0], [0, 1], [2, 1], [2, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[-1.4, 0], [-0.4, 1], [0.6, 0]], stroke: '#0f766e' }
              ],
              overlap: [[0, 0], [0, 0.6], [0.6, 0]]
            })}
            ${SVG.plot({
              width: 195, height: 118, xMin: -1, xMax: 2.6, yMin: -0.2, yMax: 1.45,
              title: '③ 1 < t ≤ 2（[0, t]）', xLabel: 'τ',
              ticksX: [0, { v: 0.5, l: 't-1', color: '#0f766e' }, { v: 1.5, l: 't', color: '#0f766e' }, 2], ticksY: [1],
              curves: [
                { pts: [[0, 0], [0, 1], [2, 1], [2, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[-0.5, 0], [0.5, 1], [1.5, 0]], stroke: '#0f766e' }
              ],
              overlap: [[0, 0], [0, 0.5], [0.5, 1], [1.5, 0]]
            })}
            ${SVG.plot({
              width: 195, height: 118, xMin: -0.5, xMax: 3.1, yMin: -0.2, yMax: 1.45,
              title: '④ 2 < t ≤ 3（[t-2, 2]）', xLabel: 'τ',
              ticksX: [0, { v: 0.5, l: 't-2', color: '#0f766e' }, { v: 1.5, l: 't-1', color: '#0f766e' }, 2], ticksY: [1],
              curves: [
                { pts: [[0, 0], [0, 1], [2, 1], [2, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[0.5, 0], [1.5, 1], [2.5, 0]], stroke: '#0f766e' }
              ],
              overlap: [[0.5, 0], [1.5, 1], [2, 0.5], [2, 0]]
            })}
            ${SVG.plot({
              width: 195, height: 118, xMin: -0.5, xMax: 4.0, yMin: -0.2, yMax: 1.45,
              title: '⑤ 3 < t ≤ 4（[t-2, 2]）', xLabel: 'τ',
              ticksX: [0, { v: 1.4, l: 't-2', color: '#0f766e' }, 2, { v: 3.4, l: 't', color: '#0f766e' }], ticksY: [1],
              curves: [
                { pts: [[0, 0], [0, 1], [2, 1], [2, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[1.4, 0], [2.4, 1], [3.4, 0]], stroke: '#0f766e' }
              ],
              overlap: [[1.4, 0], [2, 0.6], [2, 0]]
            })}
          </div>
          <p>$g(t-\\tau)$ は、右半分 $t-1 \\le \\tau \\le t$ で $t-\\tau$、左半分 $t-2 \\le \\tau \\le t-1$ で $\\tau - t + 2$。</p>
          <p><strong>① $t < 0,\\; t > 4$：</strong>重なりなし $\\implies x(t) = \\mathbf{0}$</p>
          <p><strong>② $0 \\le t \\le 1$</strong>（右半分 $[0, t]$ のみ重なる）：</p>
          $$x(t) = \\int_0^t (t - \\tau)\\,d\\tau = \\left[t\\tau - \\frac{1}{2}\\tau^2\\right]_0^t = t^2 - \\frac{1}{2}t^2 = \\mathbf{\\frac{1}{2}t^2}$$
          <p><strong>③ $1 < t \\le 2$</strong>（左半分 $[0, t-1]$ ＋ 右半分 $[t-1, t]$）：</p>
          $$x(t) = \\int_0^{t-1}(\\tau - t + 2)\\,d\\tau + \\int_{t-1}^{t}(t - \\tau)\\,d\\tau = \\left[\\frac{1}{2}\\tau^2 + (2-t)\\tau\\right]_0^{t-1} + \\left[-\\frac{1}{2}(t-\\tau)^2\\right]_{t-1}^{t}$$
          $$= \\left\\{\\frac{1}{2}(t-1)^2 + (2-t)(t-1)\\right\\} + \\left(0 + \\frac{1}{2}\\right) = \\left(\\frac{1}{2}t^2 - t + \\frac{1}{2} - t^2 + 3t - 2\\right) + \\frac{1}{2} = \\mathbf{-\\frac{1}{2}t^2 + 2t - 1}$$
          <p><strong>④ $2 < t \\le 3$</strong>（左半分 $[t-2, t-1]$ ＋ 右半分 $[t-1, 2]$）：</p>
          $$x(t) = \\int_{t-2}^{t-1}(\\tau - t + 2)\\,d\\tau + \\int_{t-1}^{2}(t - \\tau)\\,d\\tau = \\frac{1}{2} + \\left[-\\frac{1}{2}(t-\\tau)^2\\right]_{t-1}^{2}$$
          $$= \\frac{1}{2} + \\left\\{-\\frac{1}{2}(t-2)^2 + \\frac{1}{2}\\right\\} = 1 - \\frac{1}{2}(t^2 - 4t + 4) = \\mathbf{-\\frac{1}{2}t^2 + 2t - 1}$$
          <p><strong>⑤ $3 < t \\le 4$</strong>（左半分 $[t-2, 2]$ のみ残る）：</p>
          $$x(t) = \\int_{t-2}^{2}(\\tau - t + 2)\\,d\\tau = \\left[\\frac{1}{2}(\\tau - t + 2)^2\\right]_{t-2}^{2} = \\frac{1}{2}(4 - t)^2 - 0 = \\mathbf{\\frac{1}{2}t^2 - 4t + 8}$$
        </div>
        <div class="sol-note">検算：$t=1\\to\\frac{1}{2},\\; t=2\\to 1,\\; t=3\\to\\frac{1}{2},\\; t=4\\to 0$。左右対称で全境界が一致！</div>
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
        <p>$g(t-\\tau) = t - \\tau$ は $t-1 \\le \\tau \\le t$ で定義されます。積分のとき $\\int (t-\\tau)\\,d\\tau = -\\frac{1}{2}(t-\\tau)^2$ を使うと計算が超スッキリします！</p>
      `,
      solution: `
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>畳み込み積分：$y(t) = \\int_{-\\infty}^{\\infty} f(\\tau)\\,g(t-\\tau)\\,d\\tau$</li>
            <li>時短積分公式：$\\int (t - \\tau)\\,d\\tau = -\\frac{1}{2}(t - \\tau)^2$（普通に $t\\tau - \\frac{1}{2}\\tau^2$ でも同じ！）</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>(1)・(2) 反転とシフトの答え図</strong>
          <div class="svg-figure">
            ${SVG.plot({
              width: 210, height: 118, xMin: -2, xMax: 1.5, yMin: -0.2, yMax: 1.4,
              title: '(1) g(-τ)', xLabel: 'τ',
              ticksX: [-1, 0], ticksY: [1],
              curves: [{ pts: [[-1, 0], [-1, 1], [0, 0]], stroke: '#0f766e', fill: '#ccfbf1' }]
            })}
            ${SVG.plot({
              width: 210, height: 118, xMin: -1, xMax: 2, yMin: -0.2, yMax: 1.4,
              title: '(2) g(-τ + 1)', xLabel: 'τ',
              ticksX: [0, 1], ticksY: [1],
              curves: [{ pts: [[0, 0], [0, 1], [1, 0]], stroke: '#0f766e', fill: '#ccfbf1' }]
            })}
          </div>
          <ul>
            <li>$g(-\\tau)$：$0 \\le -\\tau \\le 1 \\iff -1 \\le \\tau \\le 0$ で $-\\tau$（$\\tau=-1$ で $1$、$\\tau=0$ で $0$ の右下がり三角形）</li>
            <li>$g(-\\tau + 1)$：$0 \\le -\\tau+1 \\le 1 \\iff 0 \\le \\tau \\le 1$ で $1-\\tau$（右に $1$ ずらした三角形）</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>(3)・(4) 重なり方の図解と各区間の積分（途中式フル展開）</strong>
          <div class="svg-figure">
            ${SVG.plot({
              width: 205, height: 122, xMin: -1, xMax: 3, yMin: -0.2, yMax: 2.5,
              title: '② 0 ≤ t < 1（[0, t]）', xLabel: 'τ',
              ticksX: [0, { v: 0.65, l: 't', color: '#0f766e' }, 1, 2], ticksY: [1, 2],
              curves: [
                { pts: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[-0.35, 0], [-0.35, 1], [0.65, 0]], stroke: '#0f766e' }
              ],
              overlap: [[0, 0], [0, 0.65], [0.65, 0]]
            })}
            ${SVG.plot({
              width: 205, height: 122, xMin: -0.5, xMax: 3, yMin: -0.2, yMax: 2.5,
              title: '③ 1 ≤ t < 2（[t-1,1]と[1,t]）', xLabel: 'τ',
              ticksX: [0, { v: 0.5, l: 't-1', color: '#0f766e' }, 1, { v: 1.5, l: 't', color: '#0f766e' }, 2], ticksY: [1, 2],
              curves: [
                { pts: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[0.5, 0], [0.5, 1], [1.5, 0]], stroke: '#0f766e' }
              ],
              overlap: [[0.5, 0], [0.5, 1], [1.5, 0]]
            })}
            ${SVG.plot({
              width: 205, height: 122, xMin: -0.5, xMax: 3.2, yMin: -0.2, yMax: 2.5,
              title: '④ 2 ≤ t < 3（[t-1, 2]）', xLabel: 'τ',
              ticksX: [0, 1, { v: 1.5, l: 't-1', color: '#0f766e' }, 2, { v: 2.5, l: 't', color: '#0f766e' }], ticksY: [1, 2],
              curves: [
                { pts: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[1.5, 0], [1.5, 1], [2.5, 0]], stroke: '#0f766e' }
              ],
              overlap: [[1.5, 0], [1.5, 1], [2, 0.5], [2, 0]]
            })}
          </div>
          <p>$g(t-\\tau) = t - \\tau$（$t-1 \\le \\tau \\le t$）。</p>
          <p><strong>① $t < 0,\\; t \\ge 3$：</strong>重なりなし $\\implies y(t) = \\mathbf{0}$</p>
          <p><strong>② $0 \\le t < 1$</strong>（$[0, t]$ で $f=1$）：</p>
          $$y(t) = \\int_0^t (t - \\tau)\\,d\\tau = \\left[t\\tau - \\frac{1}{2}\\tau^2\\right]_0^t = t^2 - \\frac{1}{2}t^2 = \\mathbf{\\frac{1}{2}t^2}$$
          <p><strong>③ $1 \\le t < 2$</strong>（$[t-1, 1]$ で $f=1$、$[1, t]$ で $f=2$）：</p>
          $$y(t) = \\int_{t-1}^{1}(t-\\tau)\\,d\\tau + \\int_{1}^{t}2(t-\\tau)\\,d\\tau = \\left[-\\frac{1}{2}(t-\\tau)^2\\right]_{t-1}^{1} + \\left[-(t-\\tau)^2\\right]_{1}^{t}$$
          $$= \\left\\{-\\frac{1}{2}(t-1)^2 + \\frac{1}{2}(1)^2\\right\\} + \\left\\{0 + (t-1)^2\\right\\} = \\frac{1}{2}(t-1)^2 + \\frac{1}{2} = \\mathbf{\\frac{1}{2}t^2 - t + 1}$$
          <p><strong>④ $2 \\le t < 3$</strong>（$[t-1, 2]$ で $f=2$）：</p>
          $$y(t) = \\int_{t-1}^{2}2(t-\\tau)\\,d\\tau = \\left[-(t-\\tau)^2\\right]_{t-1}^{2} = -(t-2)^2 + 1^2 = -(t^2 - 4t + 4) + 1 = \\mathbf{-t^2 + 4t - 3}$$
        </div>
        <div class="sol-note">検算：$t=1\\to\\frac{1}{2},\\; t=2\\to 1,\\; t=3\\to 0$ で全境界が一致！</div>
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
        <p>$x(0)=3,\\; x(2)=-3$ だけ残るので $\\hat{x}(k) = 3 - 3e^{-i\\pi k}$。$e^{-i\\pi k} = \\cos(\\pi k) - i\\sin(\\pi k)$ で $\\sin(\\pi k)=0$ です！</p>
      `,
      solution: `
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>DFT：$\\hat{x}(k) = \\sum_{n=0}^{3} x(n)e^{-i\\frac{2\\pi}{4}kn}$、行列：$\\hat{\\mathbf{x}} = \\mathbf{W}_{44}\\mathbf{x}$</li>
            <li>オイラーの公式：$e^{-i\\pi k} = \\cos\\pi k - i\\sin\\pi k = \\cos\\pi k$（$\\sin\\pi k = 0$）</li>
            <li>半角の公式（公式集あり）：$1 - \\cos\\theta = 2\\sin^2\\frac{\\theta}{2}$</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>① 回転子 $N=4$ の図示</strong>
          <div class="svg-figure">${SVG.unitCircle(4)}</div>
        </div>
        <div class="sol-step">
          <strong>③ DFT行列計算</strong>
          $$\\hat{\\mathbf{x}} = \\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{bmatrix}\\begin{bmatrix} 3 \\\\ 0 \\\\ -3 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 3 - 3 \\\\ 3 + 3 \\\\ 3 - 3 \\\\ 3 + 3 \\end{bmatrix} = \\begin{bmatrix} \\mathbf{0} \\\\ \\mathbf{6} \\\\ \\mathbf{0} \\\\ \\mathbf{6} \\end{bmatrix}$$
        </div>
        <div class="sol-step">
          <strong>④ $\\sin / \\cos$ を含む数式</strong>
          $$\\hat{x}(k) = 3 e^{-i\\frac{\\pi}{2}\\cdot 0\\cdot k} + 0 + (-3)e^{-i\\frac{\\pi}{2}\\cdot 2k} + 0 = 3\\left(1 - e^{-i\\pi k}\\right)$$
          <p>$e^{-i\\pi k} = \\cos\\pi k - i\\sin\\pi k = \\cos\\pi k$ より：</p>
          $$\\hat{x}(k) = \\mathbf{3(1 - \\cos\\pi k)} = 3\\cdot 2\\sin^2\\left(\\frac{\\pi}{2}k\\right) = \\mathbf{6\\sin^2\\left(\\frac{\\pi}{2}k\\right)}$$
        </div>
        <div class="sol-note">検算：$k=0\\to 0,\\; k=1\\to 6,\\; k=2\\to 0,\\; k=3\\to 6$ で③と一致！</div>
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
        <p>$W_N^{k(N-m)} = W_N^{-km}$ と $e^{-i\\theta} + e^{i\\theta} = 2\\cos\\theta$ を使えば2行で終わります！</p>
      `,
      solution: `
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>巡回性：$W_N^{k(N-m)} = e^{-i\\frac{2\\pi}{N}k(N-m)} = e^{-2\\pi ik} e^{i\\frac{2\\pi}{N}km} = W_N^{-km}$</li>
            <li>指数→$\\cos$：$W_N^{km} + W_N^{-km} = e^{-i\\frac{2\\pi}{N}km} + e^{i\\frac{2\\pi}{N}km} = 2\\cos\\left(\\frac{2\\pi}{N}km\\right)$</li>
          </ul>
        </div>
        <div class="sol-step">
          $$\\hat{x}(k) = 1\\cdot W_N^{k} + 2\\cdot W_N^{2k} + 2\\cdot W_N^{(N-2)k} + 1\\cdot W_N^{(N-1)k}$$
          $$= \\left(W_N^k + W_N^{-k}\\right) + 2\\left(W_N^{2k} + W_N^{-2k}\\right) = \\mathbf{2\\cos\\left(\\frac{2\\pi}{N}k\\right) + 4\\cos\\left(\\frac{4\\pi}{N}k\\right)}$$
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
        <p>$g(t-\\tau) = \\frac{1}{2}(t-\\tau)$ の定義域は $0 \\le t-\\tau \\le 2 \\iff t-2 \\le \\tau \\le t$。$f(\\tau)$ の区間 $[0, 1]$ との重なりで3区間に分けます。</p>
      `,
      solution: `
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>畳み込み積分：$y(t) = \\int_{-\\infty}^{\\infty} f(\\tau)\\,g(t-\\tau)\\,d\\tau$</li>
            <li>積分公式：$\\int \\frac{1}{2}(t - \\tau)\\,d\\tau = -\\frac{1}{4}(t-\\tau)^2$（または $\\frac{1}{2}t\\tau - \\frac{1}{4}\\tau^2$）</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>(1)・(2) 反転とシフトの答え図</strong>
          <div class="svg-figure">
            ${SVG.plot({
              width: 215, height: 118, xMin: -3, xMax: 1, yMin: -0.2, yMax: 1.4,
              title: '(1) g(-τ)', xLabel: 'τ',
              ticksX: [-2, -1, 0], ticksY: [1],
              curves: [{ pts: [[-2, 0], [-2, 1], [0, 0]], stroke: '#0f766e', fill: '#ccfbf1' }]
            })}
            ${SVG.plot({
              width: 215, height: 118, xMin: -2, xMax: 2, yMin: -0.2, yMax: 1.4,
              title: '(2) g(-τ + 1)', xLabel: 'τ',
              ticksX: [-1, 0, 1], ticksY: [1],
              curves: [{ pts: [[-1, 0], [-1, 1], [1, 0]], stroke: '#0f766e', fill: '#ccfbf1' }]
            })}
          </div>
          <ul>
            <li>$g(-\\tau)$：$-2 \\le \\tau \\le 0$ で $-\\frac{1}{2}\\tau$（$\\tau=-2$ で $1$、$\\tau=0$ で $0$）</li>
            <li>$g(-\\tau + 1)$：右に $1$ ずらした $-1 \\le \\tau \\le 1$（$\\tau=-1$ で $1$、$\\tau=1$ で $0$）</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>(3)・(4) 重なり方の図解と範囲ごとの積分（途中式フル展開）</strong>
          <div class="svg-figure">
            ${SVG.plot({
              width: 205, height: 118, xMin: -1.8, xMax: 2, yMin: -0.2, yMax: 1.45,
              title: '② 0 ≤ t ≤ 1（[0, t]）', xLabel: 'τ',
              ticksX: [0, { v: 0.6, l: 't', color: '#0f766e' }, 1], ticksY: [1],
              curves: [
                { pts: [[0, 0], [0, 1], [1, 1], [1, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[-1.4, 0], [-1.4, 1], [0.6, 0]], stroke: '#0f766e' }
              ],
              overlap: [[0, 0], [0, 0.3], [0.6, 0]]
            })}
            ${SVG.plot({
              width: 205, height: 118, xMin: -1, xMax: 2.3, yMin: -0.2, yMax: 1.45,
              title: '③ 1 < t ≤ 2（[0, 1]）', xLabel: 'τ',
              ticksX: [0, 1, { v: 1.5, l: 't', color: '#0f766e' }], ticksY: [1],
              curves: [
                { pts: [[0, 0], [0, 1], [1, 1], [1, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[-0.5, 0], [-0.5, 1], [1.5, 0]], stroke: '#0f766e' }
              ],
              overlap: [[0, 0], [0, 0.75], [1, 0.25], [1, 0]]
            })}
            ${SVG.plot({
              width: 205, height: 118, xMin: -0.5, xMax: 3.1, yMin: -0.2, yMax: 1.45,
              title: '④ 2 < t ≤ 3（[t-2, 1]）', xLabel: 'τ',
              ticksX: [0, { v: 0.5, l: 't-2', color: '#0f766e' }, 1, { v: 2.5, l: 't', color: '#0f766e' }], ticksY: [1],
              curves: [
                { pts: [[0, 0], [0, 1], [1, 1], [1, 0]], stroke: '#1e3a8a', fill: 'rgba(30,58,138,0.08)' },
                { pts: [[0.5, 0], [0.5, 1], [2.5, 0]], stroke: '#0f766e' }
              ],
              overlap: [[0.5, 0], [0.5, 1], [1, 0.75], [1, 0]]
            })}
          </div>
          <p>$g(t-\\tau) = \\frac{1}{2}(t-\\tau)$（$t-2 \\le \\tau \\le t$）。</p>
          <p><strong>① $t < 0,\\; t > 3$：</strong>重なりなし $\\implies y(t) = \\mathbf{0}$</p>
          <p><strong>② $0 \\le t \\le 1$</strong>（重なり $[0, t]$）：</p>
          $$y(t) = \\int_0^t \\frac{1}{2}(t-\\tau)\\,d\\tau = \\left[\\frac{1}{2}t\\tau - \\frac{1}{4}\\tau^2\\right]_0^t = \\frac{1}{2}t^2 - \\frac{1}{4}t^2 = \\mathbf{\\frac{1}{4}t^2}$$
          <p><strong>③ $1 < t \\le 2$</strong>（重なり $[0, 1]$）：</p>
          $$y(t) = \\int_0^1 \\frac{1}{2}(t-\\tau)\\,d\\tau = \\left[\\frac{1}{2}t\\tau - \\frac{1}{4}\\tau^2\\right]_0^1 = \\mathbf{\\frac{1}{2}t - \\frac{1}{4}}$$
          <p><strong>④ $2 < t \\le 3$</strong>（重なり $[t-2, 1]$）：</p>
          $$y(t) = \\int_{t-2}^{1} \\frac{1}{2}(t-\\tau)\\,d\\tau = \\left[-\\frac{1}{4}(t-\\tau)^2\\right]_{t-2}^{1} = -\\frac{1}{4}(t-1)^2 + \\frac{1}{4}(2)^2$$
          $$= -\\frac{1}{4}(t^2 - 2t + 1) + 1 = \\mathbf{-\\frac{1}{4}t^2 + \\frac{1}{2}t + \\frac{3}{4}}$$
        </div>
        <div class="sol-note">検算：$t=1\\to\\frac{1}{4},\\; t=2\\to\\frac{3}{4},\\; t=3\\to 0$ で全境界が一致！</div>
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
        <p>③は $\\mathbf{W}_{44}$、④は $\\frac{1}{4}\\mathbf{W}^*_{44}$ を使います。⑤は IDFT の定義式にそのまま代入して $e^{i\\theta} - e^{-i\\theta} = 2i\\sin\\theta$ を使います。</p>
      `,
      solution: `
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>DFT：$\\hat{\\mathbf{x}} = \\mathbf{W}_{44}\\mathbf{x}$、IDFT：$\\mathbf{f} = \\frac{1}{4}\\mathbf{W}^*_{44}\\hat{\\mathbf{f}}$</li>
            <li>指数→$\\sin$：$e^{i\\theta} - e^{-i\\theta} = 2i\\sin\\theta$</li>
          </ul>
        </div>
        <div class="sol-step">
          <strong>① 回転子 $N=4$ の図示</strong>
          <div class="svg-figure">${SVG.unitCircle(4)}</div>
        </div>
        <div class="sol-step">
          <strong>③ DFT（各行の途中式）</strong>
          $$\\hat{\\mathbf{x}} = \\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{bmatrix}\\begin{bmatrix} 0 \\\\ 2 \\\\ 0 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} 2 - 2 \\\\ -2i - 2i \\\\ -2 + 2 \\\\ 2i + 2i \\end{bmatrix} = \\begin{bmatrix} \\mathbf{0} \\\\ \\mathbf{-4i} \\\\ \\mathbf{0} \\\\ \\mathbf{4i} \\end{bmatrix}$$
        </div>
        <div class="sol-step">
          <strong>④ IDFT（先頭の $\\frac{1}{4}$ を忘れずに！）</strong>
          $$\\mathbf{f} = \\frac{1}{4}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{bmatrix}\\begin{bmatrix} 0 \\\\ 5 \\\\ 0 \\\\ -5 \\end{bmatrix} = \\frac{1}{4}\\begin{bmatrix} 5 - 5 \\\\ 5i + 5i \\\\ -5 + 5 \\\\ -5i - 5i \\end{bmatrix} = \\begin{bmatrix} \\mathbf{0} \\\\ \\mathbf{\\frac{5}{2}i} \\\\ \\mathbf{0} \\\\ \\mathbf{-\\frac{5}{2}i} \\end{bmatrix}$$
        </div>
        <div class="sol-step">
          <strong>⑤ 解析式</strong>
          $$f(n) = \\frac{1}{4}\\left(5 e^{i\\frac{\\pi}{2}n} - 5 e^{i\\frac{3\\pi}{2}n}\\right) = \\frac{5}{4}\\left(e^{i\\frac{\\pi}{2}n} - e^{-i\\frac{\\pi}{2}n}\\right) = \\frac{5}{4}\\left(2i\\sin\\frac{\\pi}{2}n\\right) = \\mathbf{\\frac{5}{2}i\\sin\\left(\\frac{\\pi}{2}n\\right)}$$
        </div>
        <div class="sol-note">検算：$n=0\\to 0,\\; n=1\\to\\frac{5}{2}i,\\; n=2\\to 0,\\; n=3\\to -\\frac{5}{2}i$ で④と完全一致！</div>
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
        <div class="sol-formula">
          <strong>【この問題で使う公式】</strong>
          <ul>
            <li>$u(t-a)$：$t \\ge a$ で $1$（右に $a$ シフト）、$u(t+a)$：$t \\ge -a$ で $1$（左に $a$ シフト）</li>
            <li>$u(at) = u(t)$（$a > 0$ のとき形は変わらない）</li>
            <li>$\\mathrm{rect}(t) = u(t+0.5) - u(t-0.5)$</li>
          </ul>
        </div>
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
            <li><strong>単位ステップ信号 $u(t)$ の扱い</strong>：第7回の畳み込み積分でも $u(t)$ が登場します。$u(t-a)$ は「$t \\ge a$ で $1$」、$u(t-\\tau)$ は「$\\tau \\le t$ で $1$」と即座に書けるようにしておきましょう。</li>
            <li><strong>$\\cos n\\pi = (-1)^n,\\; \\sin n\\pi = 0$ の処理</strong>：複素フーリエ展開（6問題.pdf 問題1など）で必須。答えに $\\cos n\\pi$ を残さず $(-1)^n$ に直すのが減点されないコツです。</li>
            <li><strong>公式集は配布される前提</strong>：三角関数の積和・半角や部分積分の丸暗記より、<strong>計算をミスなく最後までやり切る練習</strong>（特に符号と $\\frac{1}{N}$ の付け忘れ防止）が最優先です。</li>
          </ul>
        </div>
      `
    }
  ]
};
