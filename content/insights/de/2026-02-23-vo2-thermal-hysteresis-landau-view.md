---
layout: post
title: |
  Thermische Hysterese in VO₂ aus Sicht der Landau-Theorie
math: true
---

<div class="post-date">23. Februar 2026</div>

  <p>Bei VO₂ geht der Metall-Isolator-Übergang (MIT) nahe Raumtemperatur mit einer Strukturumwandlung zwischen der monoklinen Phase M1 und der Rutilphase R einher. Beim Aufheizen liegt die Übergangstemperatur höher als beim Abkühlen. Wie diese <strong>thermische Hysterese</strong> entsteht und weshalb eine <strong>Dotierung mit Metallen</strong> wie W, Mo, Nb oder Ru die Hysteresebreite häufig verringert, lässt sich anhand der <strong>freien Energie nach Landau</strong> erklären.</p>

  <hr>

  <h3>1. Freie Energie nach Landau für einen Phasenübergang erster Ordnung</h3>
  <p>Die beiden Phasen lassen sich durch einen Ordnungsparameter <strong>\(\eta\)</strong> unterscheiden. Je nach Fragestellung beschreibt \(\eta\) die Stärke der symmetriebrechenden Gitterverzerrung, etwa die Amplitude der V–V-Dimerisierung, oder erfasst die Kopplung von elektronischer und struktureller Ordnung. Die einfachste Landau-Entwicklung, die einen <strong>Übergang erster Ordnung</strong> beschreibt, lautet</p>
  <div class="formula-block">
    \[ F(\eta, T) = a(T)\eta^2 + b\eta^4 + c\eta^6, \quad c>0, \quad a(T) = \alpha (T - T_0). \]
  </div>
  <ul>
    <li>Für <strong>b > 0</strong> tritt typischerweise ein <strong>Übergang zweiter Ordnung</strong> auf. Das Minimum verschiebt sich kontinuierlich von \(\eta = 0\) zu \(\eta \neq 0\). Zwischen den Phasen besteht <strong>keine intrinsische Barriere</strong>.</li>
    <li>Für <strong>b < 0</strong> und <strong>c > 0</strong> kann die freie Energie <strong>zwei konkurrierende Minima</strong> bei \(\eta = 0\) und \(\eta \neq 0\) ausbilden, die durch eine <strong>Energiebarriere</strong> getrennt sind. Dies ist das wesentliche Merkmal eines <strong>Übergangs erster Ordnung</strong>.</li>
  </ul>
  <p>Die Bedingung für einen stationären Punkt lautet</p>
  <div class="formula-block">
    \[ \frac{\partial F}{\partial \eta} = 2\eta\left(a + 2b\eta^2 + 3c\eta^4\right) = 0. \]
  </div>
  <p>Eine Lösung ist somit \(\eta = 0\). Mit der Substitution \(x=\eta^2 \ge 0\) gilt für die übrigen Lösungen</p>
  <div class="formula-block">
    \[ a + 2bx + 3cx^2 = 0. \]
  </div>

  <hr>

  <h3>2. Wie entsteht die Hysterese?</h3>
  <p>Entscheidend ist, wie sich die Minima der freien Energie mit der Temperatur verändern.</p>
  <ol>
    <li><strong>In einem bestimmten Temperaturbereich sind beide Phasen lokal stabil.</strong> Das System kann in einem <strong>lokalen Minimum</strong> verbleiben, selbst wenn die andere Phase bereits energetisch günstiger ist. Die ursprüngliche Phase ist dann metastabil.</li>
    <li><strong>Eine endliche Energiebarriere trennt die Minima.</strong> Um die Phase zu wechseln, muss das System diese Barriere überwinden, etwa durch Keimbildung. Die Umwandlung kann sich daher über die Temperatur hinaus verzögern, bei der beide Phasen im Gleichgewicht koexistieren.</li>
    <li><strong>An den Stabilitätsgrenzen (Spinodalen) verschwinden die jeweiligen Minima.</strong> Beim Aufheizen kann die Tieftemperaturphase bis zu ihrer Stabilitätsgrenze überhitzt werden. Umgekehrt kann die Hochtemperaturphase beim Abkühlen bis zu ihrer Stabilitätsgrenze unterkühlt werden.</li>
  </ol>
  <p>An einer Stabilitätsgrenze gelten gleichzeitig die beiden Bedingungen</p>
  <div class="formula-block">
    \[ \frac{\partial F}{\partial \eta}=0, \qquad \frac{\partial^2 F}{\partial \eta^2}=0. \]
  </div>
  <p>Für den Zweig mit nicht verschwindendem Ordnungsparameter liegt der Spinodalpunkt bei</p>
  <div class="formula-block">
    \[ \eta_{\mathrm{sp}}^{2} = -\frac{b}{3c} \quad (b<0), \qquad a_{\uparrow} = \frac{b^{2}}{3c}. \]
  </div>
  <p>Für den Zweig \(\eta = 0\) erhält man die Stabilitätsgrenze aus</p>
  <div class="formula-block">
    \[ \left.\frac{\partial^2 F}{\partial \eta^2}\right|_{\eta=0} = 2a, \quad \Rightarrow \quad a_{\downarrow}=0. \]
  </div>
  <p>Mit \(a(T)=\alpha(T-T_0)\) ergeben sich die zugehörigen Temperaturen</p>
  <div class="formula-block">
    \[ T_{\uparrow} = T_0 + \frac{b^2}{3\alpha c}, \qquad T_{\downarrow} = T_0. \]
  </div>
  <p>Die <strong>maximale intrinsische Hysteresebreite</strong> beträgt somit</p>
  <div class="formula-block">
    \[ \Delta T_{\mathrm{spin}} = T_{\uparrow}-T_{\downarrow} = \frac{b^2}{3\alpha c}. \]
  </div>
  <p>Je ausgeprägter der <strong>Charakter des Übergangs erster Ordnung</strong> ist, desto breiter ist die Hysterese. Ist \(|b|\) im Verhältnis zu \(c\) groß, so ist die Energiebarriere hoch und der Temperaturbereich, in dem metastabile Zustände bestehen können, entsprechend breit.</p>

  <hr>

  <h3>3. Warum verringert eine Dotierung mit Metallen häufig die Hysteresebreite?</h3>
  <p>Experimente zeigen, dass eine Dotierung mit Metallen häufig sowohl die Übergangstemperatur als auch die Hysteresebreite verringert. Dazu können zwei Mechanismen beitragen. Die Dotierung kann die <strong>freie Energie der Phasen</strong> verändern und zugleich die <strong>Keimbildung und die Bewegung der Domänenwände</strong> erleichtern.</p>

  <h4>3.1 Thermodynamik – Einfluss auf die Energiebarriere</h4>
  <p>Die Dotierung verändert die Landau-Koeffizienten. Mit den so renormierten Koeffizienten ergibt sich für die Hysteresebreite in Abhängigkeit von der Dotierstoffkonzentration</p>
  <div class="formula-block">
    \[ \Delta T_{\mathrm{spin}}(x) \propto \frac{b_{\mathrm{eff}}(x)^2}{\alpha_{\mathrm{eff}}(x)\,c_{\mathrm{eff}}(x)}. \]
  </div>
  <p>Bei dotierten Proben ist der <strong>Charakter des Übergangs erster Ordnung</strong> häufig schwächer ausgeprägt. Im Modell entspricht das einer Abnahme von \(|b_{\mathrm{eff}}|\), einer Zunahme von \(c_{\mathrm{eff}}\) oder beidem. In allen drei Fällen nehmen die Hysteresebreite \(\Delta T\) und die Höhe der Energiebarriere ab.</p>

  <h4>3.2 Kinetik – erleichterte Keimbildung</h4>
  <p>Auch wenn das Landau-Modell weiterhin metastabile Zustände zulässt, bestimmen Keimbildung und Domänenwachstum maßgeblich, bei welchen Temperaturen der Phasenübergang <em>im Experiment</em> stattfindet. Die Dotierung mit Metallen schafft häufig zusätzliche <strong>Zentren für die heterogene Keimbildung</strong>. Sie kann zudem die elastische Fehlanpassung verringern und so die <strong>Bewegung der Domänenwände</strong> erleichtern.</p>

  <hr>

  <h3>4. Schlussfolgerungen</h3>
  <ul>
    <li>Die <strong>Hysterese in VO₂</strong> lässt sich mit dem Landau-Modell für einen Übergang erster Ordnung erklären. Die freie Energie weist <strong>zwei Minima auf, die durch eine Barriere getrennt sind</strong>.</li>
    <li>Im einfachsten Landau-Modell gilt für die intrinsische Hysteresebreite \(\Delta T \sim \frac{b^2}{\alpha c}\).</li>
    <li>Eine <strong>Dotierung mit Metallen</strong> kann die Hysterese verschmälern, indem sie die Energiebarriere senkt und sowohl die Keimbildung als auch das Domänenwachstum erleichtert.</li>
  </ul>
