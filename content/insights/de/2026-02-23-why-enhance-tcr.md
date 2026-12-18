---
layout: post
title: |
  Warum der Betrag des Temperaturkoeffizienten des Widerstands (TCR) zählt
math: true
---

<div class="post-date">23. Februar 2026</div>
  <div style="text-align: center; margin: 24px 0;">
    <img src="/assets/img/why-enhance-tcr.png" alt="Einfluss des TCR-Betrags auf die Empfindlichkeit von Infrarotdetektoren" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
  </div>

  <p>Vor Kurzem habe ich ein studentisches Manuskript über VO₂-Dünnschichten überarbeitet. Im Mittelpunkt stand die Frage, wie sich der Betrag des Temperaturkoeffizienten des elektrischen Widerstands (TCR) erhöhen lässt. Viele Studien berichten von Fortschritten auf diesem Gebiet. Weshalb ein größerer TCR-Betrag für die Leistungsfähigkeit eines Detektors so wichtig ist, erläutern jedoch nur wenige. Um diese Frage zu beantworten, betrachte ich das Zusammenspiel der einzelnen Komponenten im Detektor.</p>
  <hr>
  <h3>Die Bedeutung des TCR für ungekühlte Infrarotdetektoren</h3>
  <p>Ungekühlte Wärmebildsysteme sollen kleine Temperaturunterschiede auflösen und zugleich schnell auf Änderungen reagieren. Zwischen beiden Anforderungen besteht ein Zielkonflikt. Die Empfindlichkeit lässt sich anhand der rauschäquivalenten Temperaturdifferenz (NETD) beurteilen, die Ansprechgeschwindigkeit anhand der thermischen Zeitkonstante \(\tau_{th}\).</p>
  <p>Bei Mikrobolometern bestimmen die thermischen Parameter des Pixels diesen Zielkonflikt. Der Wärmeleitwert \(G_{th}\) beschreibt die thermische Kopplung zwischen Absorber und Wärmesenke. Die Wärmekapazität \(C_{th}\) bestimmt die thermische Trägheit des Pixels. Für die Zeitkonstante gilt \(\tau_{th} = C_{th} / G_{th}\).</p>
  <p>Bei gleicher absorbierter optischer Leistung bewirkt ein kleinerer Wert von \(G_{th}\) einen größeren Temperaturanstieg und erhöht dadurch die elektrische Empfindlichkeit. Gleichzeitig nimmt \(\tau_{th}\) zu und der Detektor reagiert langsamer.</p>
  <hr>

  <p>Wie die NETD von \(G_{th}\) abhängt, richtet sich nach dem vorherrschenden Rauschmechanismus.</p>
  <ul>
    <li>Dominiert das thermische Fluktuationsrauschen, ist die NETD näherungsweise proportional zu \(\sqrt{G_{th}}\).</li>
    <li>Überwiegt das Johnson-Rauschen oder das 1/f-Rauschen, steigt die NETD häufig mit \(G_{th}\), da die elektrische Empfindlichkeit umgekehrt proportional zu \(G_{th}\) ist.</li>
  </ul>
  <p>Ein kleinerer Wärmeleitwert \(G_{th}\) kann demnach die NETD senken, erhöht bei konstanter Wärmekapazität aber zugleich die Zeitkonstante \(\tau_{th}\). Als Maß für diesen Zielkonflikt dient häufig die Gütezahl</p>
  <div class="formula-block">
    \[ FOM = NETD \cdot \tau_{th} \]
  </div>
  <p>Sie berücksichtigt somit sowohl die Temperaturauflösung als auch die Ansprechzeit des Mikrobolometers.</p>
  <hr>
  <h3>Wo lässt sich die Leistung noch steigern?</h3>
  <p>Moderne Mikrobolometer arbeiten bereits nahe an ihren theoretischen Grenzen. Zugleich sind sie leicht, kostengünstig und haben eine geringe Leistungsaufnahme. Der Trend zu immer kleineren Pixelabständen schränkt den Spielraum bei der thermischen und elektrischen Auslegung weiter ein. Damit steigen die Anforderungen an die Materialien und den Aufbau der Bauelemente.</p>
  <p>Für die Stromempfindlichkeit \(R_i\) eines resistiven Mikrobolometers, angegeben in A/W, gilt näherungsweise</p>
  <div class="formula-block">
    \[ R_i = \frac{FF \cdot \epsilon \cdot TCR \cdot V_{bias}}{G_{th} \cdot R} \]
  </div>
  <p>Dabei steht \(FF\) für den Füllfaktor, \(\epsilon\) für den Absorptionsgrad, \(TCR\) für den Temperaturkoeffizienten des Widerstands, \(V_{bias}\) für die Vorspannung und \(R\) für den Widerstand des Thermistors.</p>
  <p>Die heutigen Fertigungsverfahren setzen der Optimierung dieser Größen enge Grenzen.</p>
  <ul>
    <li>Bei \(FF\) und \(\epsilon\) sind die praktisch erreichbaren Grenzen bereits nahezu ausgeschöpft.</li>
    <li>Die Wahl von \(V_{bias}\) ist durch Eigenerwärmung sowie durch Anforderungen an Linearität und Langzeitzuverlässigkeit begrenzt.</li>
    <li>Eine weitere Verringerung von \(G_{th}\) verlängert \(\tau_{th}\) und erschwert es, eine geringe NETD mit einer schnellen Reaktion zu verbinden.</li>
  </ul>
  <p>Damit bleibt bei der Auslegung des Systems wenig Spielraum. Für weitere Verbesserungen gewinnen die elektrischen Eigenschaften des Thermistormaterials an Bedeutung. Entscheidend sind vor allem drei Punkte.</p>
  <ul>
    <li>Je größer der Betrag des TCR ist, desto größer ist bei gleicher Temperaturänderung die relative Änderung des Widerstands.</li>
    <li>Ein gezielt einstellbarer Widerstand ermöglicht die Anpassung an die integrierte Ausleseschaltung (ROIC).</li>
    <li>Geringes Rauschen begünstigt ein gleichmäßiges Ansprechverhalten der Pixel und eine stabile Bildwiedergabe.</li>
  </ul>
  <hr>
<h3>Was ein größerer TCR-Betrag für den Detektor bedeutet</h3>
  <p>Verringert man den Wärmeleitwert \(G_{th}\) bei gleichbleibender Wärmekapazität, so reagiert der Detektor langsamer. Erhöht man hingegen den Betrag des TCR, lässt sich die elektrische Empfindlichkeit steigern, ohne dass sich die thermische Zeitkonstante zwangsläufig verlängert.</p>
  <p>Der TCR bietet damit eine der wenigen verbleibenden Möglichkeiten, die Empfindlichkeit heutiger Mikrobolometer bei gleichbleibender Ansprechgeschwindigkeit zu verbessern.</p>
