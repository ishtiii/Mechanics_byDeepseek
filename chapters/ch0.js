window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};
window.BOOK_CHAPTERS.ch0 = {
  id: 'ch0',
  num: '',
  part: 'Front Matter & Appendices',
  title: 'Preface, Syllabus & Math Primer',
  sections: [
    { id: 's0-1', num: '0.1', title: 'Units, Dimensions & Significant Figures' },
    { id: 's0-2', num: '0.2', title: 'Vector Algebra & Calculus Primer' }
  ],
  html: String.raw`
<article class="chapter" id="ch0">

  <div class="title-page">
    <div class="course-code">PHY 0533 · 1203D</div>
    <h1>Mechanics, Waves, Heat &amp; Thermodynamics, and Radiation</h1>
    <p class="subtitle">An Interactive, Calculus-Based Undergraduate Physics Textbook</p>
    <p class="authors">Modeled after <em>Resnick · Halliday · Krane</em>, <em>S. P. Puri</em>, and <em>Saha &amp; Srivastava</em></p>
    <div class="meta">
      <div><strong>Course Code</strong>PHY 0533 1203D</div>
      <div><strong>Credits</strong>3.0 Credit Hours</div>
      <div><strong>Level</strong>Undergraduate · Calculus-Based</div>
      <div><strong>Primary Text</strong>Halliday, Resnick &amp; Krane (5th Ed.)</div>
      <div><strong>Supplementary</strong>S. P. Puri · Saha &amp; Srivastava</div>
      <div><strong>Edition</strong>First Digital Edition</div>
    </div>
    <p class="colophon">Typeset with KaTeX &amp; EB Garamond. All figures drawn as scalable SVGs. Set in Crisp Ivory paper.</p>
  </div>

  <h2>Preface</h2>
  <p class="bridge">This book is written for students who have completed one semester of calculus and are beginning the standard calculus-based introductory physics sequence. Every derivation is shown step-by-step, every theorem is stated formally, and every "must-know" result is highlighted for exam preparation.</p>
  <p>Physics is learned by doing—solving problems, checking limits, and asking <em>why</em> every formula has the shape it does. The worked examples in this text are designed to be studied with pen and paper, not skimmed. Where an argument depends on a subtle assumption (a small-angle approximation, an inertial frame, an ideal gas), that assumption is stated explicitly, then revisited when it fails.</p>
  <p>Interactive simulations are embedded in each unit. They are not decoration: they are experiments. Change a parameter, predict what should happen, then verify. When prediction and outcome diverge, you have found the boundary between two physical regimes.</p>

  <h3>Textbook Reference Matrix</h3>
  <div class="tw">
    <table>
      <thead><tr><th>Unit</th><th>This Book</th><th>Resnick, Halliday &amp; Krane</th><th>S. P. Puri</th><th>Saha &amp; Srivastava</th></tr></thead>
      <tbody>
        <tr><td>I — Mechanics</td><td>Ch. 1</td><td>Vol. I: Ch. 2–14</td><td>Part I: Ch. 1–8</td><td>—</td></tr>
        <tr><td>II — Waves</td><td>Ch. 2</td><td>Vol. I: Ch. 15–18</td><td>Part II: Ch. 9–14</td><td>—</td></tr>
        <tr><td>III — Heat</td><td>Ch. 3</td><td>Vol. I: Ch. 19–23</td><td>—</td><td>Ch. 1–9</td></tr>
        <tr><td>IV — Radiation</td><td>Ch. 4</td><td>Vol. II: Ch. 39–40</td><td>—</td><td>Ch. 10–12</td></tr>
      </tbody>
    </table>
  </div>

  <section class="card" id="s0-1">
    <h2>0.1 Units, Dimensions &amp; Significant Figures</h2>
    <p class="bridge">Physics is a quantitative science: every number must carry a unit, and every equation must be dimensionally consistent. Dimensional analysis is the cheapest error-checking tool you have.</p>

    <h3>SI Base Quantities</h3>
    <div class="tw"><table>
      <thead><tr><th>Quantity</th><th>SI Unit</th><th>Symbol</th><th>Dimension</th></tr></thead>
      <tbody>
        <tr><td>Length</td><td>metre</td><td>m</td><td>L</td></tr>
        <tr><td>Mass</td><td>kilogram</td><td>kg</td><td>M</td></tr>
        <tr><td>Time</td><td>second</td><td>s</td><td>T</td></tr>
        <tr><td>Electric current</td><td>ampere</td><td>A</td><td>I</td></tr>
        <tr><td>Temperature</td><td>kelvin</td><td>K</td><td>Θ</td></tr>
        <tr><td>Amount</td><td>mole</td><td>mol</td><td>N</td></tr>
        <tr><td>Luminous intensity</td><td>candela</td><td>cd</td><td>J</td></tr>
      </tbody>
    </table></div>

    <div class="env definition">
      <span class="env-label">Definition 0.1 — Dimensional Homogeneity</span>
      <div class="env-body">An equation is <em>dimensionally homogeneous</em> if every additive term has the same dimensions. This allows unknown exponents in physical laws to be fixed by inspection.</div>
    </div>

    <div class="env example">
      <span class="env-label">Example 0.1 — Dimensional Analysis of the Pendulum Period</span>
      <div class="env-body">
        <p><strong>Given:</strong> A simple pendulum's period $T$ depends on length $L$, mass $m$, and gravitational acceleration $g$. Find its form.</p>
        <p><strong>Strategy:</strong> Assume $T = k\,L^a m^b g^c$ and match dimensions.</p>
        <p class="sol-step"><strong>Step 1:</strong> $[T] = \mathrm{T}$, $[L] = \mathrm{L}$, $[m] = \mathrm{M}$, $[g] = \mathrm{L\,T^{-2}}$.</p>
        <p class="sol-step"><strong>Step 2:</strong> $\mathrm{T} = \mathrm{L}^{a} \mathrm{M}^{b} (\mathrm{L\,T^{-2}})^{c} = \mathrm{L}^{a+c}\mathrm{M}^{b}\mathrm{T}^{-2c}$.</p>
        <p class="sol-step"><strong>Step 3:</strong> Match powers: $b = 0$, $-2c = 1 \Rightarrow c = -\tfrac12$, $a + c = 0 \Rightarrow a = \tfrac12$.</p>
        $$\boxed{T = k\sqrt{\frac{L}{g}}}$$
        <p class="sanity"><strong>Sanity check:</strong> The period is independent of mass, matching the exact small-angle result where $k = 2\pi$.</p>
      </div>
    </div>

    <h3>Significant Figures &amp; Error Propagation</h3>
    <p>When combining measurements $A \pm \delta A$ and $B \pm \delta B$, uncertainties combine in quadrature for independent errors:</p>
    $$\delta Z = \sqrt{\left(\frac{\partial Z}{\partial A}\delta A\right)^2 + \left(\frac{\partial Z}{\partial B}\delta B\right)^2}$$

    <div class="key">
      <strong>Exam Tip:</strong> In exam calculations, retain 3–4 significant figures in intermediate steps and round only the final answer to the precision of the least precise input.
    </div>
  </section>

  <section class="card" id="s0-2">
    <h2>0.2 Vector Algebra &amp; Calculus Primer</h2>
    <p class="bridge">All of mechanics and electromagnetism is written in the language of vectors and differential equations. This section is your translation dictionary.</p>

    <h3>Vector Operations</h3>
    <p>For vectors $\vec{A} = A_x\hat{i} + A_y\hat{j} + A_z\hat{k}$ and $\vec{B} = B_x\hat{i} + B_y\hat{j} + B_z\hat{k}$:</p>
    $$\vec{A}\cdot\vec{B} = A_x B_x + A_y B_y + A_z B_z = AB\cos\theta$$
    $$\vec{A}\times\vec{B} = \begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\ A_x&A_y&A_z\\ B_x&B_y&B_z\end{vmatrix}$$

    <h3>Standard Derivatives</h3>
    $$\frac{d}{dx}(\sin ax) = a\cos ax,\quad \frac{d}{dx}(\cos ax) = -a\sin ax,\quad \frac{d}{dx}(e^{ax}) = a e^{ax}$$
    $$\frac{d}{dx}(x^n) = nx^{n-1},\quad \frac{d}{dx}(\ln x) = \frac{1}{x},\quad \frac{d}{dx}(\tan x) = \sec^2 x$$

    <h3>Standard Integrals Used in This Course</h3>
    $$\int x^n\,dx = \frac{x^{n+1}}{n+1}\;(n \neq -1),\quad \int \frac{dx}{x} = \ln|x|,\quad \int e^{ax}\,dx = \frac{e^{ax}}{a}$$
    $$\int \sin ax\,dx = -\frac{\cos ax}{a},\quad \int \cos ax\,dx = \frac{\sin ax}{a}$$
    $$\int_0^\infty x^{2n}e^{-ax^2}\,dx = \frac{(2n-1)!!}{(2a)^n}\sqrt{\frac{\pi}{a}}$$

    <div class="key">
      <strong>Second-Order Linear ODEs You Must Recognise:</strong> The SHM equation $\ddot{x} + \omega_0^2 x = 0$ has solution $x = A\cos(\omega_0 t + \phi)$. The damped oscillator $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$ has characteristic roots $\alpha = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$, giving three regimes (under, critical, over).
    </div>

    <details class="qs">
      <summary>Quick Check — Dimensional Consistency</summary>
      <p><strong>Q:</strong> Check whether $v^2 = 2ax$ is dimensionally consistent.</p>
      <p><strong>A:</strong> $[v^2] = (\mathrm{L/T})^2 = \mathrm{L^2 T^{-2}}$. $[2ax] = \mathrm{L\,T^{-2} \cdot L} = \mathrm{L^2 T^{-2}}$. Consistent.</p>
    </details>
  </section>

  <nav class="nav">
    <a href="#ch0">↑ Top of Front Matter</a>
    <a href="#ch1">Next: Chapter 1 — Mechanics →</a>
  </nav>
</article>
`};
