---
layout: post
title: |
  Grundlagen der Mikrobolometrie – MEMS-Parameter, TCR, NETD und die Hysterese von VO₂
math: true
---

<div class="post-date">18. Februar 2026</div>

  <p>Oft heißt es, eine ungekühlte Wärmebildkamera arbeite bei Raumtemperatur. Wie sie ein Bild erzeugt, lässt sich am einzelnen Pixel verstehen. Jedes Mikrobolometerpixel ist ein <strong>thermisch-elektrischer Wandler</strong>. Schon wenige Gleichungen zeigen, wie die thermischen und elektrischen Vorgänge zusammenhängen und welche Kompromisse bei der Auslegung nötig sind.</p>

  <p>Aus den <strong>Kenngrößen des mikroelektromechanischen Systems (MEMS)</strong> leite ich ab, wovon Empfindlichkeit, Zeitkonstante und rauschäquivalente Temperaturdifferenz (NETD) abhängen. Anschließend gehe ich der Frage nach, wie sich die <strong>thermische Hysterese von VO₂</strong> im Infrarotbild bemerkbar machen könnte, wenn VO₂ als Thermistormaterial dient.</p>

  <hr>

  <h3>1) Von der Infrarotstrahlung zum elektrischen Signal</h3>
  <p>Die Signalumwandlung im Mikrobolometerpixel erfolgt in drei Schritten.</p>
  <ol>
    <li>Das Pixel <strong>absorbiert Infrarotstrahlung</strong> im relevanten Spektralbereich.</li>
    <li>Die absorbierte Leistung führt zu einem <strong>Temperaturanstieg</strong>.</li>
    <li>Ein Thermistor wandelt den Temperaturanstieg in ein <strong>elektrisches Signal</strong> um.</li>
  </ol>
  <p>Bei der Auslegung des Pixels kommt es deshalb auf drei Gruppen von Kenngrößen an.</p>
  <ul>
    <li>Optisch ist der Absorptionsgrad \(\eta\) entscheidend.</li>
    <li>Thermisch sind der Wärmeleitwert \(G_{th}\) und die Wärmekapazität \(C_{th}\) maßgeblich.</li>
    <li>Elektrisch bestimmen der Widerstand \(R\) und sein Temperaturkoeffizient (TCR) \(\alpha = \frac{1}{R}\frac{dR}{dT}\) die Umwandlung.</li>
  </ul>

  <hr>

  <h3>2) Thermische Kenngrößen der MEMS-Struktur</h3>
  <h4>2.1 Wärmebilanz eines Systems erster Ordnung</h4>
  <p>Die Temperatur des Pixels liegt um \(\Delta T(t) = T(t) - T_0\) über der Substrattemperatur. Die Wärmebilanz des Pixels lässt sich als Differentialgleichung erster Ordnung schreiben.</p>
  <div class="formula-block">
    \[ C_{th}\frac{d(\Delta T)}{dt} + G_{th}\Delta T = P_{abs}(t) \]
  </div>
  <p>Das Pixel absorbiert einen Teil der einfallenden Strahlungsleistung.</p>
  <div class="formula-block">
    \[ P_{abs}(t) = \eta\, P_{in}(t) \]
  </div>
  <p>Im <strong>stationären Zustand und im Grenzfall niedriger Frequenzen</strong> vereinfacht sich die Wärmebilanz.</p>
  <div class="formula-block">
    \[ \Delta T = \frac{P_{abs}}{G_{th}} = \frac{\eta P_{in}}{G_{th}} \]
  </div>
  <p>Bei gleicher absorbierter Infrarotleistung steigt die Temperatur also umso stärker an, je kleiner \(G_{th}\) ist.</p>

  <h4>2.2 Thermische Zeitkonstante</h4>
  <div class="formula-block">
    \[ \tau = \frac{C_{th}}{G_{th}} \]
  </div>
  <p>Die Zeitkonstante zeigt, wie sich die Empfindlichkeit und die Ansprechzeit gegenseitig bedingen.</p>
  <ul>
    <li>Ein geringerer Wärmeleitwert \(G_{th}\) erhöht bei gleicher Wärmekapazität die Empfindlichkeit, verlängert aber die Ansprechzeit.</li>
    <li>Mit einer geringeren Wärmekapazität \(C_{th}\) spricht das Pixel schneller an. Wie weit sie sich verringern lässt, hängt von den mechanischen Anforderungen und dem Fertigungsverfahren ab.</li>
  </ul>
  <p>Für eine hohe Bildrate muss \(\tau\) klein bleiben. Daher lässt sich \(G_{th}\) nicht beliebig verringern.</p>

  <hr>

  <h3>3) Vom Temperaturanstieg zur Widerstandsänderung</h3>
  <p>Der Temperaturkoeffizient des elektrischen Widerstands (TCR) gibt die relative Widerstandsänderung pro Kelvin an.</p>
  <div class="formula-block">
    \[ \alpha = \frac{1}{R}\frac{dR}{dT} \]
  </div>
  <p>Für kleine Temperaturänderungen lässt sich die Widerstandsänderung linear annähern.</p>
  <div class="formula-block">
    \[ \Delta R = \alpha R \Delta T \]
  </div>
  <p>Setzt man die stationäre Temperaturerhöhung aus der Wärmebilanz ein, erhält man den Zusammenhang zwischen einfallender Leistung und Widerstandsänderung.</p>
  <div class="formula-block">
    \[ \Delta R = \alpha R \frac{\eta P_{in}}{G_{th}} \]
  </div>
  <p>Der Temperaturkoeffizient \(\alpha\) bestimmt, wie stark sich eine Temperaturänderung auf den Widerstand auswirkt. Das <strong>rein thermische Modell</strong> bleibt davon unberührt. Die Größen \(G_{th}\), \(C_{th}\) und \(\tau\) hängen weiterhin von der MEMS-Struktur ab.</p>

  <hr>

  <h3>4) Spannungsempfindlichkeit und elektrothermische Rückkopplung</h3>
  <p>Als Beispiel betrachte ich eine einfache Ausleseschaltung mit einem Spannungsteiler.</p>
  <ul>
    <li>Vorspannung \(V_b\)</li>
    <li>Pixelwiderstand \(R\)</li>
    <li>In Reihe geschalteter Lastwiderstand \(R_L\)</li>
    <li>Ausgangsspannung am Lastwiderstand \(R_L\) mit \(V_{out} = I R_L\)</li>
  </ul>
  <p>Durch beide Widerstände fließt derselbe Strom.</p>
  <div class="formula-block">
    \[ I = \frac{V_b}{R + R_L} \]
  </div>
  <p>Ändert sich der Pixelwiderstand geringfügig, so ändert sich auch der Strom.</p>
  <div class="formula-block">
    \[ \delta I = -\frac{V_b}{(R+R_L)^2}\,\delta R = -\frac{V_b}{(R+R_L)^2}\,\alpha R\,\delta T \]
  </div>
  <p>Am Lastwiderstand ergibt sich daraus die folgende Spannungsänderung.</p>
  <div class="formula-block">
    \[ \delta V_{out} = R_L\,\delta I \]
  </div>
  <p>Vernachlässigt man zunächst die Rückkopplung durch Eigenerwärmung, lässt sich \(\delta T = \delta P_{abs}/G_{th}\) direkt einsetzen. Die Spannungsempfindlichkeit \(S_v = \left|\frac{dV_{out}}{dP_{abs}}\right|\) ist dann proportional zu \(|\alpha|/G_{th}\).</p>
  <p>Im Betrieb erwärmt die elektrische Verlustleistung \(P_b\) den Thermistor. Dadurch ändern sich sein Widerstand und damit wiederum die Verlustleistung. Diese <strong>elektrothermische Rückkopplung (ETF)</strong> lässt sich im Kleinsignalmodell berücksichtigen, indem man \(G_{th}\) durch einen <strong>effektiven Wärmeleitwert</strong> ersetzt.</p>
  <div class="formula-block">
    \[ G_{eff} = G_{th} - \frac{dP_b}{dT} \]
  </div>
  <p>Bei konstanter Vorspannung hängt die im Pixel umgesetzte elektrische Leistung von beiden Widerständen ab.</p>
  <div class="formula-block">
    \[ P_b = I^2R = \frac{V_b^2 R}{(R+R_L)^2} \]
  </div>
  <p>Mit \( \frac{dR}{dT}=\alpha R \) lässt sich die Ableitung der Verlustleistung nach der Temperatur berechnen.</p>
  <div class="formula-block">
    \[ \frac{dP_b}{dT} = \alpha P_b\frac{R_L - R}{R+R_L} \]
  </div>
  <p>Setzt man diese Ableitung ein, erhält man den effektiven Wärmeleitwert.</p>
  <div class="formula-block">
    \[ G_{eff} = G_{th} - \alpha P_b\frac{R_L - R}{R+R_L} \]
  </div>
  <p>Für die Spannungsempfindlichkeit bei niedrigen Frequenzen ergibt sich damit der folgende Ausdruck.</p>
  <div class="formula-block">
    \[ S_v = \left|\frac{dV_{out}}{dP_{abs}}\right| = \frac{R_L V_b |\alpha| R}{(R+R_L)^2}\cdot \frac{1}{|G_{eff}|} \]
  </div>
  <p>Der Temperaturkoeffizient beeinflusst die Schaltung also auf zwei Wegen.</p>
  <ul>
    <li>Der Betrag \(|\alpha|\) geht direkt als Faktor in die Spannungsempfindlichkeit ein.</li>
    <li>Über den effektiven Wärmeleitwert beeinflusst \(\alpha\) auch die <strong>Stabilität</strong>. Je kleiner \(G_{eff}\) wird, desto näher rückt das Pixel an die Stabilitätsgrenze. Geht \(G_{eff}\) gegen null, kann es thermisch instabil werden oder sprunghaft reagieren.</li>
  </ul>

  <hr>

  <h3>5) Wann senkt ein größerer Betrag von \(\alpha\) die NETD?</h3>
  <p>Die rauschäquivalente Temperaturdifferenz (NETD) ist diejenige Temperaturänderung in der beobachteten Szene, bei der das Signal-Rausch-Verhältnis genau eins beträgt.</p>
  <p>Mit der Kettenregel lässt sich bestimmen, wie stark sich die Ausgangsspannung mit der Temperatur der Szene ändert.</p>
  <div class="formula-block">
    \[ \frac{dV_{out}}{dT_{scene}} = \frac{dV_{out}}{dP_{abs}} \cdot \frac{dP_{abs}}{dT_{scene}} = S_v \cdot \eta \frac{dP_{in}}{dT_{scene}} \]
  </div>
  <p>Teilt man die effektive Rauschspannung durch den Betrag dieser Ableitung, erhält man die NETD.</p>
  <div class="formula-block">
    \[ NETD = \frac{v_n}{\eta\, S_v \left|\frac{dP_{in}}{dT_{scene}}\right|} \]
  </div>
  <p>Wie sich die Empfindlichkeit auf die NETD auswirkt, hängt davon ab, welche Beiträge zur Rauschspannung \(v_n\) überwiegen. Dafür unterscheide ich zwei Fälle.</p>

  <h4>5.1 Klasse A – Elektrisches Rauschen, das nicht mit \(S_v\) skaliert</h4>
  <p>Hierzu zählen etwa das Spannungsrauschen des Verstärkers und der Ausleseschaltung, das Johnson-Rauschen und das 1/f-Rauschen. Die mittlere quadratische Rauschspannung erhält man durch Integration der spektralen Leistungsdichte über die Bandbreite \(B\).</p>
  <div class="formula-block">
    \[ v_{A}^2 = \int_0^B v_{out,0}^2(f)\,df \]
  </div>
  <p>Damit hängt der Beitrag dieser Rauschquellen zur NETD unmittelbar von der Spannungsempfindlichkeit ab.</p>
  <div class="formula-block">
    \[ NETD_A \propto \frac{1}{S_v} \propto \frac{|G_{eff}|}{|\alpha|} \]
  </div>
  <p>Überwiegen diese Rauschquellen, kann ein <strong>größerer Wert von \(|\alpha|\)</strong> die NETD senken.</p>

  <h4>5.2 Klasse B – Leistungsschwankungen am thermischen Eingang</h4>
  <p>Thermisches Fluktuationsrauschen (TFN) und Photonenrauschen lassen sich am Eingang als rauschäquivalente Leistung (NEP) beschreiben. Über die Spannungsempfindlichkeit \(S_v\) werden diese Leistungsschwankungen am Ausgang als Spannungsrauschen messbar. Dessen spektrale Leistungsdichte beträgt \(S_v^2 NEP_{in}^2(f)\). Die Integration über die Bandbreite liefert den zweiten Beitrag zur mittleren quadratischen Rauschspannung.</p>
  <div class="formula-block">
    \[ v_{B}^2 = S_v^2 \int_0^B NEP_{in}^2(f)\,df \]
  </div>
  <p>Bei der Berechnung der NETD kürzt sich \(S_v\) heraus.</p>
  <div class="formula-block">
    \[ NETD_B = \frac{\sqrt{\int_0^B NEP_{in}^2(f)\,df}}{\eta\left|\frac{dP_{in}}{dT_{scene}}\right|} \]
  </div>
  <p><strong>Hier zeigt sich die Grenze dessen, was sich über \(\alpha\) erreichen lässt.</strong> Dominiert das Rauschen der Klasse B, ist die NETD <strong>nahezu unabhängig von \(\alpha\)</strong>.</p>
  <p>Für das thermische Fluktuationsrauschen verwendet man häufig die folgende Näherung.</p>
  <div class="formula-block">
    \[ NEP_{TFN} = \sqrt{4 k_B T^2 G_{th}} \]
  </div>
  <p>Daraus ergibt sich eine thermisch bedingte Untergrenze, die sich durch eine Änderung von \(\alpha\) nicht unterschreiten lässt.</p>

  <h4>5.3 Beide Rauschbeiträge zusammen</h4>
  <div class="formula-block">
    \[ NETD^2 = \frac{\int_0^B v_{out,0}^2(f)\,df}{\eta^2 S_v^2\left(\frac{dP_{in}}{dT_{scene}}\right)^2} + \frac{\int_0^B NEP_{in}^2(f)\,df}{\eta^2\left(\frac{dP_{in}}{dT_{scene}}\right)^2} \]
  </div>
  <p>Nur der erste Term enthält \(1/S_v^2\). Daher verringert sich nur dieser Beitrag unmittelbar, wenn \(|\alpha|\) zunimmt.</p>

  <hr>

  <h3>6) Werden auch ungekühlte Detektoren temperaturgeregelt?</h3>
  <p>Bei einer Mikrobolometermatrix in der Bildebene (Focal Plane Array, FPA) bedeutet „ungekühlt“, dass keine Kühlung auf kryogene Temperaturen erforderlich ist. Viele Systeme messen die Temperatur direkt auf dem Chip, um ihren Einfluss rechnerisch zu kompensieren. Hinzu kommen regelmäßige Kalibrierungen und bei Bedarf eine begrenzte Temperaturstabilisierung, etwa mit einem thermoelektrischen Kühler (TEC).</p>

  <hr>

  <h3>7) Wie wirkt sich die thermische Hysterese eines VO₂-Thermistors aus?</h3>
  <p>VO₂ ist als Thermistormaterial interessant, weil die Widerstandskurve \(R(T)\) in der Nähe des Metall-Isolator-Übergangs sehr steil verlaufen kann. Entsprechend groß kann dort \(|\alpha|\) werden. Allerdings zeigt VO₂ typischerweise eine <strong>thermische Hysterese</strong>.</p>
  <p>Beim Aufheizen und Abkühlen kann der Widerstand bei derselben Temperatur unterschiedliche Werte annehmen. Die Beschreibung durch eine eindeutige Funktion \(R = R(T)\) reicht daher nicht aus. Für Widerstand und Temperaturkoeffizient muss man den jeweiligen Ast der Hysteresekurve angeben.</p>
  <div class="formula-block">
    \[ R = R(T,\text{branch}),\quad \alpha = \alpha(T,\text{branch}) \]
  </div>

  <h4>7.1 Auswirkungen auf die Pixelparameter</h4>
  <ul>
    <li><strong>Die Empfindlichkeit hängt von der thermischen Vorgeschichte ab.</strong> Der Wert von \(S_v\) unterscheidet sich beim Aufheizen und Abkühlen.</li>
    <li><strong>In der Nähe des Übergangs geht die Linearität verloren.</strong> Schon eine kleine Temperaturänderung \(\Delta T\) kann einen Sprung auslösen.</li>
    <li><strong>Die thermische Dynamik kann sich ändern.</strong> Effekte, die der Aufnahme oder Abgabe latenter Wärme ähneln, können die effektive Wärmekapazität \(C_{eff}\) und damit die Zeitkonstante \(\tau\) erhöhen.</li>
    <li><strong>Die ETF kann leichter zu Instabilitäten führen.</strong> Bei großem \(|\alpha|\) kann sich \(G_{eff}\) der Stabilitätsgrenze nähern.</li>
  </ul>

  <h4>7.2 Auswirkungen auf das Rauschen</h4>
  <p>In der Nähe des Phasenübergangs können das 1/f-Rauschen und das zufällige Telegrafenrauschen (RTN) in der Schicht zunehmen. Unterscheiden sich die Übergangstemperatur \(T_c\) und die Hysteresebreite von Pixel zu Pixel, kann sich auch das ortsfeste Musterrauschen (FPN) verstärken.</p>

  <h4>7.3 Wie sich die Hysterese im Infrarotbild zeigen könnte</h4>
  <p><strong>(1) Nachbilder oder „thermisches Gedächtnis“.</strong> Ein heller Handabdruck bleibt länger im Bild sichtbar, als allein aufgrund der Wärmediffusion zu erwarten wäre.</p>
  <p><strong>(2) Flackernde Bildpunkte durch das Umschalten von Domänen.</strong> Nahe dem Phasenübergang von VO₂ wechseln einzelne Pixel zwischen zwei Helligkeitsstufen.</p>
  <p><strong>(3) Abgestufte Grauwerte.</strong> In Bereichen mit einem gleichmäßigen Grauverlauf bilden sich deutlich abgegrenzte Stufen.</p>
  <p><strong>(4) Abhängigkeit der Messwerte vom Temperaturverlauf.</strong> Dieselbe Szene erscheint unterschiedlich, je nachdem, ob sich der Detektor gerade erwärmt oder abkühlt.</p>
  <p><strong>(5) Temperaturabhängiges Musterrauschen.</strong> Mit der Umgebungstemperatur verändert sich auch das räumliche Muster der Helligkeitsabweichungen.</p>

  <h4>7.4 Wann kann die Hysterese von VO₂ von Vorteil sein?</h4>
  <p>Bei der Erkennung von Ereignissen oder Schwellenwertüberschreitungen, bei der Kontrastverstärkung und in der neuromorphen Sensorik lassen sich die Nichtlinearität und der Gedächtniseffekt von VO₂ gezielt nutzen.</p>

  <hr>

  <h3>8) Worauf ich bei der Beurteilung eines Pixels achte</h3>
  <ul>
    <li>Die <strong>thermischen Eigenschaften der MEMS-Struktur</strong> bestimmen \(\Delta T = P_{abs}/G_{th}\) und \(\tau = C_{th}/G_{th}\).</li>
    <li>Der <strong>Thermistor</strong> bestimmt die Widerstandsänderung \(\Delta R = \alpha R \Delta T\) und damit die Empfindlichkeit.</li>
    <li>Ein größerer Betrag von <strong>\(\alpha\)</strong> senkt die NETD vor allem dann, wenn die elektrischen Rauschquellen der Klasse A überwiegen.</li>
    <li>Die <strong>Hysterese von VO₂</strong> führt zu einem nichtlinearen Pixelverhalten, das von der thermischen Vorgeschichte abhängt.</li>
  </ul>

  <hr>
