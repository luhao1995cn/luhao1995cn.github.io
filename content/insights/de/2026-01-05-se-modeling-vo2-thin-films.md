---
layout: post
title: |
  Modellierung von VO₂-Dünnschichten mittels spektroskopischer Ellipsometrie
math: true
---

<p>Hier erläutere ich die Grundlagen der Anpassung optischer Parameter an spektroskopische Ellipsometriedaten von VO₂-Dünnschichten.</p>

  <h3>Spektroskopische Ellipsometrie (SE)</h3>
  <p>Die Ellipsometrie bestimmt das komplexe Verhältnis $\rho$ der Reflexionskoeffizienten.</p>
  <div class="formula-block">
    $$\rho(\lambda,\theta) = \frac{r_p}{r_s} = \tan\Psi \cdot e^{i\Delta}$$
  </div>
  <p>Dabei bezeichnen $r_p$ und $r_s$ die Fresnel-Reflexionskoeffizienten für p- und s-polarisiertes Licht beim Einfallswinkel $\theta$ und der Wellenlänge $\lambda$. Die ellipsometrischen Parameter $\Psi$ und $\Delta$ beschreiben das Amplitudenverhältnis bzw. die Phasendifferenz.</p>

  <p>Für ein Schichtsystem aus Umgebungsmedium, Film und Substrat berechnet man $r_{p,s}$ mit der Methode der charakteristischen Matrizen (Transfermatrixmethode). Für eine einzelne Schicht der Dicke $d$ mit dem komplexen Brechungsindex $\tilde{n}_f = n_f + i k_f$ auf einem Substrat mit dem Brechungsindex $\tilde{n}_s$ gilt</p>
  <div class="formula-block">
    $$r_{p,s} = \frac{r_{01}^{p,s} + r_{12}^{p,s} e^{2i\beta}}{1 + r_{01}^{p,s} r_{12}^{p,s} e^{2i\beta}}, \qquad \beta = \frac{2\pi}{\lambda} \tilde{n}_f d \cos\theta_f$$
  </div>
  <p>Der Brechungswinkel $\theta_f$ in der Schicht folgt aus dem Snelliusschen Brechungsgesetz. Die Größen $r_{ij}^{p,s}$ sind die Fresnel-Koeffizienten an der Grenzfläche $i\!-\!j$.</p>

  <p>Zur Anpassung der Modellspektren an die gemessenen Spektren $\{\Psi(\lambda), \Delta(\lambda)\}$ wird die folgende gewichtete Summe der Fehlerquadrate minimiert.</p>
  <div class="formula-block">
    $$\chi^2 = \sum_i w_i \left[ (\Psi_i - \Psi_i^{\mathrm{mod}})^2 + (\Delta_i - \Delta_i^{\mathrm{mod}})^2 \right]$$
  </div>

  <h3>Dispersionsmodelle und Bestimmung von $n, k$</h3>
  <p>Aus den ellipsometrischen Messdaten lassen sich $n$ und $k$ nicht unmittelbar bestimmen. Dazu parametrisiert man eine kausale dielektrische Funktion $\varepsilon(\omega) = \varepsilon_1 + i\varepsilon_2$ und passt das Modell an die gemessenen Spektren an. Aus der Anpassung ergeben sich Brechungsindex und Extinktionskoeffizient wie folgt.</p>
  <div class="formula-block">
    $$|\varepsilon| = \sqrt{\varepsilon_1^2 + \varepsilon_2^2}, \qquad n = \sqrt{\frac{|\varepsilon| + \varepsilon_1}{2}}, \qquad k = \sqrt{\frac{|\varepsilon| - \varepsilon_1}{2}}$$
  </div>

  <h4>Tauc-Lorentz-Modell für die isolierende M1-Phase von VO₂</h4>
  <div class="formula-block">
    $$\varepsilon_2^{\mathrm{TL}}(E) = \begin{cases} \dfrac{A C E_0 (E-E_g)^2}{E[(E^2-E_0^2)^2+C^2E^2]}, & E > E_g \\ 0, & E \le E_g \end{cases}$$
  </div>
  <p>Die reelle Komponente $\varepsilon_1(E)$ erhält man durch Kramers-Kronig-Integration.</p>

  <h4>Drude-Lorentz-Modell für die metallische R-Phase von VO₂</h4>
  <div class="formula-block">
    $$\varepsilon(\omega) = \varepsilon_\infty - \frac{\omega_p^2}{\omega(\omega+i\gamma)} + \sum_j \frac{A_j E_j^2}{E_j^2-\omega^2-i\Gamma_j \omega}$$
  </div>

  <h3>Bestimmung der Bandlücke</h3>
  <p>Für den Absorptionskoeffizienten gilt $\alpha(E) = \frac{4\pi k}{\lambda}$. Im Tauc-Diagramm trägt man $(\alpha E)^{1/m}$ gegen $E$ auf. Bei Übergängen mit indirektem Charakter wählt man $m=2$, bei Übergängen mit direktem Charakter $m=1/2$. Extrapoliert man den linearen Bereich bis zur Nullstelle, ergibt sich am Schnittpunkt mit der Energieachse die Bandlücke $E_g$.</p>
