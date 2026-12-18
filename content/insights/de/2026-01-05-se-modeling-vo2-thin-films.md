---
layout: post
title: |
  Optische Modellierung von VO₂-Dünnschichten mit spektroskopischer Ellipsometrie
math: true
---

<p>Wie lassen sich die optischen Konstanten von VO₂-Dünnschichten aus ellipsometrischen Messungen bestimmen? Im Folgenden erläutere ich, wie ich dazu ein optisches Modell an die gemessenen Spektren anpasse.</p>

  <h3>Spektroskopische Ellipsometrie (SE)</h3>
  <p>Bei der Ellipsometrie misst man das komplexe Verhältnis $\rho$ der Reflexionskoeffizienten.</p>
  <div class="formula-block">
    $$\rho(\lambda,\theta) = \frac{r_p}{r_s} = \tan\Psi \cdot e^{i\Delta}$$
  </div>
  <p>Dabei sind $r_p$ und $r_s$ die Fresnel-Koeffizienten für p- bzw. s-polarisiertes Licht bei einem Einfallswinkel $\theta$ und einer Wellenlänge $\lambda$. Der Tangens des ellipsometrischen Winkels $\Psi$ gibt das Amplitudenverhältnis an, $\Delta$ die Phasendifferenz.</p>

  <p>Für ein System aus Umgebungsmedium, dünner Schicht und Substrat berechnet man $r_{p,s}$ mit der Transfermatrixmethode. Die folgende Gleichung beschreibt eine einzelne Schicht der Dicke $d$ mit dem komplexen Brechungsindex $\tilde{n}_f = n_f + i k_f$ auf einem Substrat mit dem Brechungsindex $\tilde{n}_s$.</p>
  <div class="formula-block">
    $$r_{p,s} = \frac{r_{01}^{p,s} + r_{12}^{p,s} e^{2i\beta}}{1 + r_{01}^{p,s} r_{12}^{p,s} e^{2i\beta}}, \qquad \beta = \frac{2\pi}{\lambda} \tilde{n}_f d \cos\theta_f$$
  </div>
  <p>Der Brechungswinkel $\theta_f$ in der Schicht ergibt sich aus dem snelliusschen Brechungsgesetz. Die Größen $r_{ij}^{p,s}$ bezeichnen die Fresnel-Koeffizienten an der Grenzfläche $i\!-\!j$.</p>

  <p>Um die berechneten Spektren an die Messdaten $\{\Psi(\lambda), \Delta(\lambda)\}$ anzupassen, minimiere ich die gewichtete Summe der quadrierten Abweichungen.</p>
  <div class="formula-block">
    $$\chi^2 = \sum_i w_i \left[ (\Psi_i - \Psi_i^{\mathrm{mod}})^2 + (\Delta_i - \Delta_i^{\mathrm{mod}})^2 \right]$$
  </div>

  <h3>Dispersionsmodelle und Bestimmung von $n, k$</h3>
  <p>Für ein solches Schichtsystem liefert die Ellipsometrie den Brechungsindex $n$ und den Extinktionskoeffizienten $k$ nur indirekt. Ich wähle zunächst ein Modell für die kausale dielektrische Funktion $\varepsilon(\omega) = \varepsilon_1 + i\varepsilon_2$ und passe dessen Parameter an die Messdaten an. Aus Real- und Imaginärteil der so bestimmten Funktion berechne ich dann die beiden optischen Konstanten.</p>
  <div class="formula-block">
    $$|\varepsilon| = \sqrt{\varepsilon_1^2 + \varepsilon_2^2}, \qquad n = \sqrt{\frac{|\varepsilon| + \varepsilon_1}{2}}, \qquad k = \sqrt{\frac{|\varepsilon| - \varepsilon_1}{2}}$$
  </div>

  <h4>Tauc-Lorentz-Modell für die isolierende M1-Phase von VO₂</h4>
  <div class="formula-block">
    $$\varepsilon_2^{\mathrm{TL}}(E) = \begin{cases} \dfrac{A C E_0 (E-E_g)^2}{E[(E^2-E_0^2)^2+C^2E^2]}, & E > E_g \\ 0, & E \le E_g \end{cases}$$
  </div>
  <p>Den Realteil $\varepsilon_1(E)$ berechnet man aus dem Imaginärteil mithilfe der Kramers-Kronig-Relationen.</p>

  <h4>Drude-Lorentz-Modell für die metallische R-Phase von VO₂</h4>
  <div class="formula-block">
    $$\varepsilon(\omega) = \varepsilon_\infty - \frac{\omega_p^2}{\omega(\omega+i\gamma)} + \sum_j \frac{A_j E_j^2}{E_j^2-\omega^2-i\Gamma_j \omega}$$
  </div>

  <h3>Bestimmung der Bandlücke</h3>
  <p>Für den Absorptionskoeffizienten gilt $\alpha(E) = \frac{4\pi k}{\lambda}$. Im Tauc-Diagramm trägt man $(\alpha E)^{1/m}$ gegen die Photonenenergie $E$ auf. Für Übergänge mit indirektem Charakter setzt man $m=2$, für solche mit direktem Charakter $m=1/2$. Die optische Bandlücke $E_g$ liest man dort ab, wo die Extrapolation des linearen Kurvenabschnitts die Energieachse schneidet.</p>
