---
layout: post
title: |
  Direktes Laserschreiben mit NanoScript – von der programmierten Schreibbahn zur Materialreaktion
math: true
---

Seit Kurzem arbeite ich in einem Projekt zum **direkten Laserschreiben**. Mit der programmierbaren Plattform **NanoScript** entwerfen wir Mikrostrukturen und fertigen sie unter kontrollierten Prozessbedingungen mit der jeweils vorgegebenen Geometrie.

In NanoScript legen wir ausgehend vom geometrischen Entwurf fest, welcher Bahn der Laserfokus folgt und unter welchen Bedingungen er das Material belichtet. Zu den wesentlichen Prozessparametern gehören Laserleistung, Scangeschwindigkeit, Abstand der Fülllinien, Belichtungsdosis und Schreibreihenfolge.

Der Zusammenhang zwischen der programmierten Schreibbahn und der Reaktion des Materials lässt sich schematisch darstellen.

$$
\text{NanoScript}
\rightarrow
\mathbf{r}_0(t), P, v, h
\rightarrow
D(\mathbf{r})
\rightarrow
T(\mathbf{r},t)
\rightarrow
\text{material response}.
$$

Die programmierte Bewegung des Fokus bestimmt, wie viel optische Energie an welchem Ort in das Material gelangt. Dieser Energieeintrag kann das Material thermisch, photochemisch oder durch das Zusammenwirken beider Prozesse verändern.

## 1) Schreibbahn und lokale Lichtintensität

Der Laserfokus folgt einer programmierten Bahn

$$
\mathbf{r}_0(t)=\bigl(x(t),y(t),z(t)\bigr),
$$

mit der momentanen Scangeschwindigkeit

$$
v(t)=\left|\frac{d\mathbf{r}_0(t)}{dt}\right|.
$$

Für eine einzelne Linie ebenso wie für eine regelmäßige Anordnung oder ein komplexes Muster legen wir in NanoScript die Bahn und die Geschwindigkeit des Fokus fest. Damit bestimmen wir zugleich die lokale Belichtungsdauer.

Für die lokale Intensität eines fokussierten Gaußstrahls gilt näherungsweise

$$
I(\mathbf{r},t)=
I_0
\exp\left[
-\frac{2|\mathbf{r}-\mathbf{r}_0(t)|^2}{w_0^2}
\right],
$$

wobei $I_0$ die Spitzenintensität bezeichnet und $w_0$ den Radius der Strahltaille angibt. In der Nähe des bewegten Fokus ist die Wechselwirkung mit dem Material am stärksten.

## 2) Wie Leistung, Geschwindigkeit und Linienabstand die Dosis bestimmen

Für eine einzelne Schreiblinie ergibt sich die eingetragene Energie pro Längeneinheit, die sogenannte Liniendosis, näherungsweise zu

$$
D_{\mathrm{line}}\approx\frac{\eta P}{v},
$$

wobei $\eta$ für den effektiven Absorptionsfaktor steht.

Für ein flächig gefülltes Muster ergibt sich entsprechend die Flächendosis

$$
D_{\mathrm{area}}\approx\frac{\eta P}{v h},
$$

wobei $h$ den Abstand benachbarter Fülllinien bezeichnet. Laserleistung $P$, Scangeschwindigkeit $v$ und Linienabstand $h$ müssen also aufeinander abgestimmt sein. Die lokale Dosis steigt, wenn wir bei sonst gleichen Bedingungen die Leistung erhöhen, die Geschwindigkeit verringern oder den Linienabstand verkleinern.

## 3) Wie Wärmediffusion die geschriebenen Linien verbreitert

Verändert sich das Material überwiegend durch Erwärmung, gilt für die lokale Temperatur die Wärmeleitungsgleichung

$$
\rho C_p \frac{\partial T}{\partial t}
=
\nabla \cdot \left(k \nabla T\right)
+
Q(\mathbf{r},t),
$$

mit dem Quellterm

$$
Q(\mathbf{r},t)\approx\alpha_{\mathrm{abs}} I(\mathbf{r},t).
$$

Die thermische Diffusionslänge lässt sich folgendermaßen abschätzen.

$$
L_{\mathrm{th}}\approx\sqrt{4\alpha_{\mathrm{th}}\tau},
\qquad
\tau\approx\frac{w_0}{v}.
$$

Durch die seitliche Wärmeausbreitung kann der veränderte Bereich daher breiter ausfallen als die im Entwurf vorgesehene Linie.

## 4) Zwei-Photonen-Polymerisation in Anlagen vom Typ Nanoscribe

Bei der Zwei-Photonen-Polymerisation dominiert die nichtlineare Absorption. Die Absorptionsrate ist proportional zum Quadrat der Intensität.

$$
R_{2\mathrm{P}} \propto I^2.
$$

Für die während der Belichtung akkumulierte Zwei-Photonen-Dosis gilt

$$
D_{2\mathrm{P}}(\mathbf{r}) \propto \int I^2(\mathbf{r},t)\,dt,
$$

und die Polymerisation setzt erst ein, wenn die Dosis den Schwellenwert erreicht oder überschreitet.

$$
D_{2\mathrm{P}}(\mathbf{r}) \ge D_{\mathrm{th}}.
$$

Dieses Schwellenverhalten begrenzt die Polymerisation auf ein kleines Volumenelement (Voxel) um den Fokus. Dadurch lassen sich dreidimensionale Strukturen mit hoher räumlicher Auflösung herstellen.

## 5) Welche Rolle NanoScript in der Praxis spielt

Je nach Materialsystem kann das direkte Laserschreiben eine Photopolymerisation auslösen, das Material lokal erwärmen, die Kristallisation anregen, Defekte umverteilen oder zu Sauerstoffmigration und Phasenumwandlungen führen. Über die programmierbare Schreibbahn und die Prozessparameter verknüpft NanoScript den **geometrischen Entwurf** mit der **Wechselwirkung zwischen Laserstrahl und Material**.

Indem wir $P$, $v$, $h$ und die Schreibreihenfolge aufeinander abstimmen, können wir Linienmuster, periodische Anordnungen, gekoppelte Strukturelemente und komplexe Netzwerke im Mikrometerbereich reproduzierbar herstellen.

---

Die folgenden Aufnahmen zeigen ein Miniaturmodell des Himmelstempels mit Strukturdetails im Mikrometerbereich. An diesem Beispiel lässt sich gut beurteilen, wie präzise das Verfahren unterschiedliche Geometrien abbildet. Das Modell vereint gekrümmte Flächen, freitragende Elemente, scharfe Kanten und filigrane Säulen auf mehreren Ebenen.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:16px;">
  <a href="/assets/assets/0244441.jpg" target="_blank"><img src="/assets/assets/0244441.jpg" alt="Draufsicht auf die radial angeordneten Dachrippen des Tempelmodells" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244442.jpg" target="_blank"><img src="/assets/assets/0244442.jpg" alt="Konzentrische Linien auf der Dachspitze in der Vergrößerung" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244443.jpg" target="_blank"><img src="/assets/assets/0244443.jpg" alt="Draufsicht auf die Treppenstufen unter dem Dachüberstand" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244444.jpg" target="_blank"><img src="/assets/assets/0244444.jpg" alt="Stufen und runde Geländerpfosten am rechten Rand des Tempelmodells" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244445.jpg" target="_blank"><img src="/assets/assets/0244445.jpg" alt="Bogenförmige Treppenstufen und Dachrippen in der Draufsicht" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244446.jpg" target="_blank"><img src="/assets/assets/0244446.jpg" alt="Draufsicht auf die Treppe und die Dachkanten links am Modell" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244447.jpg" target="_blank"><img src="/assets/assets/0244447.jpg" alt="Vergrößerter Geländerabschnitt zwischen zwei runden Pfosten" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244448.jpg" target="_blank"><img src="/assets/assets/0244448.jpg" alt="Schrägansicht der Dachspitze und der geschwungenen Dachrippen" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244449.jpg" target="_blank"><img src="/assets/assets/0244449.jpg" alt="Drei übereinanderliegende Dächer und die Säulen zwischen den Ebenen" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244450.jpg" target="_blank"><img src="/assets/assets/0244450.jpg" alt="Säulenreihe, Treppe und umlaufende Balustraden am Tempelmodell" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244451.jpg" target="_blank"><img src="/assets/assets/0244451.jpg" alt="Frontalansicht der Freitreppe mit beidseitigen Geländern" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244452.jpg" target="_blank"><img src="/assets/assets/0244452.jpg" alt="Detailaufnahme der Geländerpfosten und der Aussparungen in der Brüstung" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/20260501135232_34_29.jpg" target="_blank"><img src="/assets/assets/20260501135232_34_29.jpg" alt="Tempelmodell in einer Probenbox neben einer 20-Cent-Münze zum Größenvergleich" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/20260501135235_35_29.jpg" target="_blank"><img src="/assets/assets/20260501135235_35_29.jpg" alt="Gesamtansicht des lasergeschriebenen Himmelstempels auf spiegelndem Untergrund" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
</div>

---

Wir freuen uns über Anfragen zur Zusammenarbeit auf den Gebieten des direkten Laserschreibens, der Mikrostrukturierung und der funktionellen Materialien.

Wir arbeiten am **I. Physikalischen Institut** und am **Zentrum für Materialforschung (ZfM)** der **Justus-Liebig-Universität Gießen**.
