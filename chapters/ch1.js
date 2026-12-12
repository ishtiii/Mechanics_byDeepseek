window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};
window.BOOK_CHAPTERS.ch1 = {
  id: 'ch1',
  num: '1',
  part: 'Unit I · Mechanics',
  title: 'Mechanics & Gravitation',
  sections: [
    { id: 's1-1', num: '1.1', title: 'Motion in One & Two Dimensions' },
    { id: 's1-2', num: '1.2', title: 'Projectile Motion' },
    { id: 's1-3', num: '1.3', title: "Newton's Laws of Motion" },
    { id: 's1-4', num: '1.4', title: 'Work, Energy, Momentum & Collisions' },
    { id: 's1-5', num: '1.5', title: 'Central Forces & Gravitation' },
    { id: 's1-6', num: '1.6', title: "Kepler's Laws" },
    { id: 's1-7', num: '1.7', title: 'End-of-Chapter Problems' }
  ],
  html: String.raw`
<article class="chapter" id="ch1">
  <p class="part">Unit I · Halliday &amp; Resnick (Vol. I)</p>
  <h1>1. Mechanics</h1>
  <p class="bridge">Classical mechanics answers two linked questions: <em>how</em> objects move through space (kinematics) and <em>why</em> their motion changes when forces act (dynamics). Extending Newton's laws from straight lines to planes and inverse-square gravitational fields unites falling apples with orbiting planets.</p>

  <div class="must">
    <h2 class="mh">Chapter 1 Core Blueprint (Must-Know)</h2>
    <ul>
      <li><strong>2D Kinematics:</strong> $\vec{r}(t) = x\hat{i} + y\hat{j}$; $\vec{v} = d\vec{r}/dt$; $\vec{a} = a_t\hat{T} + (v^2/R)\hat{N}$.</li>
      <li><strong>Projectile:</strong> $y = x\tan\theta_0 - \dfrac{gx^2}{2v_0^2\cos^2\theta_0}$; $T = \dfrac{2v_0\sin\theta_0}{g}$; $H = \dfrac{v_0^2\sin^2\theta_0}{2g}$; $R = \dfrac{v_0^2\sin 2\theta_0}{g}$.</li>
      <li><strong>Newton's Laws:</strong> $\vec{F}_{\text{net}} = d\vec{p}/dt = m\vec{a}$ (constant $m$); action–reaction pairs act on <em>different</em> bodies.</li>
      <li><strong>Work–Energy:</strong> $W_{\text{net}} = \Delta K$; conservative forces admit $U(x)$ with $F = -dU/dx$; $E = K + U$ conserved.</li>
      <li><strong>Gravitation:</strong> $\vec{F}_g = -GMm\hat{r}/r^2$; $v_e = \sqrt{2GM/R}$; $T^2 = 4\pi^2 a^3/(GM)$.</li>
    </ul>
  </div>

  <section class="card" id="s1-1">
    <h2>1.1 Motion in One &amp; Two Dimensions</h2>
    <p class="bridge">When a particle moves along a curved path in a plane, velocity is tangent to the trajectory, while acceleration splits into a part that changes speed (tangential) and a part that bends direction (centripetal).</p>

    <h3>Cartesian Independence Principle</h3>
    <p>For constant acceleration $\vec{a} = a_x\hat{i} + a_y\hat{j}$, horizontal and vertical motions evolve independently while sharing one clock $t$:</p>
    $$\begin{aligned} v_x &= v_{0x} + a_x t, & v_y &= v_{0y} + a_y t \\ x &= x_0 + v_{0x}t + \tfrac12 a_x t^2, & y &= y_0 + v_{0y}t + \tfrac12 a_y t^2 \end{aligned}$$

    <h3>Tangential &amp; Normal Acceleration</h3>
    <p>For a particle on a circle of radius $R$ with angular velocity $\omega$ and angular acceleration $\alpha$:</p>
    $$\vec{a} = a_t\hat{T} + a_c\hat{N}, \qquad a_t = R\alpha = \frac{dv}{dt}, \quad a_c = \frac{v^2}{R} = \omega^2 R$$
    <p>Total magnitude: $a = \sqrt{a_t^2 + a_c^2}$. In uniform circular motion $a_t = 0$ but $\vec{a} \neq 0$.</p>

    <div class="key">
      <strong>Relative Velocity (Galilean):</strong> If frame $B$ moves at $\vec{v}_{BG}$ relative to ground, then $\vec{v}_{PG} = \vec{v}_{PB} + \vec{v}_{BG}$. Accelerations are identical whenever $\vec{v}_{BG}$ is constant.
    </div>
  </section>

  <section class="card" id="s1-2">
    <h2>1.2 Projectile Motion</h2>
    <p class="bridge">A projectile is the cleanest application of 2D kinematics: gravity acts strictly downward ($a_y = -g$), while horizontal velocity coasts untouched ($a_x = 0$).</p>

    <figure class="fig">
      <svg viewBox="0 0 460 165" role="img" aria-label="Parabolic projectile trajectory showing peak and range">
        <line x1="35" y1="135" x2="430" y2="135" class="a"/>
        <line x1="35" y1="135" x2="35" y2="15" class="a"/>
        <text x="422" y="150" class="tm">x</text><text x="22" y="22" class="tm">y</text>
        <path d="M 35 135 Q 220 -5, 405 135" class="c"/>
        <line x1="35" y1="135" x2="105" y2="82" class="c2"/>
        <polygon points="105,82 96,84 101,91" class="p2"/>
        <text x="82" y="76" class="t">v₀</text>
        <line x1="220" y1="65" x2="220" y2="135" class="d"/>
        <circle cx="220" cy="65" r="3.5" class="p"/>
        <text x="226" y="102" class="t">H</text>
        <text x="210" y="152" class="t">Range R</text>
      </svg>
      <figcaption>Fig 1.1 — Parabolic trajectory: horizontal speed $v_x = v_0\cos\theta_0$ is constant, including at the peak.</figcaption>
    </figure>

    <h3>Trajectory &amp; Flight Parameters</h3>
    $$y = x\tan\theta_0 - \frac{g x^2}{2v_0^2\cos^2\theta_0}$$
    <ul>
      <li><strong>Time of flight:</strong> $T = 2v_0\sin\theta_0/g$.</li>
      <li><strong>Maximum height:</strong> $H = v_0^2\sin^2\theta_0/(2g)$.</li>
      <li><strong>Range:</strong> $R = v_0^2\sin 2\theta_0/g$, maximal at $\theta_0 = 45^\circ$.</li>
    </ul>

    <div class="callout warning">
      <span class="cl">Common Exam Trap</span>
      At the peak, speed is <strong>not zero</strong> (unless fired straight up): $v_{\min} = v_0\cos\theta_0$, so $K_{\min} = K_0\cos^2\theta_0$.
    </div>

    <div class="widget" id="sim-projectile">
      <div class="widget-head"><h3 class="widget-title">Interactive Projectile Lab</h3><span class="widget-tag">Adjust v₀ and θ₀</span></div>
      <canvas width="620" height="300"></canvas>
      <div class="widget-controls">
        <label>Initial speed v₀ <input type="range" data-p="v0" min="5" max="40" step="1" value="20"></label>
        <label>Launch angle θ₀ <input type="range" data-p="theta" min="5" max="85" step="1" value="45"></label>
        <div class="readout">
          <span>v₀ = <strong data-out="v0">20</strong> m/s</span>
          <span>θ₀ = <strong data-out="theta">45</strong>°</span>
          <span>R = <strong data-out="range">—</strong></span>
          <span>H = <strong data-out="height">—</strong></span>
          <span>T = <strong data-out="time">—</strong></span>
        </div>
      </div>
    </div>
  </section>

  <section class="card" id="s1-3">
    <h2>1.3 Newton's Laws of Motion</h2>
    <p class="bridge">Newton's three laws turn geometry into physics: they define inertial frames, link net force to momentum change, and establish that forces always come in pairs.</p>

    <ol>
      <li><strong>First Law:</strong> A body stays at rest or uniform motion unless acted on by a net external force ($\sum\vec{F} = 0 \Leftrightarrow \vec{v} = \text{const}$). Defines an inertial frame.</li>
      <li><strong>Second Law:</strong> $\vec{F}_{\text{net}} = d\vec{p}/dt$, where $\vec{p} = m\vec{v}$. Reduces to $m\vec{a}$ for constant mass.</li>
      <li><strong>Third Law:</strong> $\vec{F}_{AB} = -\vec{F}_{BA}$; these forces act on <em>different</em> bodies, so they never cancel.</li>
    </ol>

    <h3>Friction &amp; Connected Bodies</h3>
    <div class="tw"><table>
      <thead><tr><th>System</th><th>Relation</th><th>Key Rule</th></tr></thead>
      <tbody>
        <tr><td>Static friction</td><td>$0 \le f_s \le \mu_s N$</td><td>Self-adjusts to prevent slip</td></tr>
        <tr><td>Kinetic friction</td><td>$f_k = \mu_k N$ ($\mu_k < \mu_s$)</td><td>Constant, opposes sliding</td></tr>
        <tr><td>Atwood ($m_1 > m_2$)</td><td>$a = \dfrac{m_1 - m_2}{m_1 + m_2}g$</td><td>$T = \dfrac{2m_1 m_2}{m_1 + m_2}g$</td></tr>
        <tr><td>Incline ($\theta$)</td><td>$N = mg\cos\theta$, $F_\parallel = mg\sin\theta$</td><td>Sliding starts when $\tan\theta = \mu_s$</td></tr>
      </tbody>
    </table></div>

    <div class="key">
      <strong>Impulse–Momentum:</strong> $\vec{J} = \int \vec{F}_{\text{net}}\,dt = \Delta\vec{p}$. If $\vec{F}_{\text{ext}} = 0$, total momentum is conserved even in inelastic collisions.
    </div>
  </section>

  <section class="card" id="s1-4">
    <h2>1.4 Work, Energy, Momentum &amp; Collisions</h2>
    <p class="bridge">Energy methods turn differential equations into algebra. The work–energy theorem is the bridge; conservation of momentum is the symmetry that emerges when no external force acts.</p>

    $$W_{\text{net}} = \int_{\mathcal{C}} \vec{F}\cdot d\vec{r} = \Delta K = \tfrac12 m v_f^2 - \tfrac12 m v_i^2$$
    <p>Conservative forces satisfy $\vec{F} = -\nabla U$, $\nabla\times\vec{F} = \vec{0}$, and $W_{\text{closed loop}} = 0$.</p>
    $$\vec{P}_{\text{total}} = \sum_i m_i\vec{v}_i = M\vec{V}_{\text{cm}}, \qquad \vec{R}_{\text{cm}} = \frac{1}{M}\sum_i m_i\vec{r}_i$$

    <div class="tw"><table>
      <thead><tr><th>Collision type</th><th>Momentum</th><th>Kinetic energy</th><th>Result ($v_2=0$)</th></tr></thead>
      <tbody>
        <tr><td>Elastic</td><td>Conserved</td><td>Conserved</td><td>$v_1' = \frac{m_1-m_2}{m_1+m_2}v_1$; $v_2' = \frac{2m_1}{m_1+m_2}v_1$</td></tr>
        <tr><td>Perfectly inelastic</td><td>Conserved</td><td>Lost to heat</td><td>$v' = \frac{m_1}{m_1+m_2}v_1$</td></tr>
      </tbody>
    </table></div>
  </section>

  <section class="card" id="s1-5">
    <h2>1.5 Central Forces &amp; Gravitation</h2>
    <p class="bridge">A central force $\vec{F}(\vec{r}) = f(r)\hat{r}$ conserves angular momentum and confines motion to a fixed plane.</p>

    <ul>
      <li><strong>Torque-free:</strong> $\vec{\tau} = \vec{r}\times\vec{F} = \vec{0}$, so $\vec{L} = \text{const}$.</li>
      <li><strong>Newton's gravitation:</strong> $\vec{F}_g = -\dfrac{GMm}{r^2}\hat{r}$, $\vec{g} = -\dfrac{GM}{r^2}\hat{r}$, $V(r) = -\dfrac{GM}{r}$.</li>
      <li><strong>Shell theorem:</strong> A uniform shell attracts external points as if all mass is at the centre; interior force is zero.</li>
      <li><strong>Orbital speed:</strong> $v_o = \sqrt{GM/r}$; escape speed: $v_e = \sqrt{2GM/R} \approx 11.2\,\mathrm{km/s}$ for Earth.</li>
    </ul>
  </section>

  <section class="card" id="s1-6">
    <h2>1.6 Kepler's Laws of Planetary Motion</h2>

    <figure class="fig">
      <svg viewBox="0 0 460 155" role="img" aria-label="Kepler's laws — ellipse with Sun at focus">
        <ellipse cx="230" cy="78" rx="165" ry="56" class="o"/>
        <line x1="65" y1="78" x2="395" y2="78" class="d"/>
        <circle cx="330" cy="78" r="8" class="p2"/>
        <text x="315" y="102" class="t">Sun</text>
        <polygon points="330,78 395,78 378,52" fill="rgba(122,31,31,0.18)" stroke="var(--accent)" stroke-width="1.3"/>
        <polygon points="330,78 72,62 66,85" fill="rgba(122,31,31,0.18)" stroke="var(--accent)" stroke-width="1.3"/>
        <text x="150" y="148" class="tm">Equal areas in equal time Δt</text>
      </svg>
      <figcaption>Fig 1.2 — Kepler's First &amp; Second Laws.</figcaption>
    </figure>

    <ol>
      <li><strong>First Law:</strong> Elliptical orbits with Sun at one focus.</li>
      <li><strong>Second Law:</strong> $dA/dt = L/(2m) = \text{const}$.</li>
      <li><strong>Third Law:</strong> $T^2 = \dfrac{4\pi^2}{GM}a^3$.</li>
    </ol>

    <div class="key">
      <strong>Orbital Energy:</strong> For a bound orbit of semi-major axis $a$: $E = -\dfrac{GMm}{2a} < 0$.
    </div>
  </section>

  <!-- ============ §1.7 END-OF-CHAPTER PROBLEMS ============ -->
  <section class="card" id="s1-7">
    <h2>1.7 End-of-Chapter Problems</h2>
    <p class="bridge">Work each problem on paper first, then click the summary bar to reveal the full worked solution.</p>

    <details class="prob">
      <summary><span class="prob-label">Problem 1.1</span> Vertical throw and free fall</summary>
      <p><strong>Statement.</strong> A ball is thrown vertically upward with $v_0 = 20\,\mathrm{m/s}$ from the top of a cliff $45\,\mathrm{m}$ tall. Take $g = 9.8\,\mathrm{m/s^2}$. (a) How long does it take to reach the ground below? (b) What is its velocity on impact?</p>
      <p><strong>Solution.</strong> Take upward as positive, origin at launch point.</p>
      <p class="sol-step"><strong>Step 1 (position equation):</strong> $y(t) = v_0 t - \tfrac12 g t^2$. Impact when $y = -45$: $-45 = 20t - 4.9t^2$.</p>
      <p class="sol-step"><strong>Step 2 (solve quadratic):</strong> $4.9t^2 - 20t - 45 = 0 \Rightarrow t = \dfrac{20 + \sqrt{400 + 882}}{9.8} \approx \dfrac{20+35.81}{9.8} \approx 5.69\,\mathrm{s}$.</p>
      <p class="sol-step"><strong>Step 3 (velocity):</strong> $v = 20 - 9.8(5.69) \approx -35.8\,\mathrm{m/s}$ (downward).</p>
      <p class="sanity"><strong>Check:</strong> $v^2 = v_0^2 + 2a\Delta y = 400 + 2(9.8)(45) = 1282 \Rightarrow |v| = 35.8\,\mathrm{m/s}$ ✓</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 1.2</span> Projectile over a wall</summary>
      <p><strong>Statement.</strong> A ball is fired at $25\,\mathrm{m/s}$ at $40^\circ$ above horizontal from ground level. A $10\,\mathrm{m}$ high wall stands $30\,\mathrm{m}$ away. Does the ball clear the wall?</p>
      <p><strong>Solution.</strong> $v_{0x} = 25\cos40^\circ \approx 19.15\,\mathrm{m/s}$; $v_{0y} = 25\sin40^\circ \approx 16.07\,\mathrm{m/s}$.</p>
      <p class="sol-step"><strong>Step 1:</strong> Time to reach wall: $t = 30/19.15 \approx 1.567\,\mathrm{s}$.</p>
      <p class="sol-step"><strong>Step 2:</strong> Height at $t$: $y = 16.07(1.567) - 4.9(1.567)^2 \approx 25.18 - 12.03 \approx 13.15\,\mathrm{m}$.</p>
      <p><strong>Answer:</strong> $y \approx 13.2\,\mathrm{m} > 10\,\mathrm{m}$ → <span class="ans">clears by 3.2 m</span>.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 1.3</span> Two blocks on an incline</summary>
      <p><strong>Statement.</strong> Blocks $m_1 = 3\,\mathrm{kg}$ (on a $30^\circ$ frictionless incline) and $m_2 = 5\,\mathrm{kg}$ (hanging vertically) are connected by a massless string over a massless pulley. Find the acceleration and string tension.</p>
      <p><strong>Solution.</strong> Let $a$ be acceleration of $m_2$ downward.</p>
      <p class="sol-step"><strong>Step 1:</strong> $m_2 g - T = m_2 a$; $T - m_1 g\sin30^\circ = m_1 a$.</p>
      <p class="sol-step"><strong>Step 2:</strong> $a = \dfrac{m_2 g - m_1 g\sin30^\circ}{m_1+m_2} = \dfrac{5 - 3(0.5)}{8}(9.8) = \dfrac{3.5}{8}(9.8) \approx 4.29\,\mathrm{m/s^2}$.</p>
      <p class="sol-step"><strong>Step 3:</strong> $T = m_1(a + g\sin30^\circ) = 3(4.29 + 4.9) = 27.57\,\mathrm{N}$.</p>
      <p class="sanity"><strong>Check:</strong> $m_2 g - T = 49 - 27.57 = 21.43 = 5(4.29)$ ✓</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 1.4</span> Bullet–block elastic collision</summary>
      <p><strong>Statement.</strong> A $10\,\mathrm{g}$ bullet ($v=300\,\mathrm{m/s}$) strikes a $2\,\mathrm{kg}$ block at rest on a frictionless surface and rebounds at $100\,\mathrm{m/s}$. Find (a) the block's velocity and (b) energy lost.</p>
      <p><strong>Solution.</strong></p>
      <p class="sol-step"><strong>Step 1 (momentum):</strong> $0.01(300) = 0.01(-100) + 2V \Rightarrow 3 = -1 + 2V \Rightarrow V = 2\,\mathrm{m/s}$.</p>
      <p class="sol-step"><strong>Step 2 (KE):</strong> $K_i = \tfrac12(0.01)(300)^2 = 450\,\mathrm{J}$; $K_f = \tfrac12(0.01)(100)^2 + \tfrac12(2)(2)^2 = 50 + 4 = 54\,\mathrm{J}$.</p>
      <p class="sol-step"><strong>Step 3:</strong> Energy lost $= 450 - 54 = 396\,\mathrm{J}$.</p>
      <p class="sanity"><strong>Note:</strong> Not elastic — nearly all KE lost to deformation/heat.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 1.5</span> Escape velocity from a satellite</summary>
      <p><strong>Statement.</strong> A satellite orbits Earth at $r = 2R_E$. Find (a) its orbital speed and (b) the additional speed needed to escape.</p>
      <p><strong>Solution.</strong> $R_E = 6.37\times10^6\,\mathrm{m}$, $M_E = 5.97\times10^{24}\,\mathrm{kg}$, $G = 6.67\times10^{-11}$.</p>
      <p class="sol-step"><strong>Step 1:</strong> $v_o = \sqrt{GM/r} = \sqrt{GM/(2R_E)} = \sqrt{3.984\times10^{14}/1.274\times10^7} \approx 5.59\,\mathrm{km/s}$.</p>
      <p class="sol-step"><strong>Step 2:</strong> $v_e = \sqrt{2GM/r} = \sqrt{2}\,v_o \approx 7.90\,\mathrm{km/s}$.</p>
      <p><strong>Answer:</strong> Additional $\Delta v = v_e - v_o = \sqrt2 v_o - v_o = (\sqrt2-1)v_o \approx 2.32\,\mathrm{km/s}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 1.6</span> Kepler's third law for the Moon</summary>
      <p><strong>Statement.</strong> The Moon orbits Earth at $r = 3.84\times10^8\,\mathrm{m}$. Verify $T^2 = 4\pi^2 r^3/(GM_E)$.</p>
      <p><strong>Solution.</strong> $T = 2\pi r\sqrt{r/(GM_E)}$ or compute $T^2 = 4\pi^2 r^3/(GM_E)$.</p>
      <p class="sol-step"><strong>Step 1:</strong> $r^3 = 5.66\times10^{25}\,\mathrm{m^3}$. $GM_E = 3.986\times10^{14}\,\mathrm{m^3/s^2}$.</p>
      <p class="sol-step"><strong>Step 2:</strong> $T^2 = \dfrac{4\pi^2(5.66\times10^{25})}{3.986\times10^{14}} \approx 5.60\times10^{12}\,\mathrm{s^2}$.</p>
      <p class="sol-step"><strong>Step 3:</strong> $T = 2.37\times10^6\,\mathrm{s} \approx 27.4\,\mathrm{days}$ — close to the actual 27.3 d (difference due to Earth–Moon mutual orbit). ✓</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 1.7</span> Energy of a satellite orbit</summary>
      <p><strong>Statement.</strong> A satellite of mass $m$ circles Earth at altitude $h = R_E$ (i.e. $r = 2R_E$). Compute $K$, $U$, $E$.</p>
      <p><strong>Solution.</strong> With $r = 2R_E$:</p>
      $$K = \tfrac12 m v^2 = \tfrac12 m (GM/(2R_E)) = \frac{GMm}{4R_E}$$
      $$U = -\frac{GMm}{r} = -\frac{GMm}{2R_E}, \quad E = K+U = -\frac{GMm}{4R_E}$$
      <p><strong>Answer:</strong> $K = GMm/(4R_E)$, $U = -GMm/(2R_E)$, $E = -GMm/(4R_E)$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 1.8</span> Collision on a frictionless track</summary>
      <p><strong>Statement.</strong> Two balls ($m_1 = 2\,\mathrm{kg}$, $v_1 = 5\,\mathrm{m/s}$; $m_2 = 3\,\mathrm{kg}$, $v_2 = -2\,\mathrm{m/s}$) collide elastically head-on. Find final velocities.</p>
      <p><strong>Solution.</strong></p>
      <p class="sol-step"><strong>Step 1 (general formulas):</strong>
      $$v_1' = \frac{m_1-m_2}{m_1+m_2}v_1 + \frac{2m_2}{m_1+m_2}v_2 = \frac{-1}{5}(5) + \frac{6}{5}(-2) = -1 - 2.4 = -3.4\,\mathrm{m/s}$$
      $$v_2' = \frac{2m_1}{m_1+m_2}v_1 + \frac{m_2-m_1}{m_1+m_2}v_2 = \frac{4}{5}(5) + \frac{1}{5}(-2) = 4 - 0.4 = 3.6\,\mathrm{m/s}$$</p>
      <p class="sanity"><strong>Check momentum:</strong> Initial $= 2(5) + 3(-2) = 4$; final $= 2(-3.4) + 3(3.6) = -6.8 + 10.8 = 4$ ✓</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 1.9</span> Circular motion on a banked curve</summary>
      <p><strong>Statement.</strong> A car of mass $1200\,\mathrm{kg}$ rounds a flat curve of radius $80\,\mathrm{m}$ at $20\,\mathrm{m/s}$. What minimum coefficient of static friction is needed? What banking angle would eliminate friction entirely?</p>
      <p><strong>Solution.</strong></p>
      <p class="sol-step"><strong>Step 1 (friction):</strong> $f_s = \mu_s N = \mu_s mg \ge mv^2/R$, so $\mu_s \ge v^2/(Rg) = 400/(80\cdot9.8) \approx 0.51$.</p>
      <p class="sol-step"><strong>Step 2 (banking):</strong> $\tan\theta = v^2/(Rg) \approx 0.51 \Rightarrow \theta \approx 27^\circ$.</p>
      <p><strong>Answer:</strong> $\mu_s \approx 0.51$; bank angle $\theta \approx 27^\circ$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 1.10</span> Hohmann transfer (challenge)</summary>
      <p><strong>Statement.</strong> A spacecraft at $r_1 = R_E$ must reach $r_2 = 3R_E$. Compute the speed boost $\Delta v$ for the transfer ellipse.</p>
      <p><strong>Solution.</strong> The transfer ellipse has $a = (r_1 + r_2)/2 = 2R_E$.</p>
      <p class="sol-step"><strong>Step 1 (initial circular speed):</strong> $v_{c1} = \sqrt{GM/R_E}$.</p>
      <p class="sol-step"><strong>Step 2 (perigee speed of transfer ellipse):</strong>
      $$v_p = \sqrt{GM\left(\frac{2}{r_1}-\frac{1}{a}\right)} = \sqrt{GM\left(\frac{2}{R_E}-\frac{1}{2R_E}\right)} = \sqrt{\frac{3GM}{2R_E}}$$</p>
      <p class="sol-step"><strong>Step 3:</strong> $\Delta v = v_p - v_{c1} = \left(\sqrt{3/2}-1\right)\sqrt{GM/R_E} \approx 0.225\,\sqrt{GM/R_E}$.</p>
      <p><strong>Answer:</strong> $\Delta v \approx 0.225\,\sqrt{GM_E/R_E} \approx 1.78\,\mathrm{km/s}$.</p>
    </details>
  </section>

  <nav class="nav">
    <a href="#ch1">↑ Top of Chapter 1</a>
    <a href="#ch2">Next: Chapter 2 — Waves &amp; Vibrations →</a>
  </nav>
</article>
`};
