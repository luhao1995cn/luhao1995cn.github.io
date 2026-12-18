---
layout: post
title: |
  Direktes Laserschreiben mit NanoScript – von der programmierten Bahn zur Materialantwort
math: true
---

Seit Kurzem arbeite ich an einem Projekt zum **direkten Laserschreiben** mit. Die Grundidee besteht darin, mit der programmierbaren Plattform **NanoScript** mikrometergroße Strukturen zu entwerfen und unter kontrollierten Prozessbedingungen mit definierten Geometrien herzustellen.

NanoScript dient dabei auch als Zeichenwerkzeug. Vor allem übersetzt es die entworfene Geometrie in eine exakt festgelegte Scanbahn des Lasers und die zugehörigen Prozessparameter. Dazu gehören Laserleistung, Scangeschwindigkeit, Abstand der Fülllinien, Belichtungsdosis und Schreibreihenfolge.

Die physikalischen Zusammenhänge lassen sich wie folgt darstellen.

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

Die im Skript festgelegte Bewegung bestimmt den lokalen optischen Energieeintrag. Dieser steuert wiederum die thermische, photochemische oder kombiniert thermisch-photochemische Veränderung des Materials.

## 1) Programmierte Bahn und lokale Lichtintensität

Der Laserfokus folgt einer programmierten Bahn

$$
\mathbf{r}_0(t)=\bigl(x(t),y(t),z(t)\bigr),
$$

mit der momentanen Scangeschwindigkeit

$$
v(t)=\left|\frac{d\mathbf{r}_0(t)}{dt}\right|.
$$

Wenn man in NanoScript eine Linie, eine regelmäßige Anordnung oder ein komplexes Muster vorgibt, legt man damit fest, wo sich der Fokus bewegt und wie lange die einzelnen Bereiche belichtet werden.

Für einen fokussierten Gaußstrahl lässt sich die lokale Intensität näherungsweise angeben als

$$
I(\mathbf{r},t)=
I_0
\exp\left[
-\frac{2|\mathbf{r}-\mathbf{r}_0(t)|^2}{w_0^2}
\right],
$$

Dabei ist $I_0$ die Spitzenintensität und $w_0$ der Radius der Strahltaille. Am stärksten ist die Wechselwirkung in der Nähe des bewegten Fokus.

## 2) Wie Leistung, Geschwindigkeit und Linienabstand die Dosis bestimmen

Für eine einzelne Scanlinie lässt sich die Dosis pro Längeneinheit wie folgt abschätzen.

$$
D_{\mathrm{line}}\approx\frac{\eta P}{v},
$$

Dabei ist $\eta$ ein effektiver Absorptionsfaktor.

Für eine flächig ausgefüllte zweidimensionale Struktur ergibt sich näherungsweise die Flächendosis

$$
D_{\mathrm{area}}\approx\frac{\eta P}{v h},
$$

Hier steht $h$ für den Abstand der Fülllinien. Die Gleichung zeigt, weshalb man $P$, $v$ und $h$ gemeinsam abstimmen muss. Eine geringere Geschwindigkeit, ein kleinerer Linienabstand und eine höhere Leistung erhöhen jeweils die lokal akkumulierte Dosis.

## 3) Thermische Modifikation und Verbreiterung durch Wärmediffusion

Bei überwiegend thermisch bedingter Modifikation gilt für die lokale Temperatur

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

Für die thermische Diffusionslänge bietet sich folgende Abschätzung an.

$$
L_{\mathrm{th}}\approx\sqrt{4\alpha_{\mathrm{th}}\tau},
\qquad
\tau\approx\frac{w_0}{v}.
$$

Selbst bei einer schmalen Linie im Entwurf kann sich der tatsächlich modifizierte Bereich also durch seitliche Wärmeausbreitung verbreitern.

## 4) Zwei-Photonen-Polymerisation in Systemen vom Typ Nanoscribe

Bei der Zwei-Photonen-Polymerisation dominiert die nichtlineare Absorption.

$$
R_{2\mathrm{P}} \propto I^2.
$$

Die akkumulierte Zwei-Photonen-Dosis ergibt sich aus

$$
D_{2\mathrm{P}}(\mathbf{r}) \propto \int I^2(\mathbf{r},t)\,dt,
$$

Die Polymerisation setzt erst ein, wenn die folgende Bedingung erfüllt ist.

$$
D_{2\mathrm{P}}(\mathbf{r}) \ge D_{\mathrm{th}}.
$$

Dieses Schwellenverhalten begrenzt die Polymerisation auf ein kleines Volumenelement (Voxel) im Fokus und ermöglicht so die Herstellung hochauflösender 3D-Strukturen.

## 5) Welche Rolle NanoScript in der Praxis spielt

Je nach Materialsystem können beim direkten Laserschreiben Photopolymerisation, lokale Erwärmung, Kristallisation, eine Umverteilung von Defekten, Sauerstoffmigration oder Phasenumwandlungen auftreten. In allen Fällen verknüpft NanoScript über die programmierbare Steuerung der Bahn und der Prozessparameter den **Strukturentwurf** mit der **tatsächlichen Wechselwirkung zwischen Laser und Material**.

Indem wir $P$, $v$, $h$ und die Schreibreihenfolge aufeinander abstimmen, können wir Linienmuster, periodische Anordnungen, gekoppelte Einheiten und komplexe mikroskopische Netzwerke reproduzierbar herstellen.

---

Die folgenden Bilder zeigen Beispiele aus der Praxis. Besonders anschaulich ist ein mit hoher Strukturgenauigkeit gefertigtes Miniaturmodell des Himmelstempels im Mikrometermaßstab. Was auf den ersten Blick wie ein reines Anschauungsobjekt wirkt, eignet sich hervorragend, um die Möglichkeiten des Verfahrens einzuschätzen. Das Modell vereint gekrümmte Flächen, freitragende Elemente, scharfe Kanten, filigrane Säulen und Höhenunterschiede über mehrere Ebenen.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:16px;">
  <a href="/assets/assets/0244441.jpg" target="_blank"><img src="/assets/assets/0244441.jpg" alt="Lasergeschriebene Mikrostruktur 0244441" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244442.jpg" target="_blank"><img src="/assets/assets/0244442.jpg" alt="Lasergeschriebene Mikrostruktur 0244442" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244443.jpg" target="_blank"><img src="/assets/assets/0244443.jpg" alt="Lasergeschriebene Mikrostruktur 0244443" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244444.jpg" target="_blank"><img src="/assets/assets/0244444.jpg" alt="Lasergeschriebene Mikrostruktur 0244444" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244445.jpg" target="_blank"><img src="/assets/assets/0244445.jpg" alt="Lasergeschriebene Mikrostruktur 0244445" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244446.jpg" target="_blank"><img src="/assets/assets/0244446.jpg" alt="Lasergeschriebene Mikrostruktur 0244446" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244447.jpg" target="_blank"><img src="/assets/assets/0244447.jpg" alt="Lasergeschriebene Mikrostruktur 0244447" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244448.jpg" target="_blank"><img src="/assets/assets/0244448.jpg" alt="Lasergeschriebene Mikrostruktur 0244448" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244449.jpg" target="_blank"><img src="/assets/assets/0244449.jpg" alt="Lasergeschriebene Mikrostruktur 0244449" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244450.jpg" target="_blank"><img src="/assets/assets/0244450.jpg" alt="Lasergeschriebene Mikrostruktur 0244450" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244451.jpg" target="_blank"><img src="/assets/assets/0244451.jpg" alt="Lasergeschriebene Mikrostruktur 0244451" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244452.jpg" target="_blank"><img src="/assets/assets/0244452.jpg" alt="Lasergeschriebene Mikrostruktur 0244452" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/20260501135232_34_29.jpg" target="_blank"><img src="/assets/assets/20260501135232_34_29.jpg" alt="Lasergeschriebene Mikrostruktur 20260501135232_34_29" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/20260501135235_35_29.jpg" target="_blank"><img src="/assets/assets/20260501135235_35_29.jpg" alt="Lasergeschriebene Mikrostruktur 20260501135235_35_29" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
</div>

---

Wir freuen uns über Kooperationen mit Forschenden und Partnern, die sich für direktes Laserschreiben, die Herstellung von Mikrostrukturen und funktionelle Materialien interessieren.

Wir arbeiten am **I. Physikalischen Institut** und am **Zentrum für Materialforschung (ZfM)** der **Justus-Liebig-Universität Gießen**.
