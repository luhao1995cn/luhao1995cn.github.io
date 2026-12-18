---
layout: post
title: |
  Thermische Hysterese in VO₂ und ihre Verringerung durch Metalldotierung im Modell der freien Energie nach Landau
math: true
---

<div class="post-date">23. Februar 2026</div>

  <p>VO₂ ist für seinen Metall-Isolator-Übergang (MIT) nahe Raumtemperatur bekannt. Damit einher geht eine strukturelle Umwandlung zwischen der Rutilphase R und der monoklinen Phase M1. Im Experiment fällt die <strong>thermische Hysterese</strong> auf. Die Übergangstemperatur beim Aufheizen unterscheidet sich von der beim Abkühlen. Anhand der <strong>freien Energie nach Landau</strong> erläutere ich, wie die Hysterese entsteht und warum eine <strong>Dotierung mit Metallen</strong> wie W, Mo, Nb oder Ru häufig die <strong>Hysteresebreite verringert</strong>.</p>

  <hr>

  <h3>1. Freie Energie nach Landau für einen Phasenübergang erster Ordnung</h3>
  <p>Zur Unterscheidung der beiden Phasen führe ich einen Ordnungsparameter <strong>\(\eta\)</strong> ein. Je nach Fragestellung kann \(\eta\) als effektives Maß für die symmetriebrechende Verzerrung dienen, etwa für die Amplitude der V–V-Dimerisierung, oder als äquivalenter Ordnungsparameter für die gekoppelte elektronische und strukturelle Ordnung. Die einfachste Landau-Entwicklung, die einen <strong>Übergang erster Ordnung</strong> beschreiben kann, lautet</p>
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

  <h3>2. Entstehung der Hysterese durch Metastabilität, Energiebarriere und Spinodalen</h3>
  <p>Die thermische Hysterese ergibt sich unmittelbar aus dem Verlauf der freien Energie bei einem Übergang erster Ordnung.</p>
  <ol>
    <li><strong>In einem bestimmten Temperaturbereich sind beide Phasen lokal stabil, sodass Metastabilität möglich ist.</strong> Das System kann in einem <strong>lokalen Minimum</strong> verbleiben, auch wenn dieses nicht mehr das globale Minimum ist.</li>
    <li><strong>Eine endliche Energiebarriere trennt die Minima.</strong> Für den Phasenwechsel muss das System die Barriere überwinden oder Keime der neuen Phase bilden. Der Übergang erfolgt daher nicht genau bei der Gleichgewichtsbedingung für die Koexistenz beider Phasen.</li>
    <li><strong>Der Phasenwechsel erfolgt an den Stabilitätsgrenzen (Spinodalen).</strong> Beim Aufheizen kann die Tieftemperaturphase überhitzt bleiben, bis ihr Minimum verschwindet. Beim Abkühlen kann die Hochtemperaturphase entsprechend unterkühlt fortbestehen, bis ihr Minimum verschwindet.</li>
  </ol>
  <p>Mathematisch ist die Stabilitätsgrenze durch zwei gleichzeitig zu erfüllende Bedingungen gegeben.</p>
  <div class="formula-block">
    \[ \frac{\partial F}{\partial \eta}=0, \qquad \frac{\partial^2 F}{\partial \eta^2}=0. \]
  </div>
  <p>Für den Zweig mit nicht verschwindendem Ordnungsparameter ergibt sich folgender Spinodalpunkt.</p>
  <div class="formula-block">
    \[ \eta_{\mathrm{sp}}^{2} = -\frac{b}{3c} \quad (b<0), \qquad a_{\uparrow} = \frac{b^{2}}{3c}. \]
  </div>
  <p>Für den Zweig \(\eta = 0\) folgt die Stabilität aus</p>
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
  <p><strong>Physikalisch bedeutet das,</strong> dass die Hysterese umso breiter wird, je stärker der Charakter erster Ordnung ausgeprägt ist. Bei großem \(|b|\) im Verhältnis zu \(c\) steigt die Barriere und der Temperaturbereich der Metastabilität wächst.</p>

  <hr>

  <h3>3. Warum die Dotierung mit Metallen die Hysterese oft verschmälert</h3>
  <p>Im Experiment senkt eine Metalldotierung häufig die Übergangstemperatur und verringert zugleich die Hysteresebreite. Im Rahmen der Landau-Theorie ergänzen sich zwei Erklärungen. <strong>Thermodynamisch schwächt sich der Charakter erster Ordnung ab.</strong> <strong>Kinetisch werden die Keimbildung und die Bewegung von Domänen erleichtert.</strong></p>

  <h4>3.1 Thermodynamik – Abschwächung des Charakters erster Ordnung</h4>
  <p>Durch die Dotierung werden die Landau-Koeffizienten renormiert. Daraus folgt</p>
  <div class="formula-block">
    \[ \Delta T_{\mathrm{spin}}(x) \propto \frac{b_{\mathrm{eff}}(x)^2}{\alpha_{\mathrm{eff}}(x)\,c_{\mathrm{eff}}(x)}. \]
  </div>
  <p>Empirisch zeigt sich häufig, dass die Dotierung den <strong>Charakter erster Ordnung abschwächt</strong>. Im Modell nimmt dann \(|b_{\mathrm{eff}}|\) ab oder \(c_{\mathrm{eff}}\) zu. Beide Änderungen können auch gemeinsam auftreten. Sie verringern jeweils \(\Delta T\) und senken die Energiebarriere.</p>

  <h4>3.2 Kinetik – Erleichterte Keimbildung</h4>
  <p>Selbst wenn die freie Energie nach Landau weiterhin metastabile Zustände zulässt, hängen die <em>beobachteten</em> Schalttemperaturen stark von der Keimbildung und dem Domänenwachstum ab. Die Dotierung mit Metallen schafft häufig zusätzliche <strong>Zentren für die heterogene Keimbildung</strong> und verringert die elastische Fehlanpassung. Das erleichtert die <strong>Bewegung der Domänenwände</strong>.</p>

  <hr>

  <h3>4. Schlussfolgerungen</h3>
  <ul>
    <li>Die <strong>Hysterese in VO₂</strong> ergibt sich aus dem Verlauf der <strong>freien Energie nach Landau bei einem Übergang erster Ordnung</strong> mit <strong>zwei durch eine Barriere getrennten Minima</strong>.</li>
    <li>Im einfachsten Landau-Modell gilt für die intrinsische Hysteresebreite \(\Delta T \sim \frac{b^2}{\alpha c}\).</li>
    <li>Die <strong>Dotierung mit Metallen verringert die Hysteresebreite</strong>, indem sie den Charakter erster Ordnung abschwächt und die Keimbildung sowie die Entwicklung der Domänen erleichtert.</li>
  </ul>
