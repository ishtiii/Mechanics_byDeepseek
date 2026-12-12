window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};
window.BOOK_CHAPTERS.ch4 = {
  id: 'ch4',
  num: '4',
  part: 'Unit IV · Thermal Radiation',
  title: 'Thermal Radiation & Master Reference',
  sections: [
    { id: 's4-1', num: '4.1', title: "Blackbody & Kirchhoff" },
    { id: 's4-2', num: '4.2', title: 'Stefan–Boltzmann & Wien' },
    { id: 's4-3', num: '4.3', title: 'Rayleigh–Jeans Catastrophe' },
    { id: 's4-4', num: '4.4', title: "Planck's Quantum Law" },
    { id: 's4-5', num: '4.5', title: 'Master Formula Sheet & Glossary' },
    { id: 's4-6', num: '4.6', title: 'End-of-Chapter Problems' }
  ],
  html: String.raw`
<article class="chapter" id="ch4">
  <p class="part">Unit IV · Saha &amp; Srivastava · Halliday &amp; Resnick (Vol. II)</p>
  <h1>4. Thermal Radiation</h1>
  <p class="bridge">Unlike conduction and convection, thermal radiation needs no material medium. Explaining the exact colour spectrum of a glowing object broke classical physics and sparked Planck's quantum revolution of 1900.</p>

  <div class="must">
    <h2 class="mh">Chapter 4 Core Blueprint (Must-Know)</h2>
    <ul>
      <li><strong>Blackbody:</strong> $a_\lambda = 1$; Kirchhoff: $e_\lambda/a_\lambda = E_\lambda(T)$.</li>
      <li><strong>Stefan–Boltzmann:</strong> $E = \sigma T^4$, $\sigma = 5.67\times 10^{-8}$; $P_{net} = e\sigma A(T^4-T_0^4)$.</li>
      <li><strong>Wien:</strong> $\lambda_m T = 2.898\times 10^{-3}\,\mathrm{m\cdot K}$.</li>
      <li><strong>Rayleigh–Jeans:</strong> $u_\lambda = 8\pi k_B T/\lambda^4$ (UV catastrophe).</li>
      <li><strong>Planck:</strong> $u_\lambda = \dfrac{8\pi hc}{\lambda^5}\dfrac{1}{e^{hc/(\lambda k_BT)} - 1}$, quantized $\varepsilon_n = nh\nu$.</li>
    </ul>
  </div>

  <section class="card" id="s4-1">
    <h2>4.1 Blackbody Radiation &amp; Kirchhoff's Law</h2>
    <p class="bridge">A perfect blackbody absorbs all incident radiation ($a_\lambda=1$). Kirchhoff showed that good absorbers are also good emitters.</p>

    <h3>Féry's Cavity</h3>
    <p>A hollow sphere blackened inside with a tiny pinhole and conical internal projection. Any entering ray is trapped by repeated reflection, so the pinhole acts as a near-ideal blackbody.</p>

    <h3>Kirchhoff's Law</h3>
    $$\frac{e_\lambda}{a_\lambda} = E_\lambda(T)$$
    <p>Universal function independent of material. Explains Fraunhofer lines: cooler chromosphere gas absorbs exactly the wavelengths it would emit when hot.</p>
  </section>

  <section class="card" id="s4-2">
    <h2>4.2 Stefan–Boltzmann &amp; Wien's Laws</h2>

    $$E = \sigma T^4, \quad \sigma = 5.67\times10^{-8}\,\mathrm{W/(m^2 K^4)}$$
    $$P_{net} = e\sigma A(T^4 - T_0^4)$$
    $$\lambda_m T = b = 2.898\times10^{-3}\,\mathrm{m\cdot K}$$

    <p>Sun: $T \approx 5778\,\mathrm{K}$, $\lambda_m \approx 500\,\mathrm{nm}$ (green-yellow). Greenhouse effect: IR re-radiated from surface is absorbed by CO$_2$/H$_2$O/CH$_4$.</p>
  </section>

  <section class="card" id="s4-3">
    <h2>4.3 Rayleigh–Jeans Law &amp; Ultraviolet Catastrophe</h2>

    <ol>
      <li>Mode density: $N(\lambda) = 8\pi/\lambda^4$.</li>
      <li>Equipartition: each mode energy $k_BT$.</li>
      <li>Result: $u_\lambda = 8\pi k_BT/\lambda^4$.</li>
    </ol>

    <div class="callout warning">
      <span class="cl">Ultraviolet Catastrophe</span>
      As $\lambda \to 0$, $u_\lambda \to \infty$. Total energy $\int_0^\infty u_\lambda\,d\lambda = \infty$. Classical physics collapses.
    </div>
  </section>

  <section class="card" id="s4-4">
    <h2>4.4 Planck's Quantum Radiation Law</h2>

    <ol>
      <li>Quantized energy: $\varepsilon_n = nh\nu$, $h = 6.626\times 10^{-34}\,\mathrm{J\cdot s}$.</li>
      <li>Boltzmann average:
      $$\langle\varepsilon\rangle = \frac{h\nu}{e^{h\nu/(k_BT)}-1}$$</li>
      <li>Result:
      $$u_\nu = \frac{8\pi h\nu^3}{c^3}\frac{1}{e^{h\nu/(k_BT)}-1}, \quad u_\lambda = \frac{8\pi hc}{\lambda^5}\frac{1}{e^{hc/(\lambda k_BT)}-1}$$</li>
    </ol>

    <p><strong>Limits:</strong></p>
    <ul>
      <li>Long $\lambda$: recovers Rayleigh–Jeans.</li>
      <li>Short $\lambda$: recovers Wien exponential.</li>
      <li>Integrated: $\int_0^\infty u_\lambda\,d\lambda = aT^4$ with $a = 4\sigma/c$.</li>
    </ul>

    <div class="widget" id="sim-blackbody">
      <div class="widget-head"><h3 class="widget-title">Blackbody Spectrum Explorer</h3><span class="widget-tag">Planck vs Rayleigh–Jeans</span></div>
      <canvas width="620" height="260"></canvas>
      <div class="widget-controls">
        <label>Temperature T (K) <input type="range" data-p="temperature" min="1000" max="10000" step="100" value="5800"></label>
        <div class="readout">
          <span>T = <strong data-out="temperature">5800</strong> K</span>
          <span>Peak λ = <strong data-out="peak">500</strong> nm</span>
        </div>
      </div>
    </div>

    <p><strong>CMB:</strong> $T = 2.725\,\mathrm{K}$, $\lambda_m \approx 1.06\,\mathrm{mm}$ (microwave).</p>
  </section>

  <section class="card" id="s4-5">
    <h2>4.5 Master Formula Sheet &amp; Glossary</h2>

    <h3>Mechanics</h3>
    <div class="tw"><table>
      <thead><tr><th>Quantity</th><th>Formula</th></tr></thead>
      <tbody>
        <tr><td>Projectile range</td><td>$R = v_0^2\sin 2\theta_0/g$</td></tr>
        <tr><td>Newton II</td><td>$\vec{F} = m\vec{a}$</td></tr>
        <tr><td>Work–energy</td><td>$W = \Delta K$</td></tr>
        <tr><td>Orbital speed</td><td>$v = \sqrt{GM/r}$</td></tr>
        <tr><td>Kepler III</td><td>$T^2 = 4\pi^2 a^3/(GM)$</td></tr>
      </tbody>
    </table></div>

    <h3>Waves &amp; Vibrations</h3>
    <div class="tw"><table>
      <thead><tr><th>Quantity</th><th>Formula</th></tr></thead>
      <tbody>
        <tr><td>SHM</td><td>$x = a\sin(\omega t+\phi)$; $\omega = \sqrt{k/m}$</td></tr>
        <tr><td>Energy</td><td>$E = \tfrac12 k a^2$</td></tr>
        <tr><td>Damping</td><td>$Q = \omega_0/(2\lambda)$</td></tr>
        <tr><td>String wave</td><td>$v = \sqrt{T/\mu}$</td></tr>
        <tr><td>Standing wave</td><td>$f_n = nv/(2L)$</td></tr>
        <tr><td>Beats</td><td>$|f_1-f_2|$</td></tr>
      </tbody>
    </table></div>

    <h3>Thermodynamics</h3>
    <div class="tw"><table>
      <thead><tr><th>Quantity</th><th>Formula</th></tr></thead>
      <tbody>
        <tr><td>Ideal gas</td><td>$PV = nRT$</td></tr>
        <tr><td>$v_{rms}$</td><td>$\sqrt{3k_BT/m}$</td></tr>
        <tr><td>First law</td><td>$dQ = dU + P\,dV$</td></tr>
        <tr><td>Adiabatic</td><td>$PV^\gamma = $ const</td></tr>
        <tr><td>Carnot</td><td>$\eta = 1 - T_2/T_1$</td></tr>
        <tr><td>Entropy</td><td>$dS = \delta Q_{rev}/T$</td></tr>
      </tbody>
    </table></div>

    <h3>Thermal Radiation</h3>
    <div class="tw"><table>
      <thead><tr><th>Law</th><th>Formula</th></tr></thead>
      <tbody>
        <tr><td>Kirchhoff</td><td>$e_\lambda/a_\lambda = E_\lambda(T)$</td></tr>
        <tr><td>Stefan–Boltzmann</td><td>$E = \sigma T^4$</td></tr>
        <tr><td>Wien</td><td>$\lambda_m T = 2.898\times 10^{-3}$</td></tr>
        <tr><td>Rayleigh–Jeans</td><td>$u_\lambda = 8\pi k_BT/\lambda^4$</td></tr>
        <tr><td>Planck</td><td>$u_\lambda = \dfrac{8\pi hc}{\lambda^5}\dfrac{1}{e^{hc/(\lambda k_BT)}-1}$</td></tr>
      </tbody>
    </table></div>

    <h3>Glossary (A–Z)</h3>
    <div class="tw"><table>
      <thead><tr><th>Term</th><th>Definition</th></tr></thead>
      <tbody>
        <tr><td>Blackbody</td><td>Perfect absorber/emitter</td></tr>
        <tr><td>Carnot cycle</td><td>Optimal reversible engine</td></tr>
        <tr><td>Central force</td><td>$\vec{F} = f(r)\hat r$</td></tr>
        <tr><td>Doppler</td><td>Frequency shift from motion</td></tr>
        <tr><td>Entropy</td><td>Disorder; $\Delta S \ge 0$ isolated</td></tr>
        <tr><td>Equipartition</td><td>$\tfrac12 k_BT$ per quadratic DOF</td></tr>
        <tr><td>Escape velocity</td><td>$\sqrt{2GM/R}$</td></tr>
        <tr><td>First law</td><td>$\delta Q = dU + P\,dV$</td></tr>
        <tr><td>Fourier</td><td>Periodic → harmonics</td></tr>
        <tr><td>Kirchhoff</td><td>Good absorber = good emitter</td></tr>
        <tr><td>Kepler</td><td>Ellipse, equal areas, $T^2\propto a^3$</td></tr>
        <tr><td>Lissajous</td><td>Perpendicular SHM path</td></tr>
        <tr><td>Mean free path</td><td>$k_BT/(\sqrt2\pi d^2 P)$</td></tr>
        <tr><td>Planck constant</td><td>$h = 6.626\times 10^{-34}$</td></tr>
        <tr><td>Q factor</td><td>$\omega_0/(2\lambda)$</td></tr>
        <tr><td>Resonance</td><td>Max response near natural freq</td></tr>
        <tr><td>Second law</td><td>$\Delta S_{\text{univ}} \ge 0$</td></tr>
        <tr><td>Stefan–Boltzmann</td><td>$E = \sigma T^4$</td></tr>
        <tr><td>Triple point</td><td>273.16 K for water</td></tr>
        <tr><td>Ultraviolet catastrophe</td><td>Classical ∞ in UV</td></tr>
        <tr><td>Wien</td><td>$\lambda_m T$ = const</td></tr>
      </tbody>
    </table></div>
  </section>

  <!-- §4.6 PROBLEMS -->
  <section class="card" id="s4-6">
    <h2>4.6 End-of-Chapter Problems</h2>

    <details class="prob">
      <summary><span class="prob-label">Problem 4.1</span> Solar power received</summary>
      <p><strong>Statement.</strong> The Sun's surface $T = 5778\,\mathrm{K}$, radius $R_\odot = 6.96\times 10^8\,\mathrm{m}$. Find the total power radiated (treat as blackbody).</p>
      <p><strong>Solution.</strong> $A = 4\pi R^2 = 4\pi(6.96\times10^8)^2 \approx 6.09\times10^{18}\,\mathrm{m^2}$.</p>
      <p class="sol-step">$P = \sigma A T^4 = (5.67\times10^{-8})(6.09\times10^{18})(5778)^4 \approx \boxed{3.85\times10^{26}\,\mathrm{W}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 4.2</span> Wien's law for the Sun</summary>
      <p><strong>Statement.</strong> Find the peak emission wavelength for the Sun at 5778 K.</p>
      <p><strong>Solution.</strong> $\lambda_m = b/T = 2.898\times 10^{-3}/5778 \approx 5.02\times 10^{-7}\,\mathrm{m} = \boxed{502\,\mathrm{nm}}$ (green).</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 4.3</span> Human body radiation</summary>
      <p><strong>Statement.</strong> A person ($A = 1.8\,\mathrm{m^2}$, $T = 310\,\mathrm{K}$, $\varepsilon = 0.97$) radiates into 293 K surroundings. Net power?</p>
      <p><strong>Solution.</strong> $P_{net} = e\sigma A(T^4 - T_0^4)$.</p>
      <p class="sol-step">$T^4 = 9.24\times10^9$; $T_0^4 = 7.37\times10^9$; difference $= 1.87\times10^9$.</p>
      <p class="sol-step">$P = 0.97(5.67\times10^{-8})(1.8)(1.87\times10^9) \approx \boxed{185\,\mathrm{W}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 4.4</span> Compare Rayleigh–Jeans to Planck</summary>
      <p><strong>Statement.</strong> At what wavelength does Rayleigh–Jeans agree with Planck within 10% for $T = 300\,\mathrm{K}$?</p>
      <p><strong>Solution.</strong> Agreement when $hc/(\lambda k_BT) \ll 1$. For 10% accuracy, need $x = hc/(\lambda k_BT) \approx 0.2$.</p>
      <p class="sol-step">$\lambda \approx hc/(0.2\,k_BT) = (6.63\times10^{-34})(3\times10^8)/(0.2 \times 1.38\times10^{-23} \times 300) \approx \boxed{240\,\mu\mathrm{m}}$ (far infrared).</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 4.5</span> Stefan–Boltzmann ratio</summary>
      <p><strong>Statement.</strong> A star's surface temperature doubles. By what factor does its radiant power change?</p>
      <p><strong>Solution.</strong> $P \propto T^4$, so $P_{new}/P_{old} = 2^4 = \boxed{16\times}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 4.6</span> Photon energy</summary>
      <p><strong>Statement.</strong> Find the energy of a photon with $\lambda = 500\,\mathrm{nm}$ (green).</p>
      <p><strong>Solution.</strong> $E = hc/\lambda = (6.626\times10^{-34})(3\times10^8)/(500\times10^{-9}) \approx \boxed{3.98\times10^{-19}\,\mathrm{J}} \approx 2.48\,\mathrm{eV}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 4.7</span> Wien's law and redshift</summary>
      <p><strong>Statement.</strong> A galaxy is observed with peak emission at $\lambda_m = 900\,\mathrm{nm}$. Assuming blackbody $T$ typical of a star but redshifted by factor $z=1.5$, what is the intrinsic $T$?</p>
      <p><strong>Solution.</strong> Rest-frame $\lambda_{rest} = \lambda_{obs}/(1+z) = 900/2.5 = 360\,\mathrm{nm}$.</p>
      <p class="sol-step">$T = b/\lambda = 2.898\times10^{-3}/3.6\times10^{-7} \approx \boxed{8050\,\mathrm{K}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 4.8</span> Planck peak position</summary>
      <p><strong>Statement.</strong> Differentiate Planck's $u_\lambda$ and show the maximum is at $\lambda_m T = hc/(4.965 k_B) \approx 2.898\times10^{-3}\,\mathrm{m\cdot K}$.</p>
      <p><strong>Solution.</strong> Set $x = hc/(\lambda k_BT)$. Then $\lambda_m T = hc/(k_B x^*)$ where $x^*$ solves $5(1-e^{-x}) = x$.</p>
      <p class="sol-step">Numerical solution: $x^* \approx 4.965$. So $\lambda_m T = (6.626\times10^{-34})(3\times10^8)/(4.965 \times 1.381\times10^{-23}) \approx \boxed{2.898\times10^{-3}\,\mathrm{m\cdot K}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 4.9</span> Total energy density</summary>
      <p><strong>Statement.</strong> Integrate Planck's law and show $u = aT^4$ with $a = 4\sigma/c$.</p>
      <p><strong>Solution.</strong> Substitute $x = hc/(\lambda k_BT)$, $d\lambda = -hc/(k_BT x^2)\,dx$:</p>
      $$u = \frac{8\pi (k_BT)^4}{(hc)^3}\int_0^\infty \frac{x^3}{e^x-1}dx = \frac{8\pi^5 (k_BT)^4}{15(hc)^3}$$
      <p class="sol-step">Using $\int_0^\infty x^3/(e^x-1)dx = \pi^4/15$, gives $u = aT^4$ with $a = 8\pi^5 k_B^4/(15 h^3 c^3) = 7.56\times10^{-16}\,\mathrm{J/(m^3 K^4)}$.</p>
      <p class="sol-step">Also $\sigma = ac/4 = \boxed{5.67\times10^{-8}\,\mathrm{W/(m^2 K^4)}}$ ✓</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 4.10</span> CMB peak</summary>
      <p><strong>Statement.</strong> The CMB blackbody temperature is 2.725 K. Find (a) peak wavelength; (b) peak frequency (assume $\nu_m \approx c/\lambda_m$ approximately, though exact is 160.2 GHz).</p>
      <p><strong>Solution.</strong></p>
      <p class="sol-step"><strong>(a):</strong> $\lambda_m = b/T = 2.898\times10^{-3}/2.725 \approx \boxed{1.06\,\mathrm{mm}}$.</p>
      <p class="sol-step"><strong>(b):</strong> $\nu \approx c/\lambda_m = 3\times10^8/1.06\times10^{-3} \approx 2.83\times10^{11}\,\mathrm{Hz} = 283\,\mathrm{GHz}$. (Exact Planck peak is $160.2\,\mathrm{GHz}$ due to the $\nu^3$-vs-$\lambda^5$ Jacobian shift.)</p>
    </details>
  </section>

  <nav class="nav">
    <a href="#ch3">← Prev: Heat</a>
    <a href="#ch0">↺ Title Page</a>
  </nav>
</article>
`};
