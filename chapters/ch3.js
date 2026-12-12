window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};
window.BOOK_CHAPTERS.ch3 = {
  id: 'ch3',
  num: '3',
  part: 'Unit III · Heat & Thermodynamics',
  title: 'Heat & Thermodynamics',
  sections: [
    { id: 's3-1', num: '3.1', title: 'Thermometry & Thermal Expansion' },
    { id: 's3-2', num: '3.2', title: 'Kinetic Theory of Gases' },
    { id: 's3-3', num: '3.3', title: 'Zeroth & First Laws' },
    { id: 's3-4', num: '3.4', title: 'Second Law & Carnot Cycle' },
    { id: 's3-5', num: '3.5', title: 'Entropy & Irreversibility' },
    { id: 's3-6', num: '3.6', title: 'End-of-Chapter Problems' }
  ],
  html: String.raw`
<article class="chapter" id="ch3">
  <p class="part">Unit III · Saha &amp; Srivastava · Halliday &amp; Resnick</p>
  <h1>3. Heat and Thermodynamics</h1>
  <p class="bridge">Thermodynamics studies heat and work from two complementary angles: the <em>microscopic</em> view (Kinetic Theory) and the <em>macroscopic</em> view (Laws of Thermodynamics).</p>

  <div class="must">
    <h2 class="mh">Chapter 3 Core Blueprint (Must-Know)</h2>
    <ul>
      <li><strong>Triple point:</strong> $T_{tr} = 273.16\,\mathrm{K}$; ideal-gas scale $T = 273.16\lim_{P_{tr}\to 0}(P/P_{tr})$.</li>
      <li><strong>Kinetic theory:</strong> $P = \tfrac13\rho v_{\text{rms}}^2$; $\langle\varepsilon_{tr}\rangle = \tfrac32 k_B T$; $v_p:\bar{v}:v_{rms} = \sqrt2:\sqrt{8/\pi}:\sqrt3$.</li>
      <li><strong>Specific heats:</strong> $C_V = \tfrac{f}{2}R$; $C_P = C_V + R$; $\gamma = 1 + 2/f$.</li>
      <li><strong>First Law:</strong> $dQ = dU + P\,dV$; $U$ state function; $Q, W$ path-dependent.</li>
      <li><strong>Second Law:</strong> $\eta_{\text{Carnot}} = 1 - T_2/T_1$; $\oint dQ/T \le 0$; $\Delta S \ge 0$ isolated.</li>
    </ul>
  </div>

  <section class="card" id="s3-1">
    <h2>3.1 Thermometry &amp; Thermal Expansion</h2>
    <p class="bridge">Temperature is defined through thermal equilibrium. Fixed points anchor this abstract notion to reproducible states.</p>

    $$T = 273.16 \lim_{P_{tr}\to 0}\left(\frac{P}{P_{tr}}\right)\mathrm{K}, \quad T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273.15$$

    <h3>Thermometers</h3>
    <div class="tw"><table>
      <thead><tr><th>Type</th><th>Property</th><th>Relation</th></tr></thead>
      <tbody>
        <tr><td>Gas</td><td>$P$ at fixed $V$</td><td>Primary standard</td></tr>
        <tr><td>PRT</td><td>$R$</td><td>$R_t = R_0(1+\alpha t+\beta t^2)$</td></tr>
        <tr><td>Thermocouple</td><td>EMF $\mathcal{E}$</td><td>$\mathcal{E} = at+bt^2$</td></tr>
        <tr><td>Pyrometer</td><td>Radiance</td><td>Non-contact, $>800^\circ\mathrm{C}$</td></tr>
      </tbody>
    </table></div>

    <h3>Thermal Expansion</h3>
    $$L = L_0(1+\alpha\Delta T), \quad A = A_0(1+\beta\Delta T), \quad V = V_0(1+\gamma\Delta T)$$
    <p>Isotropic: $\beta\approx 2\alpha$, $\gamma\approx 3\alpha$.</p>

    <h3>Calorimetry &amp; Conduction</h3>
    $$Q = mc\Delta T, \quad Q = mL, \quad \frac{dQ}{dt} = kA\frac{T_1-T_2}{L}$$
  </section>

  <section class="card" id="s3-2">
    <h2>3.2 Kinetic Theory of Gases</h2>

    $$P = \frac13\rho v_{\text{rms}}^2 = \frac{2}{3}\frac{N}{V}\langle\varepsilon_{tr}\rangle$$
    $$\langle\varepsilon_{tr}\rangle = \tfrac32 k_B T, \quad v_{\text{rms}} = \sqrt{3k_BT/m} = \sqrt{3RT/M}$$

    <h3>Maxwell–Boltzmann</h3>
    $$f(v) = 4\pi\left(\frac{m}{2\pi k_BT}\right)^{3/2}v^2 e^{-mv^2/(2k_BT)}$$
    $$v_p = \sqrt{2k_BT/m}, \quad \bar v = \sqrt{8k_BT/(\pi m)}, \quad v_{\text{rms}} = \sqrt{3k_BT/m}$$

    <h3>Degrees of Freedom</h3>
    <div class="tw"><table>
      <thead><tr><th>Gas</th><th>$f$</th><th>$C_V$</th><th>$C_P$</th><th>$\gamma$</th></tr></thead>
      <tbody>
        <tr><td>Monatomic</td><td>3</td><td>$\tfrac32 R$</td><td>$\tfrac52 R$</td><td>$5/3 \approx 1.67$</td></tr>
        <tr><td>Diatomic</td><td>5</td><td>$\tfrac52 R$</td><td>$\tfrac72 R$</td><td>$7/5 = 1.40$</td></tr>
        <tr><td>Polyatomic</td><td>6</td><td>$3R$</td><td>$4R$</td><td>$4/3 \approx 1.33$</td></tr>
      </tbody>
    </table></div>

    <h3>Mean Free Path</h3>
    $$\lambda = \frac{k_BT}{\sqrt2\pi d^2 P}$$

    <div class="sidenote">
      <span class="ext-badge">Extension</span>
      Transport: $\eta = \tfrac13\rho\bar v\lambda$; $K = \tfrac13\rho c_v\bar v\lambda$; $D = \tfrac13\bar v\lambda$. Both $\eta$ and $K$ of ideal gas are pressure-independent.
    </div>
  </section>

  <section class="card" id="s3-3">
    <h2>3.3 Zeroth &amp; First Laws of Thermodynamics</h2>

    <h3>First Law</h3>
    $$\delta Q = dU + P\,dV$$
    <ul>
      <li>$U$ state function; $dU = nC_V dT$ for ideal gas.</li>
      <li>Mayer's relation: $C_P - C_V = R$.</li>
      <li>Enthalpy: $H = U + PV$; at const $P$, $\Delta H = Q_P$.</li>
    </ul>

    <h3>Four Standard Processes</h3>
    <div class="tw"><table>
      <thead><tr><th>Process</th><th>Condition</th><th>$\Delta U$</th><th>$W$</th><th>$Q$</th></tr></thead>
      <tbody>
        <tr><td>Isochoric</td><td>$V$ const</td><td>$nC_V\Delta T$</td><td>0</td><td>$nC_V\Delta T$</td></tr>
        <tr><td>Isobaric</td><td>$P$ const</td><td>$nC_V\Delta T$</td><td>$nR\Delta T$</td><td>$nC_P\Delta T$</td></tr>
        <tr><td>Isothermal</td><td>$T$ const</td><td>0</td><td>$nRT\ln(V_2/V_1)$</td><td>$=W$</td></tr>
        <tr><td>Adiabatic</td><td>$Q=0$</td><td>$nC_V\Delta T$</td><td>$-\Delta U$</td><td>0</td></tr>
      </tbody>
    </table></div>
  </section>

  <section class="card" id="s3-4">
    <h2>3.4 Second Law &amp; Carnot Cycle</h2>

    <h3>Carnot Cycle</h3>
    <p>Four reversible steps between $T_1$ (hot) and $T_2$ (cold): isothermal expansion at $T_1$, adiabatic expansion $T_1\to T_2$, isothermal compression at $T_2$, adiabatic compression $T_2\to T_1$.</p>

    $$\eta = 1 - \frac{T_2}{T_1}, \quad \text{COP}_{ref} = \frac{T_2}{T_1-T_2}$$

    <div class="widget" id="sim-carnot">
      <div class="widget-head"><h3 class="widget-title">Carnot Engine Simulator</h3><span class="widget-tag">Adjust temperatures</span></div>
      <canvas width="620" height="260"></canvas>
      <div class="widget-controls">
        <label>Hot $T_1$ (K) <input type="range" data-p="t1" min="400" max="1200" step="20" value="600"></label>
        <label>Cold $T_2$ (K) <input type="range" data-p="t2" min="100" max="500" step="20" value="300"></label>
        <div class="readout">
          <span>$T_1$ = <strong data-out="t1">600</strong> K</span>
          <span>$T_2$ = <strong data-out="t2">300</strong> K</span>
          <span>η = <strong data-out="eff">50.0%</strong></span>
        </div>
      </div>
    </div>
  </section>

  <section class="card" id="s3-5">
    <h2>3.5 Entropy &amp; Irreversibility</h2>

    $$dS = \frac{\delta Q_{\text{rev}}}{T}, \quad \Delta S_{\text{univ}} \ge 0$$

    <h3>Entropy Formulas</h3>
    <div class="tw"><table>
      <thead><tr><th>Process</th><th>$\Delta S$</th></tr></thead>
      <tbody>
        <tr><td>Phase change at $T$</td><td>$\pm mL/T$</td></tr>
        <tr><td>Heating solid/liquid</td><td>$mc\ln(T_2/T_1)$</td></tr>
        <tr><td>Ideal gas</td><td>$nC_V\ln(T_2/T_1) + nR\ln(V_2/V_1)$</td></tr>
        <tr><td>Free expansion</td><td>$nR\ln(V_2/V_1)>0$</td></tr>
      </tbody>
    </table></div>

    <p>Boltzmann: $S = k_B\ln\Omega$.</p>

    <div class="sidenote">
      <span class="ext-badge">Extension</span>
      Maxwell's relations: $(\partial S/\partial V)_T = (\partial P/\partial T)_V$ and $(\partial S/\partial P)_T = -(\partial V/\partial T)_P$.
    </div>
  </section>

  <!-- §3.6 PROBLEMS -->
  <section class="card" id="s3-6">
    <h2>3.6 End-of-Chapter Problems</h2>

    <details class="prob">
      <summary><span class="prob-label">Problem 3.1</span> Ideal gas pressure</summary>
      <p><strong>Statement.</strong> $2\,\mathrm{mol}$ of ideal gas occupies $10\,\mathrm{L}$ at $300\,\mathrm{K}$. Find $P$.</p>
      <p><strong>Solution.</strong> $P = nRT/V = 2(8.314)(300)/0.010 = \boxed{4.99\times10^5\,\mathrm{Pa}}$ (about 4.9 atm).</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 3.2</span> RMS speed</summary>
      <p><strong>Statement.</strong> Find $v_{\text{rms}}$ of O$_2$ molecules at $300\,\mathrm{K}$.</p>
      <p><strong>Solution.</strong> $M = 0.032\,\mathrm{kg/mol}$; $v_{rms} = \sqrt{3RT/M} = \sqrt{3(8.314)(300)/0.032} \approx \sqrt{2.34\times10^5} \approx \boxed{484\,\mathrm{m/s}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 3.3</span> Isothermal work</summary>
      <p><strong>Statement.</strong> $1\,\mathrm{mol}$ of ideal gas isothermally expands from $1\,\mathrm{L}$ to $10\,\mathrm{L}$ at $300\,\mathrm{K}$. Find $W$.</p>
      <p><strong>Solution.</strong> $W = nRT\ln(V_2/V_1) = (1)(8.314)(300)\ln(10) \approx 2494 \times 2.303 \approx \boxed{5743\,\mathrm{J}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 3.4</span> Adiabatic expansion</summary>
      <p><strong>Statement.</strong> Monatomic gas at $300\,\mathrm{K}$ and $1\,\mathrm{atm}$ is adiabatically compressed to 1/8 of its volume. Find final temperature.</p>
      <p><strong>Solution.</strong> Adiabatic: $TV^{\gamma-1} = $ const. Monatomic $\gamma = 5/3$, so $\gamma-1 = 2/3$.</p>
      <p class="sol-step">$T_2 = T_1(V_1/V_2)^{2/3} = 300(8)^{2/3} = 300(4) = \boxed{1200\,\mathrm{K}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 3.5</span> Carnot efficiency</summary>
      <p><strong>Statement.</strong> A Carnot engine operates between $500\,\mathrm{K}$ and $300\,\mathrm{K}$. Find its efficiency and work per 1000 J heat input.</p>
      <p><strong>Solution.</strong> $\eta = 1 - 300/500 = \boxed{0.40}$ (40%).</p>
      <p class="sol-step">$W = \eta Q_1 = 0.4(1000) = \boxed{400\,\mathrm{J}}$, with $Q_2 = 600\,\mathrm{J}$ rejected.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 3.6</span> Entropy of melting</summary>
      <p><strong>Statement.</strong> $100\,\mathrm{g}$ of ice at $0\,^\circ\mathrm{C}$ melts into water at $0\,^\circ\mathrm{C}$ ($L_f = 3.34\times 10^5\,\mathrm{J/kg}$). Find $\Delta S$.</p>
      <p><strong>Solution.</strong> $\Delta S = mL_f/T = (0.1)(3.34\times10^5)/273 = \boxed{+122\,\mathrm{J/K}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 3.7</span> Mixing water</summary>
      <p><strong>Statement.</strong> $200\,\mathrm{g}$ of water at $90\,^\circ\mathrm{C}$ is mixed with $300\,\mathrm{g}$ at $20\,^\circ\mathrm{C}$. Find final temperature.</p>
      <p><strong>Solution.</strong> $m_1 c(T_{hot} - T_f) = m_2 c(T_f - T_{cold})$.</p>
      <p class="sol-step">$200(90 - T) = 300(T - 20) \Rightarrow 18000 - 200T = 300T - 6000 \Rightarrow 500T = 24000 \Rightarrow T = \boxed{48\,^\circ\mathrm{C}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 3.8</span> Mean free path</summary>
      <p><strong>Statement.</strong> N$_2$ at $300\,\mathrm{K}$, $1\,\mathrm{atm}$ ($d \approx 3.7\times10^{-10}\,\mathrm{m}$). Find $\lambda$.</p>
      <p><strong>Solution.</strong> $n = P/(k_BT) = 101325/(1.38\times10^{-23} \times 300) \approx 2.45\times10^{25}\,\mathrm{m^{-3}}$.</p>
      <p class="sol-step">$\lambda = 1/(\sqrt2 \pi nd^2) = 1/(1.414 \times 3.1416 \times 2.45\times10^{25} \times 1.37\times10^{-19}) \approx \boxed{6.7\times10^{-8}\,\mathrm{m}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 3.9</span> Heat conduction through a rod</summary>
      <p><strong>Statement.</strong> A copper rod ($k = 400\,\mathrm{W/(m\cdot K)}$) is 1 m long, 4 cm$^2$ in cross-section, ends at 100°C and 0°C. Find heat flow rate.</p>
      <p><strong>Solution.</strong> $P = kA\Delta T/L = 400 \times 4\times10^{-4} \times 100/1 = \boxed{16\,\mathrm{W}}$.</p>
    </details>

    <details class="prob">
      <summary><span class="prob-label">Problem 3.10</span> Free expansion entropy</summary>
      <p><strong>Statement.</strong> $1\,\mathrm{mol}$ of ideal gas expands from $V$ to $3V$ into vacuum (adiabatic, insulated). Find $\Delta S$.</p>
      <p><strong>Solution.</strong> Temperature unchanged (free expansion). Use reversible isothermal path:</p>
      <p class="sol-step">$\Delta S = nR\ln(V_2/V_1) = (1)(8.314)\ln 3 \approx \boxed{9.13\,\mathrm{J/K}}$.</p>
      <p class="sanity"><strong>Note:</strong> $Q = 0$ but process is irreversible, so $\Delta S > 0$ overall. Universe entropy increases.</p>
    </details>
  </section>

  <nav class="nav">
    <a href="#ch2">← Prev: Waves</a>
    <a href="#ch4">Next: Thermal Radiation →</a>
  </nav>
</article>
`};
