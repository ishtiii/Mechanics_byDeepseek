window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};
window.BOOK_CHAPTERS.ch2 = {
  id: 'ch2',
  num: '2',
  part: 'Unit II · Waves & Vibrations',
  title: 'Waves & Vibrations',
  sections: [
    { id: 's2-1', num: '2.1', title: 'Simple Harmonic Motion' },
    { id: 's2-2', num: '2.2', title: 'Phase, Epoch & Energy' },
    { id: 's2-3', num: '2.3', title: 'Standard Oscillators' },
    { id: 's2-4', num: '2.4', title: 'Damped Harmonic Vibrations' },
    { id: 's2-5', num: '2.5', title: 'Forced Vibrations & Resonance' },
    { id: 's2-6', num: '2.6', title: 'Composition of SHMs & Lissajous' },
    { id: 's2-7', num: '2.7', title: 'Waves in Elastic Media' },
    { id: 's2-8', num: '2.8', title: 'Superposition, Beats & Doppler' },
    { id: 's2-9', num: '2.9', title: "Fourier's Theorem" },
    { id: 's2-10', num: '2.10', title: 'End-of-Chapter Problems' }
  ],
  html: String.raw`
<article class="chapter" id="ch2">
  <p class="part">Unit II · S. P. Puri · Halliday–Resnick · Giasuddin</p>
  <h1>2. Waves and Vibrations</h1>
  <p class="bridge">Every vibrating system in nature—a quartz crystal, a pendulum, a struck guitar string, or a bridge in a windstorm—is governed by the same three ingredients: <em>inertia</em> (mass), a <em>restoring force</em> (stiffness), and <em>dissipation</em> (friction). Understanding how these compete explains resonance, wave propagation, and why complex waveforms break cleanly into pure sine waves.</p>

  <div class="must">
    <h2 class="mh">Chapter 2 Core Blueprint (Must-Know)</h2>
    <ul>
      <li><strong>SHM ODE &amp; solution:</strong> $\ddot{x} + \omega_0^2 x = 0 \Rightarrow x = a\sin(\omega_0 t + \phi)$ with $\omega_0 = \sqrt{k/m}$.</li>
      <li><strong>Velocity &amp; acceleration:</strong> $v = \pm\omega_0\sqrt{a^2-x^2}$; $a = -\omega_0^2 x$.</li>
      <li><strong>Energy:</strong> $E = \tfrac12 ka^2$; $\langle K\rangle = \langle U\rangle = \tfrac14 ka^2 = \tfrac12 E$.</li>
      <li><strong>Composition of parallel SHMs:</strong> $A^2 = a_1^2 + a_2^2 + 2a_1a_2\cos(\alpha_1-\alpha_2)$.</li>
      <li><strong>Perpendicular SHMs:</strong> $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}-\dfrac{2xy}{ab}\cos\phi = \sin^2\phi$ (ellipse → circle → line).</li>
      <li><strong>Damped:</strong> $\ddot x + 2\lambda\dot x + \omega^2 x = 0$; $\lambda^2 < \omega^2$ underdamped; $\Lambda = \lambda T/2$; $Q = \omega/(2\lambda)$.</li>
      <li><strong>Resonance:</strong> $A(\omega) = \dfrac{f_0}{\sqrt{(\omega_0^2-\omega^2)^2+4\lambda^2\omega^2}}$.</li>
      <li><strong>Wave speed:</strong> String $\sqrt{T/\mu}$; solid rod $\sqrt{Y/\rho}$; gas $\sqrt{\gamma P/\rho}$.</li>
      <li><strong>Fourier:</strong> $f(t) = \dfrac{a_0}{2} + \sum(a_n\cos n\omega t + b_n\sin n\omega t)$.</li>
    </ul>
  </div>

  <!-- ================== §2.1 ================== -->
  <section class="card" id="s2-1">
    <h2>2.1 Simple Harmonic Motion (SHM)</h2>
    <p class="bridge">Near any point of stable equilibrium, the potential energy curve $U(x)$ is approximately a parabola $U(x) \approx \tfrac12 kx^2$. That single fact makes SHM the universal small-oscillation blueprint in physics.</p>

    <h3>Definition &amp; Differential Equation</h3>
    <p><strong>Definition (SHM).</strong> A particle executes simple harmonic motion when the force (and hence acceleration) is <em>proportional to displacement</em> from the equilibrium position, directed <em>oppositely</em> to the displacement, and when the maximum displacement is the same on both sides.</p>

    <p>For a linear restoring force $F = -ky$, Newton's second law gives:</p>
    $$-ky = m\frac{d^2y}{dt^2} \;\Longrightarrow\; \frac{d^2y}{dt^2} + \omega^2 y = 0 \qquad \omega^2 = \frac{k}{m}$$
    <p>Here $\omega$ is the angular frequency and $\mu = \omega^2$ is the <strong>acceleration per unit displacement</strong>.</p>

    <h3>Solution by Integration</h3>
    <p>Multiply both sides by $2\dot y$:</p>
    $$2\dot y\ddot y = -\omega^2 \frac{d}{dt}(y^2) \;\Longrightarrow\; \frac{d}{dt}(\dot y^2) = -\omega^2 \frac{d}{dt}(y^2)$$
    <p>Integrating with velocity zero at $y = \pm a$ (amplitude):</p>
    $$\dot y^2 = \omega^2(a^2 - y^2) \;\Longrightarrow\; \frac{dy}{\sqrt{a^2-y^2}} = \omega\,dt$$
    <p>Integrating again:</p>
    $$\boxed{\,y = a\sin(\omega t + \phi)\,}$$
    <p>Equivalently, the general solution is $y = A\sin\omega t + B\cos\omega t$, with $A = a\cos\phi$, $B = a\sin\phi$.</p>

    <h3>Velocity &amp; Acceleration</h3>
    $$\begin{aligned} v &= \dot y = \omega a \cos(\omega t + \phi) = \pm\omega\sqrt{a^2-y^2} \\ a &= \ddot y = -\omega^2 a \sin(\omega t + \phi) = -\omega^2 y \end{aligned}$$
    <ul>
      <li>Velocity is maximum, $v_{\max}=\pm\omega a$, at $y=0$ (mean position).</li>
      <li>Acceleration is maximum, $\omega^2 a$, at $y=\pm a$ (extremes).</li>
    </ul>

    <div class="callout warning">
      <span class="cl">Common Exam Trap</span>
      $a = -\omega^2 y$ is the <em>defining signature</em> of SHM. Test any candidate motion: if its acceleration is not exactly $-\omega^2 y$, it isn't SHM (e.g. pendulum for large angles has $a \propto -\sin\theta$).
    </div>
  </section>

  <!-- ================== §2.2 ================== -->
  <section class="card" id="s2-2">
    <h2>2.2 Phase, Epoch, Period &amp; Energy</h2>

    <h3>Phase &amp; Epoch</h3>
    <p>In $y = a\sin(\omega t + \phi)$ the total argument $(\omega t+\phi)$ is the <strong>phase</strong>; $\phi$ is the <strong>epoch</strong> or initial phase.</p>
    <ul>
      <li><strong>Time from mean position:</strong> $y=0$ at $t=0$ $\Rightarrow$ $\phi=0$, $y = a\sin\omega t$.</li>
      <li><strong>Time from extreme:</strong> $y=a$ at $t=0$ $\Rightarrow$ $\phi = \pi/2$, $y = a\cos\omega t$.</li>
      <li><strong>Reached mean after $t'$:</strong> $\phi = -\omega t'$, $y = a\sin(\omega t - \omega t')$.</li>
      <li><strong>Passed mean $t'$ ago:</strong> $\phi = +\omega t'$, $y = a\sin(\omega t + \omega t')$.</li>
    </ul>

    <h3>Time Period, Frequency &amp; Angular Frequency</h3>
    <p>Motion repeats after $\Delta t = 2\pi/\omega$:</p>
    $$T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{m}{k}}, \quad n = \frac{1}{T} = \frac{1}{2\pi}\sqrt{\frac{k}{m}}, \quad \omega = 2\pi n$$
    <p><strong>Isochronous:</strong> $T$ is <em>independent</em> of amplitude and phase.</p>

    <h3>Energy</h3>
    $$U = \tfrac12 k y^2 = \tfrac12 k a^2 \sin^2(\omega t + \phi)$$
    $$K = \tfrac12 m v^2 = \tfrac12 k a^2 \cos^2(\omega t + \phi)$$
    $$E = K + U = \tfrac12 k a^2 = \tfrac12 m\omega^2 a^2 = 2\pi^2 m n^2 a^2$$

    <p>Time averages over one full period:</p>
    $$\bar U = \bar K = \tfrac14 k a^2 = \tfrac12 E$$
    <p><strong>Half-energy point:</strong> $K = U$ when $y = \pm a/\sqrt2$.</p>

    <figure class="fig">
      <svg viewBox="0 0 460 165" role="img" aria-label="Energy vs displacement for SHM">
        <line x1="40" y1="135" x2="430" y2="135" class="a"/>
        <line x1="235" y1="15" x2="235" y2="155" class="a"/>
        <text x="420" y="150" class="tm">y</text><text x="243" y="24" class="tm">E</text>
        <path d="M 80 135 Q 235 -25, 390 135" class="c"/>
        <path d="M 80 15 Q 235 175, 390 15" class="c2"/>
        <line x1="40" y1="30" x2="430" y2="30" class="d"/>
        <text x="88" y="150" class="tm">−a</text>
        <text x="375" y="150" class="tm">+a</text>
        <text x="240" y="150" class="tm">0</text>
      </svg>
      <figcaption>Fig 2.1 — Energy vs displacement: $U = \tfrac12 ky^2$ (upward parabola), $K = \tfrac12 k(a^2-y^2)$ (downward parabola), total $E = \tfrac12 k a^2$ (horizontal dashed line).</figcaption>
    </figure>

    <!-- Worked examples from Giasuddin -->
    <div class="env example">
      <span class="env-label">Example 2.1 — Spring with mass</span>
      <div class="env-body">
        <p><strong>Given:</strong> A spring is stretched by $0.02\,\mathrm{m}$ under a $4\,\mathrm{N}$ force. A $2\,\mathrm{kg}$ mass is attached, pulled $0.04\,\mathrm{m}$ from equilibrium, and released. Find (i) $k$, (ii) initial spring force, (iii) $T$ and $n$, (iv) amplitude, (v) $v_{\max}$, (vi) total energy, (vii) time to move half-way to centre, (viii) $y(t)$.</p>
        <p class="sol-step"><strong>(i):</strong> $k = F/y = 4/0.02 = 200\,\mathrm{N\,m^{-1}}$.</p>
        <p class="sol-step"><strong>(ii):</strong> $F = -ky = -200(0.04) = -8\,\mathrm{N}$ (points toward equilibrium).</p>
        <p class="sol-step"><strong>(iii):</strong> $T = 2\pi\sqrt{m/k} = 2\pi\sqrt{2/200} \approx 0.628\,\mathrm{s}$, $n = 1.59\,\mathrm{Hz}$, $\omega = 10\,\mathrm{rad/s}$.</p>
        <p class="sol-step"><strong>(iv):</strong> $a = 0.04\,\mathrm{m}$ (initial release displacement).</p>
        <p class="sol-step"><strong>(v):</strong> $v_{\max} = \omega a = 10(0.04) = 0.4\,\mathrm{m/s}$.</p>
        <p class="sol-step"><strong>(vi):</strong> $E = \tfrac12 k a^2 = \tfrac12(200)(0.04)^2 = 0.16\,\mathrm{J}$.</p>
        <p class="sol-step"><strong>(vii):</strong> Moving from $a$ to $a/2$ takes reference-circle angle $60^\circ = \pi/3$, so $t = T/6 = 0.105\,\mathrm{s}$.</p>
        <p class="sol-step"><strong>(viii):</strong> Released from $y=a$, so $y = 0.04\cos(10t)$ m.</p>
      </div>
    </div>

    <div class="env example">
      <span class="env-label">Example 2.2 — Two velocities at two displacements</span>
      <div class="env-body">
        <p><strong>Given:</strong> At $y_1=8\,\mathrm{cm}$, $v_1=6\,\mathrm{cm/s}$; at $y_2=6\,\mathrm{cm}$, $v_2=8\,\mathrm{cm/s}$. Find $a$, $n$, $T$.</p>
        <p class="sol-step"><strong>Use</strong> $v = \omega\sqrt{a^2-y^2}$: $6 = \omega\sqrt{a^2-64}$, $8 = \omega\sqrt{a^2-36}$.</p>
        <p class="sol-step"><strong>Divide &amp; square:</strong> $64/36 = (a^2-36)/(a^2-64) \Rightarrow 64a^2 - 4096 = 36a^2 - 1296 \Rightarrow a^2=100$, $a=10\,\mathrm{cm}$.</p>
        <p class="sol-step"><strong>Back-substitute:</strong> $6 = \omega\sqrt{100-64} = 6\omega \Rightarrow \omega = 1\,\mathrm{rad/s}$, so $n = 1/(2\pi)\,\mathrm{Hz}$, $T = 2\pi\,\mathrm{s}$.</p>
      </div>
    </div>

    <div class="env example">
      <span class="env-label">Example 2.3 — $a_{\max}$ and $v_{\max}$ given</span>
      <div class="env-body">
        <p><strong>Given:</strong> A SHM body has $a_{\max} = 8\pi\,\mathrm{m/s^2}$ and $v_{\max} = 1.6\,\mathrm{m/s}$. Find $T$ and amplitude $a$.</p>
        <p class="sol-step"><strong>Divide:</strong> $a_{\max}/v_{\max} = \omega^2 a/(\omega a) = \omega \Rightarrow \omega = 8\pi/1.6 = 5\pi\,\mathrm{rad/s}$.</p>
        <p class="sol-step"><strong>Then:</strong> $T = 2\pi/\omega = 0.4\,\mathrm{s}$; $a = v_{\max}/\omega = 1.6/(5\pi) \approx 0.102\,\mathrm{m}$.</p>
      </div>
    </div>

    <div class="env example">
      <span class="env-label">Example 2.4 — Mechanical energy and half-amplitude point</span>
      <div class="env-body">
        <p><strong>Given:</strong> A mass–spring system ($m=0.2\,\mathrm{kg}$, $k=200\,\mathrm{N/m}$) has amplitude $a=0.05\,\mathrm{m}$. Find (a) $E$, (b) $K, U, v$ at $y = a/2$.</p>
        <p class="sol-step"><strong>(a):</strong> $E = \tfrac12 k a^2 = \tfrac12(200)(0.05)^2 = 0.25\,\mathrm{J}$.</p>
        <p class="sol-step"><strong>(b):</strong> $U = \tfrac12 k(a/2)^2 = \tfrac14 \cdot \tfrac12 k a^2 = \tfrac14 E = 0.0625\,\mathrm{J}$; $K = E - U = 0.1875\,\mathrm{J}$.</p>
        <p class="sol-step"><strong>Velocity:</strong> $v = \omega\sqrt{a^2 - (a/2)^2} = \omega a\sqrt{3}/2 = \sqrt{k/m}\cdot a\sqrt3/2 \approx \sqrt{1000}(0.05)(0.866) \approx 1.37\,\mathrm{m/s}$.</p>
      </div>
    </div>
  </section>

  <!-- ================== §2.3 ================== -->
  <section class="card" id="s2-3">
    <h2>2.3 Standard Oscillators</h2>
    <p class="bridge">Once we know $F = -kx$ gives SHM, every physical system that linearises to a restoring force proportional to displacement inherits the same solution. Here are the five canonical examples.</p>

    <h3>(i) Mass–Spring (vertical or horizontal)</h3>
    <p>Horizontal: $m\ddot x = -kx \Rightarrow T = 2\pi\sqrt{m/k}$.</p>
    <p>Vertical: at equilibrium, $k\Delta l = mg$; displacing $y$ from equilibrium gives net $F = -ky$, so <strong>gravity drops out</strong> of the oscillation dynamics. Same $T$.</p>
    <div class="key">
      <strong>Spring constant from static extension:</strong> $k = mg/\Delta l$, so $T = 2\pi\sqrt{\Delta l/g}$. Measure the static sag, get the period without knowing $k$ or $m$!
    </div>

    <h3>(ii) Simple Pendulum (small angle)</h3>
    <p>Restoring tangential force: $F = -mg\sin\theta \approx -mg\theta = -\dfrac{mg}{L}s$ with $s = L\theta$ the arc length.</p>
    $$\ddot s + \frac{g}{L}s = 0 \;\Longrightarrow\; T = 2\pi\sqrt{\frac{L}{g}}$$
    <p>Independent of mass; for large amplitude the correction is:</p>
    $$T = 2\pi\sqrt{L/g}\left[1 + \left(\tfrac12\right)^2\sin^2\frac{\theta_0}{2} + \left(\tfrac{1\cdot3}{2\cdot4}\right)^2\sin^4\frac{\theta_0}{2} + \cdots\right]$$
    <p>For $\theta_0 = 15^\circ$, correction $<0.5\%$.</p>

    <h3>(iii) Compound (Physical) Pendulum</h3>
    <p>Rigid body pivoted about point at distance $d$ from CM: torque $= -mgd\sin\theta \approx -mgd\theta$, moment of inertia $I$:</p>
    $$I\ddot\theta = -mgd\theta \;\Longrightarrow\; T = 2\pi\sqrt{\frac{I}{mgd}} = 2\pi\sqrt{\frac{k_g^2 + d^2}{gd}}$$
    <p>where $k_g$ is radius of gyration about CM.</p>

    <h3>(iv) Torsional Pendulum</h3>
    <p>Restoring torque: $\tau = -\kappa\theta$. With $I\ddot\theta = \tau$:</p>
    $$I\ddot\theta + \kappa\theta = 0 \;\Longrightarrow\; T = 2\pi\sqrt{\frac{I}{\kappa}}$$
    <p>Valid for <em>any</em> amplitude (not just small angles) since the torque is linear in $\theta$ by construction.</p>

    <h3>(v) LC Circuit</h3>
    <p>With $Q$ the charge on capacitor and $i = \dot Q$:</p>
    $$L\ddot Q + \frac{Q}{C} = 0 \;\Longrightarrow\; T = 2\pi\sqrt{LC}, \quad n = \frac{1}{2\pi\sqrt{LC}}$$
    <p>Mapping: $y\to Q$, $m\to L$, $k\to 1/C$. Current oscillates $90^\circ$ out of phase with charge.</p>

    <h3>(vi) Two-Body Oscillator (Reduced Mass)</h3>
    <p>Two masses $m_1, m_2$ connected by a spring of constant $k$. Reduce to one body:</p>
    $$\mu = \frac{m_1 m_2}{m_1+m_2} \;\Longrightarrow\; n = \frac{1}{2\pi}\sqrt{\frac{k}{\mu}}$$
    <p>For diatomic molecules, $\mu$ is the effective mass dictating the vibration frequency.</p>

    <h3>SHM and Uniform Circular Motion</h3>
    <p>Take a particle $P$ on a circle of radius $a$ moving at constant angular speed $\omega$. Its projections on the $x$- and $y$-axes are:</p>
    $$x = a\cos(\omega t + \delta), \qquad y = a\sin(\omega t + \delta)$$
    <p>Each projection executes SHM of amplitude $a$ and frequency $\omega$. Conversely, SHM can be viewed as the projection of uniform circular motion on a diameter.</p>
    <p><strong>Reference circle:</strong> this UCM is called the reference circle; $P$ is the reference point; $(\omega t+\delta)$ is the phase, $\delta$ the epoch, and the radius = amplitude.</p>

    <!-- Giasuddin worked examples -->
    <div class="env example">
      <span class="env-label">Example 2.5 — Spring constant from period</span>
      <div class="env-body">
        <p><strong>Given:</strong> A $0.5\,\mathrm{kg}$ body on a spring oscillates with period $0.531\,\mathrm{s}$. Find $k$.</p>
        <p><strong>Solution:</strong> $k = 4\pi^2 m/T^2 = 4\pi^2(0.5)/(0.531)^2 \approx 70\,\mathrm{N/m}$.</p>
      </div>
    </div>

    <div class="env example">
      <span class="env-label">Example 2.6 — Pendulum period with effective gravity</span>
      <div class="env-body">
        <p><strong>Given:</strong> A pendulum of length $2.0\,\mathrm{m}$ (a) at rest on Earth; (b) in an elevator accelerating upward at $2\,\mathrm{m/s^2}$; (c) in free fall.</p>
        <p class="sol-step"><strong>(a):</strong> $T = 2\pi\sqrt{2/9.8} \approx 2.84\,\mathrm{s}$, $n \approx 0.35\,\mathrm{Hz}$.</p>
        <p class="sol-step"><strong>(b):</strong> Effective $g' = g + a = 11.8\,\mathrm{m/s^2}$, $n = \dfrac1{2\pi}\sqrt{11.8/2} \approx 0.39\,\mathrm{Hz}$.</p>
        <p class="sol-step"><strong>(c):</strong> $g' = 0$, $T \to \infty$: no oscillation.</p>
      </div>
    </div>

    <div class="env example">
      <span class="env-label">Example 2.7 — Torsion pendulum: unknown moment of inertia</span>
      <div class="env-body">
        <p><strong>Given:</strong> A thin rod ($L=12.4\,\mathrm{cm}$, $m=135\,\mathrm{g}$) hung from a wire has $T_1 = 2.53\,\mathrm{s}$. An object X has $T_2 = 4.76\,\mathrm{s}$. Find (i) $I_X$; (ii) combined period.</p>
        <p class="sol-step"><strong>(i):</strong> $I_{\text{rod}} = mL^2/12 = 0.135(0.124)^2/12 \approx 1.73\times10^{-4}\,\mathrm{kg\,m^2}$.</p>
        <p class="sol-step">$T^2 \propto I \Rightarrow I_X = I_{\text{rod}}(T_2/T_1)^2 = 1.73\times10^{-4}(4.76/2.53)^2 \approx 6.12\times10^{-4}\,\mathrm{kg\,m^2}$.</p>
        <p class="sol-step"><strong>(ii):</strong> Combined $I = I_1 + I_2$, so $T = T_1\sqrt{(I_1+I_2)/I_1} = 2.53\sqrt{1+6.12/1.73} \approx 5.4\,\mathrm{s}$.</p>
      </div>
    </div>

    <div class="env example">
      <span class="env-label">Example 2.8 — Reduced mass of a diatomic</span>
      <div class="env-body">
        <p><strong>Given:</strong> CO molecule ($m_C = 12\,\mathrm{u}$, $m_O = 16\,\mathrm{u}$) with spring constant $k = 1860\,\mathrm{N/m}$. Find $n$.</p>
        <p><strong>Solution:</strong> $\mu = \dfrac{12 \cdot 16}{28}\,\mathrm{u} = \dfrac{192}{28}\,\mathrm{u} \approx 6.86\,\mathrm{u} \approx 1.14\times10^{-26}\,\mathrm{kg}$.</p>
        <p>$n = \dfrac{1}{2\pi}\sqrt{1860/1.14\times10^{-26}} \approx 6.4\times10^{13}\,\mathrm{Hz}$ (infrared).</p>
      </div>
    </div>
  </section>

  <!-- ================== §2.4 ================== -->
  <section class="card" id="s2-4">
    <h2>2.4 Damped Harmonic Vibrations</h2>
    <p class="bridge">Real oscillators lose energy to air drag or internal friction. Modeling drag as proportional to velocity produces three distinct physical regimes.</p>

    <h3>Equation &amp; Solution</h3>
    $$m\ddot y + b\dot y + ky = 0 \;\Longrightarrow\; \ddot y + 2\lambda\dot y + \omega_0^2 y = 0$$
    <p>with $\lambda = b/(2m)$ and $\omega_0 = \sqrt{k/m}$. Try $y = Ae^{\kappa t}$; characteristic roots:</p>
    $$\kappa = -\lambda \pm \sqrt{\lambda^2 - \omega_0^2}$$

    <h3>Three Regimes</h3>
    <div class="tw"><table>
      <thead><tr><th>Regime</th><th>Condition</th><th>Behaviour</th></tr></thead>
      <tbody>
        <tr><td>Overdamped</td><td>$\lambda > \omega_0$</td><td>$y = e^{-\lambda t}(A_1 e^{qt} + A_2 e^{-qt})$ with $q = \sqrt{\lambda^2-\omega_0^2}$; no oscillation, exponential decay.</td></tr>
        <tr><td>Critical</td><td>$\lambda = \omega_0$</td><td>$y = e^{-\lambda t}(a_0 + \lambda a_0 t)$; fastest non-oscillatory return.</td></tr>
        <tr><td>Underdamped</td><td>$\lambda < \omega_0$</td><td>$y = a_0 e^{-\lambda t}\sin(gt+\phi)$, $g = \sqrt{\omega_0^2 - \lambda^2}$; oscillates with decaying amplitude.</td></tr>
      </tbody>
    </table></div>

    <figure class="fig">
      <svg viewBox="0 0 460 165" role="img" aria-label="Three damping regimes">
        <line x1="35" y1="88" x2="435" y2="88" class="a"/>
        <line x1="35" y1="15" x2="35" y2="155" class="a"/>
        <text x="424" y="103" class="tm">t</text><text x="20" y="24" class="tm">y</text>
        <path d="M 35 22 Q 160 66, 420 86" class="d"/>
        <path d="M 35 154 Q 160 110, 420 90" class="d"/>
        <path d="M 35 22 C 65 22, 75 135, 105 135 C 135 135, 145 52, 175 52 C 205 52, 215 113, 245 113 C 275 113, 285 71, 315 71 C 345 71, 355 98, 385 98 C 405 98, 415 85, 425 87" class="c"/>
        <path d="M 35 22 C 70 22, 95 88, 175 88 L 425 88" class="c2"/>
        <path d="M 35 22 C 110 25, 220 75, 425 86" class="o"/>
        <text x="265" y="24" class="t" fill="var(--accent)">— Underdamped</text>
        <text x="265" y="40" class="t" fill="var(--blue)">— Critically damped</text>
        <text x="265" y="56" class="t">— Overdamped</text>
      </svg>
      <figcaption>Fig 2.2 — Displacement vs time for the three damping regimes starting from the same initial displacement.</figcaption>
    </figure>

    <h3>Logarithmic Decrement &amp; Quality Factor</h3>
    <p>Successive amplitudes $a_n$, $a_{n+1}$ on the same side (one full period apart) satisfy $a_n/a_{n+1} = e^{\lambda T}$. Successive amplitudes on opposite sides (half period apart) satisfy $e^{\lambda T/2}$. Define:</p>
    $$\text{Decrement } d = e^{\lambda T/2}, \qquad \text{Log decrement } \mu = \ln d = \frac{\lambda T}{2}$$
    $$Q = \frac{\omega_0}{2\lambda} = \frac{\pi}{\mu} = \frac{\sqrt{km}}{b}$$
    <p>Higher $Q$ $\Rightarrow$ lower damping, sharper resonance.</p>

    <h3>Power Dissipation</h3>
    <p>For light damping, total energy decays as $E(t) = E_0 e^{-2\lambda t}$, and average power loss:</p>
    $$P = -\frac{dE}{dt} = 2\lambda E$$

    <h3>LCR Circuit as Damped Oscillator</h3>
    <p>$L\ddot Q + R\dot Q + Q/C = 0$. Mapping: $y\to Q$, $m\to L$, $b\to R$, $k\to 1/C$, $\lambda \to R/(2L)$, $\omega_0^2 \to 1/(LC)$.</p>

    <div class="env example">
      <span class="env-label">Example 2.9 — Damped oscillator with measured amplitudes</span>
      <div class="env-body">
        <p><strong>Given:</strong> A harmonic oscillator has successive amplitudes on same side $a_n = 20\,\mathrm{mm}$, $a_{n+1} = 12\,\mathrm{mm}$; period $T = 0.5\,\mathrm{s}$. Find $\mu$, $\lambda$, $Q$.</p>
        <p class="sol-step"><strong>Log decrement:</strong> $\mu = \ln(a_n/a_{n+1}) = \ln(20/12) \approx 0.511$.</p>
        <p class="sol-step"><strong>Damping:</strong> $\lambda = \mu/T$ — wait, careful: $\mu = \lambda T/2$ if $a_n, a_{n+1}$ are half-period apart; but same-side means one full period apart. For full-period amplitudes: $a_n/a_{n+1} = e^{\lambda T}$, so $\mu_{\text{full}} = \lambda T$. We define $\mu_{\text{standard}} = \lambda T/2$, so same-side ratio = $e^{2\mu}$, $\mu = \tfrac12\ln(20/12) \approx 0.255$.</p>
        <p class="sol-step"><strong>So:</strong> $\lambda = 2\mu/T = 0.511/0.5 \approx 1.02\,\mathrm{s^{-1}}$.</p>
        <p class="sol-step"><strong>Q:</strong> $\omega_0$ unknown, but $\omega_0^2 = g^2 + \lambda^2$ and $g = 2\pi/T = 12.57$; so $Q = \omega_0/(2\lambda) \approx 12.6/2.04 \approx 6.2$.</p>
      </div>
    </div>

    <div class="env example">
      <span class="env-label">Example 2.10 — Overdamped or underdamped?</span>
      <div class="env-body">
        <p><strong>Given:</strong> $m = 2\,\mathrm{kg}$, $k = 200\,\mathrm{N/m}$, $b = 8\,\mathrm{kg/s}$. Classify.</p>
        <p><strong>Solution:</strong> $\omega_0 = \sqrt{200/2} = 10\,\mathrm{rad/s}$; $\lambda = b/(2m) = 2\,\mathrm{s^{-1}}$. Since $\lambda < \omega_0$: <strong>underdamped</strong>. Damped frequency $g = \sqrt{100-4} \approx 9.80\,\mathrm{rad/s}$. $Q = 10/4 = 2.5$.</p>
      </div>
    </div>
  </section>

  <!-- ================== §2.5 ================== -->
  <section class="card" id="s2-5">
    <h2>2.5 Forced Vibrations &amp; Resonance</h2>
    <p class="bridge">Driving a damped oscillator produces a transient that dies away, then steady oscillation locked to the drive frequency. Near resonance, amplitude explodes.</p>

    <h3>Steady-State Solution</h3>
    $$\ddot x + 2\lambda\dot x + \omega_0^2 x = f_0\cos\omega t$$
    $$x_{\text{steady}} = A(\omega)\cos(\omega t - \delta)$$
    $$A(\omega) = \frac{f_0}{\sqrt{(\omega_0^2-\omega^2)^2 + 4\lambda^2\omega^2}}, \quad \tan\delta = \frac{2\lambda\omega}{\omega_0^2-\omega^2}$$

    <h3>Resonance Types</h3>
    <div class="tw"><table>
      <thead><tr><th>Type</th><th>Frequency</th><th>Peak</th></tr></thead>
      <tbody>
        <tr><td>Displacement</td><td>$\omega_r = \sqrt{\omega_0^2 - 2\lambda^2}$</td><td>$A_{\max} = f_0/(2\lambda\sqrt{\omega_0^2-\lambda^2})$</td></tr>
        <tr><td>Velocity / power</td><td>$\omega = \omega_0$</td><td>$v_{\max} = F_0/b$, $\langle P\rangle_{\max} = F_0^2/(2b)$</td></tr>
      </tbody>
    </table></div>

    <h3>Bandwidth &amp; Sharpness</h3>
    <p>Full-width at half-power: $\Delta\omega = 2\lambda$. Sharpness:</p>
    $$Q = \frac{\omega_0}{\Delta\omega} = \frac{\omega_0}{2\lambda}$$

    <div class="widget" id="sim-damped">
      <div class="widget-head"><h3 class="widget-title">Interactive Resonance Visualizer</h3><span class="widget-tag">Drag sliders</span></div>
      <canvas width="620" height="220"></canvas>
      <div class="widget-controls">
        <label>Damping γ <input type="range" data-p="gamma" min="0.05" max="0.8" step="0.01" value="0.15"></label>
        <label>Drive ω/ω₀ <input type="range" data-p="omega" min="0.1" max="2.5" step="0.02" value="1.0"></label>
        <div class="readout">
          <span>γ = <strong data-out="gamma">0.15</strong></span>
          <span>ω/ω₀ = <strong data-out="omega">1.00</strong></span>
        </div>
      </div>
    </div>
  </section>

  <!-- ================== §2.6 ================== -->
  <section class="card" id="s2-6">
    <h2>2.6 Composition of SHMs &amp; Lissajous Figures</h2>
    <p class="bridge">When two harmonic vibrations act on the same particle, the displacements simply add (superposition). The result is itself harmonic (if same frequency) or a more complex closed curve (Lissajous).</p>

    <h3>Two SHMs Along the Same Line</h3>
    <p>Given $y_1 = a_1\sin(\omega t+\alpha_1)$ and $y_2 = a_2\sin(\omega t+\alpha_2)$, both of frequency $\omega$, the sum is:</p>
    $$y = y_1 + y_2 = A\sin(\omega t+\phi)$$
    $$A^2 = a_1^2 + a_2^2 + 2a_1a_2\cos(\alpha_1-\alpha_2)$$
    $$\tan\phi = \frac{a_1\sin\alpha_1 + a_2\sin\alpha_2}{a_1\cos\alpha_1 + a_2\cos\alpha_2}$$

    <h3>Special Cases</h3>
    <div class="tw"><table>
      <thead><tr><th>Phase difference</th><th>Amplitude</th><th>Result</th></tr></thead>
      <tbody>
        <tr><td>$0, 2\pi, 4\pi, \dots$</td><td>$a_1 + a_2$</td><td>Constructive: maximum amplitude</td></tr>
        <tr><td>$\pi, 3\pi, 5\pi, \dots$</td><td>$|a_1 - a_2|$</td><td>Destructive; if $a_1=a_2$, complete cancellation</td></tr>
        <tr><td>$\pi/2$</td><td>$\sqrt{a_1^2+a_2^2}$</td><td>Quadrature</td></tr>
      </tbody>
    </table></div>

    <h3>Two Perpendicular SHMs (Equal Frequency)</h3>
    <p>If $x = a\sin(\omega t + \phi)$ and $y = b\sin\omega t$, the general path is:</p>
    $$\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{2xy}{ab}\cos\phi = \sin^2\phi$$

    <div class="tw"><table>
      <thead><tr><th>$\phi$</th><th>Path</th></tr></thead>
      <tbody>
        <tr><td>$0, 2\pi$</td><td>Straight line $y = (b/a)x$ (positive slope)</td></tr>
        <tr><td>$\pi/4$</td><td>Tilted ellipse (positive slope)</td></tr>
        <tr><td>$\pi/2$</td><td>Standard ellipse with axes along $x,y$; circle if $a=b$</td></tr>
        <tr><td>$3\pi/4$</td><td>Tilted ellipse (negative slope)</td></tr>
        <tr><td>$\pi$</td><td>Straight line $y = -(b/a)x$ (negative slope)</td></tr>
      </tbody>
    </table></div>

    <h3>Lissajous Figures — Frequency Ratios</h3>
    <p>When frequencies differ by a simple ratio, the path closes on itself, forming a <strong>Lissajous figure</strong>. The ratio of frequencies equals the ratio of tangent-counts on the corresponding axes.</p>
    <ul>
      <li><strong>1:1 (equal frequencies):</strong> ellipse, circle, or line (as above).</li>
      <li><strong>1:2:</strong> figure-of-eight. For $\phi=0$, an upright 8-shape; for $\phi=\pi/2$, a parabola-like open curve.</li>
      <li><strong>1:3, 2:3, etc.:</strong> increasingly complex closed curves.</li>
    </ul>

    <h4>Uses of Lissajous Figures</h4>
    <ol>
      <li><strong>Determine unknown frequency:</strong> Count tangencies $m$ (horizontal), $n$ (vertical); $f_x/f_y = m/n$.</li>
      <li><strong>Determine phase:</strong> For equal frequencies, phase sets the ellipse tilt.</li>
      <li><strong>Precision frequency comparison:</strong> If frequencies are nearly equal ($\Delta f$ small), the figure cycles through phase shapes at $|\Delta f|$ Hz — an extremely sensitive frequency meter.</li>
    </ol>

    <div class="env example">
      <span class="env-label">Example 2.11 — Two parallel SHMs</span>
      <div class="env-body">
        <p><strong>Given:</strong> $y_1 = 2\sin(\omega t + \pi/6)$, $y_2 = 3\sin(\omega t + \pi/3)$. Find resultant amplitude and phase.</p>
        <p class="sol-step"><strong>Amplitude:</strong> $A^2 = 4 + 9 + 2(2)(3)\cos(-\pi/6) = 13 + 12(0.866) \approx 23.4$, so $A \approx 4.84$.</p>
        <p class="sol-step"><strong>Phase:</strong> $\tan\phi = \dfrac{2\sin30^\circ + 3\sin60^\circ}{2\cos30^\circ + 3\cos60^\circ} = \dfrac{1 + 2.598}{1.732 + 1.5} = \dfrac{3.598}{3.232} \approx 1.113 \Rightarrow \phi \approx 48.1^\circ$.</p>
        <p><strong>Result:</strong> $y = 4.84\sin(\omega t + 48.1^\circ)$.</p>
      </div>
    </div>

    <div class="env example">
      <span class="env-label">Example 2.12 — Lissajous frequency</span>
      <div class="env-body">
        <p><strong>Given:</strong> Tuning fork A = 256 Hz. Lissajous figure cycles through all phases in 20 s. When B is waxed, cycle time becomes 10 s. Find B's original frequency.</p>
        <p class="sol-step"><strong>Frequency difference:</strong> $|\Delta f| = 1/20 = 0.05\,\mathrm{Hz}$, so $f_B = 256 \pm 0.05$.</p>
        <p class="sol-step"><strong>Discriminate:</strong> Waxing lowers $f_B$. If $f_B$ were 256.05 (above A), waxing would move it closer to A, lengthening cycle time. Observed: shortened. So $f_B < A$ originally.</p>
        <p><strong>Answer:</strong> $f_B = 255.95\,\mathrm{Hz}$.</p>
      </div>
    </div>

    <div class="widget" id="sim-fourier">
      <div class="widget-head"><h3 class="widget-title">Fourier Waveform Synthesizer</h3><span class="widget-tag">Harmonic superposition</span></div>
      <canvas width="620" height="220"></canvas>
      <div class="widget-controls">
        <label>Waveform
          <select data-p="wave">
            <option value="square">Square</option>
            <option value="saw">Sawtooth</option>
            <option value="triangle">Triangle</option>
          </select>
        </label>
        <label>Harmonics n <input type="range" data-p="n" min="1" max="40" step="1" value="5"></label>
        <div class="readout"><span>n = <strong data-out="n">5</strong></span></div>
      </div>
    </div>
  </section>

  <!-- ================== §2.7 ================== -->
  <section class="card" id="s2-7">
    <h2>2.7 Waves in Elastic Media</h2>
    <p class="bridge">A disturbance propagating through a medium obeys the wave equation. The propagation speed depends on restoring force (elasticity) and inertia (density).</p>

    $$\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}$$

    <h3>Wave Speeds</h3>
    <div class="tw"><table>
      <thead><tr><th>Medium</th><th>Speed</th><th>Notes</th></tr></thead>
      <tbody>
        <tr><td>Stretched string</td><td>$v = \sqrt{T/\mu}$</td><td>$T$ = tension, $\mu$ = linear density</td></tr>
        <tr><td>Solid rod (longitudinal)</td><td>$v = \sqrt{Y/\rho}$</td><td>$Y$ = Young's modulus</td></tr>
        <tr><td>Fluid / gas</td><td>$v = \sqrt{B/\rho}$</td><td>Adiabatic: $B = \gamma P$, so $v = \sqrt{\gamma P/\rho}$</td></tr>
        <tr><td>Bulk shear wave</td><td>$v = \sqrt{\eta/\rho}$</td><td>$\eta$ = shear modulus</td></tr>
      </tbody>
    </table></div>

    <p>Power transmitted on a string: $\langle P\rangle = \tfrac12 \mu v \omega^2 A^2$.</p>

    <div class="sidenote">
      <span class="ext-badge">Extension · Beyond Core Syllabus</span>
      <strong>Acoustic impedance:</strong> $Z = \rho v$. Reflection coefficient at a boundary: $r = (Z_1-Z_2)/(Z_1+Z_2)$; transmission: $t = 2Z_1/(Z_1+Z_2)$. Impedance matching ($Z_1=Z_2$) eliminates reflections.
    </div>
  </section>

  <!-- ================== §2.8 ================== -->
  <section class="card" id="s2-8">
    <h2>2.8 Superposition, Beats &amp; Doppler</h2>

    <h3>Standing Waves</h3>
    <p>Two counter-propagating waves give $y = 2A\sin(kx)\cos(\omega t)$. Nodes at $kx = n\pi$; antinodes at $kx = (n+\tfrac12)\pi$.</p>

    <h3>Normal Modes</h3>
    <div class="tw"><table>
      <thead><tr><th>System</th><th>Harmonics</th></tr></thead>
      <tbody>
        <tr><td>String fixed-fixed</td><td>$f_n = nv/(2L)$, $n=1,2,3,\dots$</td></tr>
        <tr><td>Open pipe</td><td>$f_n = nv/(2L)$, $n=1,2,3,\dots$</td></tr>
        <tr><td>Closed pipe (one end)</td><td>$f_n = nv/(4L)$, $n=1,3,5,\dots$ (odd only)</td></tr>
      </tbody>
    </table></div>

    <h3>Beats</h3>
    $$f_{\text{beat}} = |f_1 - f_2|$$

    <h3>Doppler Effect</h3>
    $$f' = f\frac{v \pm v_o}{v \mp v_s}$$
    <p>(upper signs for approach; sound speed $v$, observer $v_o$, source $v_s$).</p>

    <div class="key">
      <strong>Decibels:</strong> $\beta = 10\log_{10}(I/I_0)$ dB with $I_0 = 10^{-12}\,\mathrm{W/m^2}$.
    </div>
  </section>

  <!-- ================== §2.9 ================== -->
  <section class="card" id="s2-9">
    <h2>2.9 Fourier's Theorem</h2>

    $$f(t) = \frac{a_0}{2} + \sum_{n=1}^{\infty}(a_n\cos n\omega t + b_n\sin n\omega t)$$
    $$a_n = \frac{2}{T}\int_0^T f(t)\cos(n\omega t)\,dt, \quad b_n = \frac{2}{T}\int_0^T f(t)\sin(n\omega t)\,dt$$

    <h3>Standard Expansions</h3>
    <ul>
      <li><strong>Square ($\pm h$):</strong> $\dfrac{4h}{\pi}(\sin\omega t + \tfrac13\sin 3\omega t + \tfrac15\sin 5\omega t + \dots)$.</li>
      <li><strong>Sawtooth:</strong> $\dfrac{2h}{\pi}(\sin\omega t - \tfrac12\sin 2\omega t + \tfrac13\sin 3\omega t - \dots)$.</li>
      <li><strong>Triangle:</strong> $\dfrac{8h}{\pi^2}(\cos\omega t + \tfrac19\cos 3\omega t + \tfrac1{25}\cos 5\omega t + \dots)$.</li>
    </ul>

    <div class="key">
      <strong>Plucked string (Young–Helmholtz):</strong> Harmonic amplitudes $\propto \frac{1}{n^2}\sin(n\pi x_0/L)$. Plucking at midpoint kills even harmonics; at $L/3$, multiples of 3 vanish.
    </div>
  </section>

  <!-- ================== §2.10 ================== -->
  <section class="card" id="s2-10">
    <h2>2.10 End-of-Chapter Problems</h2>
    <p class="bridge">Work each on paper; click to reveal the solution. Many are adapted from Giasuddin's exercises.</p>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.1</span> Spring stretch vs period</summary>
      <p><strong>Statement.</strong> A mass on a vertical spring has period $T = 0.5\,\mathrm{s}$. By how much is the spring stretched at equilibrium?</p>
      <p><strong>Solution.</strong> $T = 2\pi\sqrt{\Delta l/g} \Rightarrow \Delta l = gT^2/(4\pi^2) = 9.8(0.25)/(4\pi^2) \approx 0.0620\,\mathrm{m}$ = <span class="ans">6.20 cm</span>.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.2</span> Amplitude, frequency, velocity</summary>
      <p><strong>Statement.</strong> A body vibrates in SHM with amplitude $15\,\mathrm{cm}$ and frequency $4.0\,\mathrm{Hz}$. Find (i) $v_{\max}$, (ii) $a_{\max}$, (iii) velocity and acceleration at $y = 9.0\,\mathrm{cm}$, (iv) time from equilibrium to $y = 12\,\mathrm{cm}$.</p>
      <p><strong>Solution.</strong> $\omega = 2\pi(4) \approx 25.13\,\mathrm{rad/s}$.</p>
      <p class="sol-step"><strong>(i):</strong> $v_{\max} = \omega a = 25.13(0.15) \approx 3.77\,\mathrm{m/s}$.</p>
      <p class="sol-step"><strong>(ii):</strong> $a_{\max} = \omega^2 a \approx 947\,\mathrm{m/s^2}$.</p>
      <p class="sol-step"><strong>(iii):</strong> $v = \omega\sqrt{a^2-y^2} = 25.13\sqrt{0.0225-0.0081} \approx 3.01\,\mathrm{m/s}$; $|a| = \omega^2 y \approx 568\,\mathrm{m/s^2}$.</p>
      <p class="sol-step"><strong>(iv):</strong> $\sin(\omega t) = 12/15 = 0.8 \Rightarrow \omega t = \arcsin(0.8) \approx 0.927\,\mathrm{rad}$; $t \approx 0.927/25.13 \approx 3.7\times10^{-2}\,\mathrm{s}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.3</span> Pendulum in an elevator</summary>
      <p><strong>Statement.</strong> A pendulum of length $2.0\,\mathrm{m}$ hangs in an elevator. (a) Find the frequency at rest. (b) In an elevator accelerating upward at $2.0\,\mathrm{m/s^2}$. (c) In free fall.</p>
      <p><strong>Solution.</strong> $n = \dfrac1{2\pi}\sqrt{g_{\text{eff}}/L}$.</p>
      <p class="sol-step"><strong>(a):</strong> $g_{\text{eff}}=9.8$, $n \approx 0.35\,\mathrm{Hz}$.</p>
      <p class="sol-step"><strong>(b):</strong> $g_{\text{eff}} = 9.8 + 2 = 11.8$, $n \approx 0.39\,\mathrm{Hz}$.</p>
      <p class="sol-step"><strong>(c):</strong> $g_{\text{eff}} = 0$, $n = 0$ — pendulum floats, no oscillation.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.4</span> Energy fractions</summary>
      <p><strong>Statement.</strong> For SHM, (a) at $y = A/2$, what fractions are kinetic vs potential? (b) At what displacement is $K = U$?</p>
      <p><strong>Solution.</strong></p>
      <p class="sol-step"><strong>(a):</strong> $U = \tfrac12 k(A/2)^2 = E/4$, so $K = 3E/4$. Fractions: <span class="ans">75% kinetic, 25% potential</span>.</p>
      <p class="sol-step"><strong>(b):</strong> $K = U \Rightarrow y = \pm A/\sqrt2 \approx \pm 0.707 A$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.5</span> Unknown mass from frequency</summary>
      <p><strong>Statement.</strong> A spring balance (0–10 kg, 0.25 m long) oscillates at $10/\pi\,\mathrm{Hz}$ when loaded. Find the mass.</p>
      <p><strong>Solution.</strong> $k = (10)(9.8)/0.25 = 392\,\mathrm{N/m}$.</p>
      <p class="sol-step">$n = \dfrac{1}{2\pi}\sqrt{k/m} \Rightarrow m = \dfrac{k}{4\pi^2 n^2} = \dfrac{392}{4\pi^2(10/\pi)^2} = \dfrac{392}{400} = \boxed{0.98\,\mathrm{kg}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.6</span> Find SHM parameters from two data points</summary>
      <p><strong>Statement.</strong> A particle in SHM has displacement $+5\,\mathrm{cm}$ and velocity $+12\,\mathrm{cm/s}$ at some instant, and $+12\,\mathrm{cm}$, $+5\,\mathrm{cm/s}$ later. Find amplitude, $\omega$, period.</p>
      <p><strong>Solution.</strong> Use $v^2 = \omega^2(a^2 - y^2)$ twice.</p>
      <p class="sol-step"><strong>Eq1:</strong> $144 = \omega^2(a^2-25)$; <strong>Eq2:</strong> $25 = \omega^2(a^2-144)$.</p>
      <p class="sol-step"><strong>Ratio:</strong> $144/25 = (a^2-25)/(a^2-144) \Rightarrow 144a^2 - 20736 = 25a^2 - 625 \Rightarrow 119a^2 = 20111 \Rightarrow a^2 = 169 \Rightarrow a = 13\,\mathrm{cm}$.</p>
      <p class="sol-step"><strong>Then:</strong> $144 = \omega^2(169-25) = 144\omega^2 \Rightarrow \omega = 1\,\mathrm{rad/s}$, $T = 2\pi\,\mathrm{s}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.7</span> Simple pendulum energy</summary>
      <p><strong>Statement.</strong> A simple pendulum (length 100 cm) has energy $E_0$ at amplitude 4 cm. (a) If length doubled, what fraction of $E_0$? (b) If amplitude doubled, what fraction?</p>
      <p><strong>Solution.</strong> $E = \tfrac12 k a^2$ where $k = mg/L$, so $E \propto a^2/L$.</p>
      <p class="sol-step"><strong>(a):</strong> $L\to 2L$ $\Rightarrow$ $E \to E_0/2$ (half).</p>
      <p class="sol-step"><strong>(b):</strong> $a\to 2a$ $\Rightarrow$ $E \to 4E_0$ (quadrupled).</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.8</span> Composition of parallel SHMs (in phase)</summary>
      <p><strong>Statement.</strong> Two parallel SHMs of equal frequency: $y_1 = 5\sin(\omega t)$, $y_2 = 7\sin(\omega t)$. Find resultant.</p>
      <p><strong>Solution.</strong> Same phase: $A = 5 + 7 = 12$, $\phi = 0$. <span class="ans">$y = 12\sin\omega t$</span>.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.9</span> Composition of parallel SHMs (perpendicular phase)</summary>
      <p><strong>Statement.</strong> $y_1 = 4\sin(\omega t)$, $y_2 = 3\sin(\omega t + \pi/2)$. Find amplitude and phase.</p>
      <p><strong>Solution.</strong> $A = \sqrt{16+9+0} = 5$, $\tan\phi = (0+3)/(4+0) = 0.75 \Rightarrow \phi \approx 36.9^\circ$. <span class="ans">$y = 5\sin(\omega t + 36.9^\circ)$</span>.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.10</span> Lissajous frequency difference</summary>
      <p><strong>Statement.</strong> A = 250 Hz, B unknown. Circular figure appears every 5 s. Find B.</p>
      <p><strong>Solution.</strong> $|\Delta f| = 1/5 = 0.2\,\mathrm{Hz}$. $f_B = 250 \pm 0.2$, so <span class="ans">250.2 Hz or 249.8 Hz</span>.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.11</span> Critical damping</summary>
      <p><strong>Statement.</strong> A 5 kg mass on a spring ($k=2000\,\mathrm{N/m}$) is damped. What value of damping coefficient $b$ gives critical damping?</p>
      <p><strong>Solution.</strong> Critical: $\lambda = \omega_0$, i.e. $b/(2m) = \sqrt{k/m}$, so $b = 2\sqrt{km}$.</p>
      <p class="sol-step">$b = 2\sqrt{(2000)(5)} = 2(100) = \boxed{200\,\mathrm{kg/s}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.12</span> Quality factor</summary>
      <p><strong>Statement.</strong> A damped oscillator has $Q = 50$ and natural frequency $\omega_0 = 100\,\mathrm{rad/s}$. How many oscillations occur before the amplitude drops to $1/e$?</p>
      <p><strong>Solution.</strong> Amplitude decays as $e^{-\lambda t}$; reaches $1/e$ at $t = 1/\lambda$. $Q = \omega_0/(2\lambda) \Rightarrow \lambda = \omega_0/(2Q) = 1\,\mathrm{s^{-1}}$.</p>
      <p class="sol-step">Time $t_{1/e} = 1\,\mathrm{s}$. Number of oscillations $= t/(T) = t \cdot \omega_0/(2\pi) = 100/(2\pi) \approx$ <span class="ans">15.9 oscillations</span>.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.13</span> LC circuit period</summary>
      <p><strong>Statement.</strong> $L = 2\,\mathrm{mH}$, $C = 5\,\mu\mathrm{F}$. Find $T$ and $f$.</p>
      <p><strong>Solution.</strong> $T = 2\pi\sqrt{LC} = 2\pi\sqrt{2\times10^{-3} \cdot 5\times10^{-6}} = 2\pi\sqrt{10^{-8}} \approx 6.28\times10^{-4}\,\mathrm{s} = 0.628\,\mathrm{ms}$.</p>
      <p class="sol-step">$f = 1/T \approx \boxed{1592\,\mathrm{Hz}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 2.14</span> Doppler siren</summary>
      <p><strong>Statement.</strong> A police siren emits $800\,\mathrm{Hz}$. Driver moves toward the police car at $30\,\mathrm{m/s}$ (sound speed 340 m/s). What frequency does the driver hear?</p>
      <p><strong>Solution.</strong> Observer approaching stationary source: $f' = f(1 + v_o/v) = 800(1 + 30/340) = 800(1.0882) \approx$ <span class="ans">$871\,\mathrm{Hz}$</span>.</p>
    </details>
  </section>

  <nav class="nav">
    <a href="#ch1">← Prev: Mechanics</a>
    <a href="#ch3">Next: Heat &amp; Thermodynamics →</a>
  </nav>
</article>
`};
