---
layout: post
title: |
  Grundlagen der Mikrobolometrie – Zentrale MEMS-Parameter, Herleitung von TCR und NETD und Auswirkungen der VO₂-Hysterese auf Infrarotbilder
math: true
---

<div class="post-date">18. Februar 2026</div>

  <p>Häufig wird die ungekühlte Infrarotbildgebung mit dem Hinweis erklärt, dass eine Wärmebildkamera bei Raumtemperatur arbeitet. Für das Verständnis lohnt sich ein genauerer Blick auf das einzelne Pixel. Ein Mikrobolometerpixel ist ein <strong>Wandler mit gekoppelten thermischen und elektrischen Prozessen</strong>. Schon aus wenigen Grundgleichungen lassen sich die meisten Zielkonflikte bei der Auslegung ablesen.</p>

  <p>Ausgehend von den <strong>zentralen MEMS-Parametern</strong> leite ich die Zusammenhänge für Empfindlichkeit, Zeitkonstante und rauschäquivalente Temperaturdifferenz (NETD) her. Anschließend untersuche ich, wie sich <strong>VO₂ mit thermischer Hysterese</strong> als Thermistormaterial auswirken könnte und welche Effekte im Bild zu erwarten wären.</p>

  <hr>

  <h3>1) Die drei Umwandlungsschritte im Mikrobolometerpixel</h3>
  <p>Ein Mikrobolometerpixel erfüllt drei Aufgaben.</p>
  <ol>
    <li>Es <strong>absorbiert Infrarotstrahlung</strong> im relevanten Spektralbereich.</li>
    <li>Die absorbierte Leistung führt zu einem <strong>Temperaturanstieg</strong>.</li>
    <li>Ein Thermistor wandelt den Temperaturanstieg in ein <strong>elektrisches Signal</strong> um.</li>
  </ol>
  <p>Daraus ergeben sich drei Ansatzpunkte für die Auslegung.</p>
  <ul>
    <li>Optisch ist der Absorptionsgrad \(\eta\) entscheidend.</li>
    <li>Thermisch sind der Wärmeleitwert \(G_{th}\) und die Wärmekapazität \(C_{th}\) maßgeblich.</li>
    <li>Elektrisch bestimmen der Widerstand \(R\) und sein Temperaturkoeffizient (TCR) \(\alpha = \frac{1}{R}\frac{dR}{dT}\) die Umwandlung.</li>
  </ul>

  <hr>

  <h3>2) Die wichtigsten thermischen MEMS-Parameter und ihre Funktion</h3>
  <h4>2.1 Wärmebilanz eines Systems erster Ordnung</h4>
  <p>Mit \(\Delta T(t) = T(t) - T_0\) bezeichne ich die Temperaturerhöhung des Pixels gegenüber dem Substrat.</p>
  <div class="formula-block">
    \[ C_{th}\frac{d(\Delta T)}{dt} + G_{th}\Delta T = P_{abs}(t) \]
  </div>
  <p>Für die absorbierte Leistung gilt</p>
  <div class="formula-block">
    \[ P_{abs}(t) = \eta\, P_{in}(t) \]
  </div>
  <p>Im <strong>stationären Zustand bzw. im Grenzfall niedriger Frequenzen</strong> ergibt sich</p>
  <div class="formula-block">
    \[ \Delta T = \frac{P_{abs}}{G_{th}} = \frac{\eta P_{in}}{G_{th}} \]
  </div>
  <p>Bei gleicher absorbierter Infrarotleistung steigt die Temperatur also umso stärker an, je kleiner \(G_{th}\) ist.</p>

  <h4>2.2 Thermische Zeitkonstante</h4>
  <div class="formula-block">
    \[ \tau = \frac{C_{th}}{G_{th}} \]
  </div>
  <p>Hier zeigt sich der zentrale Zielkonflikt.</p>
  <ul>
    <li>Ein kleinerer Wert von \(G_{th}\) erhöht die Empfindlichkeit, verlangsamt aber die Reaktion.</li>
    <li>Ein kleinerer Wert von \(C_{th}\) beschleunigt die Reaktion. Mechanische Anforderungen und Fertigungsverfahren begrenzen den Spielraum.</li>
  </ul>
  <p>Für eine hohe Bildrate muss \(\tau\) klein bleiben. Daher lässt sich \(G_{th}\) nicht beliebig verringern.</p>

  <hr>

  <h3>3) Wie der TCR die elektrische Umsetzung beeinflusst</h3>
  <p>Der Temperaturkoeffizient des elektrischen Widerstands (TCR) ist definiert als</p>
  <div class="formula-block">
    \[ \alpha = \frac{1}{R}\frac{dR}{dT} \]
  </div>
  <p>Im Kleinsignalfall ändert sich der Widerstand um</p>
  <div class="formula-block">
    \[ \Delta R = \alpha R \Delta T \]
  </div>
  <p>Setzt man das Ergebnis der Wärmebilanz ein, erhält man</p>
  <div class="formula-block">
    \[ \Delta R = \alpha R \frac{\eta P_{in}}{G_{th}} \]
  </div>
  <p>Der Wert von \(\alpha\) bestimmt unmittelbar, wie stark eine Temperaturänderung das elektrische Signal beeinflusst. Das thermische Modell selbst <strong>bleibt dabei unverändert</strong>. Die MEMS-Struktur bestimmt weiterhin \(G_{th}\), \(C_{th}\) und \(\tau\).</p>

  <hr>

  <h3>4) Empfindlichkeit einer einfachen Ausleseschaltung und Einfluss der elektrothermischen Rückkopplung</h3>
  <p>Als konkretes Beispiel verwende ich ein gängiges vereinfachtes Modell der Vorspannungsschaltung.</p>
  <ul>
    <li>Vorspannung \(V_b\)</li>
    <li>Pixelwiderstand \(R\)</li>
    <li>In Reihe geschalteter Lastwiderstand \(R_L\)</li>
    <li>Ausgangsspannung am Lastwiderstand \(R_L\) mit \(V_{out} = I R_L\)</li>
  </ul>
  <p>Für den Strom gilt</p>
  <div class="formula-block">
    \[ I = \frac{V_b}{R + R_L} \]
  </div>
  <p>Eine kleine Widerstandsänderung bewirkt eine Stromänderung von</p>
  <div class="formula-block">
    \[ \delta I = -\frac{V_b}{(R+R_L)^2}\,\delta R = -\frac{V_b}{(R+R_L)^2}\,\alpha R\,\delta T \]
  </div>
  <p>Die Ausgangsspannung ändert sich um</p>
  <div class="formula-block">
    \[ \delta V_{out} = R_L\,\delta I \]
  </div>
  <p>Vernachlässige ich die Rückkopplung durch Eigenerwärmung unter Vorspannung, kann ich direkt \(\delta T = \delta P_{abs}/G_{th}\) einsetzen. Die daraus resultierende Spannungsempfindlichkeit \(S_v = \left|\frac{dV_{out}}{dP_{abs}}\right|\) ist proportional zu \(|\alpha|/G_{th}\).</p>
  <p>Im realen Pixel führt die elektrische Verlustleistung \(P_b\) unter Vorspannung zur Erwärmung des Pixels und damit zu einer <strong>elektrothermischen Rückkopplung (ETF)</strong>. Diese lässt sich berücksichtigen, indem man \(G_{th}\) durch einen <strong>effektiven Wärmeleitwert</strong> ersetzt.</p>
  <div class="formula-block">
    \[ G_{eff} = G_{th} - \frac{dP_b}{dT} \]
  </div>
  <p>Bei angelegter Vorspannung gilt</p>
  <div class="formula-block">
    \[ P_b = I^2R = \frac{V_b^2 R}{(R+R_L)^2} \]
  </div>
  <p>Mit \( \frac{dR}{dT}=\alpha R \) folgt</p>
  <div class="formula-block">
    \[ \frac{dP_b}{dT} = \alpha P_b\frac{R_L - R}{R+R_L} \]
  </div>
  <p>Damit ergibt sich</p>
  <div class="formula-block">
    \[ G_{eff} = G_{th} - \alpha P_b\frac{R_L - R}{R+R_L} \]
  </div>
  <p>Die Spannungsempfindlichkeit bei niedrigen Frequenzen beträgt nun</p>
  <div class="formula-block">
    \[ S_v = \left|\frac{dV_{out}}{dP_{abs}}\right| = \frac{R_L V_b |\alpha| R}{(R+R_L)^2}\cdot \frac{1}{|G_{eff}|} \]
  </div>
  <p>Daraus folgen zwei wichtige Aussagen.</p>
  <ul>
    <li>Ein größerer Wert von \(|\alpha|\) erhöht unmittelbar die Empfindlichkeit.</li>
    <li>Auch die <strong>Stabilität</strong> des Pixels hängt von \(\alpha\) ab, da dieser Koeffizient in \(G_{eff}\) eingeht. Nähert sich \(G_{eff}\) dem Wert 0, wird das Pixel thermisch instabil oder reagiert sprunghaft.</li>
  </ul>

  <hr>

  <h3>5) Kurze Herleitung der NETD und Grenzen des Einflusses von \(\alpha\)</h3>
  <p>Die rauschäquivalente Temperaturdifferenz (NETD) ist die Temperaturänderung der beobachteten Szene, bei der das Signal-Rausch-Verhältnis SNR = 1 beträgt.</p>
  <p>Die Kettenregel verknüpft die Temperatur der Szene mit der Ausgangsspannung.</p>
  <div class="formula-block">
    \[ \frac{dV_{out}}{dT_{scene}} = \frac{dV_{out}}{dP_{abs}} \cdot \frac{dP_{abs}}{dT_{scene}} = S_v \cdot \eta \frac{dP_{in}}{dT_{scene}} \]
  </div>
  <p>Daraus ergibt sich</p>
  <div class="formula-block">
    \[ NETD = \frac{v_n}{\eta\, S_v \left|\frac{dP_{in}}{dT_{scene}}\right|} \]
  </div>
  <p>Entscheidend ist, wie man \(v_n\) modelliert. Am anschaulichsten finde ich die Einteilung in zwei Rauschklassen.</p>

  <h4>5.1 Klasse A – Rauschspannungen am Ausgang ohne proportionale Abhängigkeit von \(S_v\)</h4>
  <p>Diese Rauschbeiträge liegen bereits am elektrischen Ausgang an. Dazu gehören das Spannungsrauschen des Verstärkers oder der Ausleseschaltung, das Johnson-Rauschen und das 1/f-Rauschen. Die Integration über die Bandbreite \(B\) ergibt</p>
  <div class="formula-block">
    \[ v_{A}^2 = \int_0^B v_{out,0}^2(f)\,df \]
  </div>
  <p>Für ihren Beitrag zur NETD gilt die Proportionalität</p>
  <div class="formula-block">
    \[ NETD_A \propto \frac{1}{S_v} \propto \frac{|G_{eff}|}{|\alpha|} \]
  </div>
  <p>Unter diesen Bedingungen senkt ein <strong>größerer Wert von \(|\alpha|\)</strong> tatsächlich die NETD.</p>

  <h4>5.2 Klasse B – Leistungsschwankungen als rauschäquivalente Leistung (NEP) am thermischen Eingang</h4>
  <p>Diese Beiträge entstehen als Leistungsschwankungen, die über \(S_v\) in eine Rauschspannung am Ausgang übergehen. Typische Beispiele sind thermisches Fluktuationsrauschen (TFN) und Photonenrauschen. Für die spektrale Leistungsdichte der Rauschspannung am Ausgang erhält man \(S_v^2 NEP_{in}^2(f)\) und damit</p>
  <div class="formula-block">
    \[ v_{B}^2 = S_v^2 \int_0^B NEP_{in}^2(f)\,df \]
  </div>
  <p>Bei der Berechnung der NETD kürzt sich \(S_v\) heraus.</p>
  <div class="formula-block">
    \[ NETD_B = \frac{\sqrt{\int_0^B NEP_{in}^2(f)\,df}}{\eta\left|\frac{dP_{in}}{dT_{scene}}\right|} \]
  </div>
  <p><strong>Für \(\alpha\) ergibt sich damit eine wichtige Einschränkung.</strong> Überwiegt das Rauschen der Klasse B, ist die NETD <strong>nahezu unabhängig von \(\alpha\)</strong>.</p>
  <p>Eine häufig verwendete Näherung für das thermische Fluktuationsrauschen lautet</p>
  <div class="formula-block">
    \[ NEP_{TFN} = \sqrt{4 k_B T^2 G_{th}} \]
  </div>
  <p>Daraus ergibt sich eine thermisch bedingte Untergrenze, die sich durch eine Änderung von \(\alpha\) nicht unterschreiten lässt.</p>

  <h4>5.3 Gesamtbeitrag beider Rauschklassen</h4>
  <div class="formula-block">
    \[ NETD^2 = \frac{\int_0^B v_{out,0}^2(f)\,df}{\eta^2 S_v^2\left(\frac{dP_{in}}{dT_{scene}}\right)^2} + \frac{\int_0^B NEP_{in}^2(f)\,df}{\eta^2\left(\frac{dP_{in}}{dT_{scene}}\right)^2} \]
  </div>
  <p>Nur der erste Term enthält \(1/S_v^2\). Daher verringert sich nur dieser Beitrag unmittelbar, wenn \(|\alpha|\) zunimmt.</p>

  <hr>

  <h3>6) Werden auch ungekühlte Detektoren temperaturgeregelt?</h3>
  <p>Ein Mikrobolometer-Fokalebenenarray (FPA) heißt „ungekühlt“, weil es ohne Kühlung auf kryogene Temperaturen auskommt. In der Praxis können dennoch Temperatursensoren auf dem Chip mit Kompensationsmodellen, eine regelmäßige Kalibrierung und bei Bedarf eine leichte Temperaturstabilisierung, etwa durch einen thermoelektrischen Kühler (TEC), zum Einsatz kommen.</p>

  <hr>

  <h3>7) Wie wirkt sich die thermische Hysterese eines VO₂-Thermistors aus?</h3>
  <p>VO₂ ist interessant, weil sich \(R(T)\) in der Nähe des Metall-Isolator-Übergangs sehr steil ändern kann. Das lässt einen sehr hohen effektiven Wert von \(|\alpha|\) erwarten. Allerdings zeigt VO₂ typischerweise eine <strong>thermische Hysterese</strong>.</p>
  <p>Mathematisch genügt die eindeutige Funktion \(R = R(T)\) dann nicht mehr. Zusätzlich ist der jeweilige Ast der Hysteresekurve zu berücksichtigen.</p>
  <div class="formula-block">
    \[ R = R(T,\text{branch}),\quad \alpha = \alpha(T,\text{branch}) \]
  </div>

  <h4>7.1 Auswirkungen auf die Pixelparameter</h4>
  <ul>
    <li><strong>Die Empfindlichkeit hängt von der thermischen Vorgeschichte ab.</strong> Der Wert von \(S_v\) unterscheidet sich beim Aufheizen und Abkühlen.</li>
    <li><strong>In der Nähe des Übergangs geht die Linearität verloren.</strong> Schon eine kleine Temperaturänderung \(\Delta T\) kann einen Sprung auslösen.</li>
    <li><strong>Das dynamische thermische Verhalten kann sich ändern.</strong> Effekte, die der Aufnahme oder Abgabe latenter Wärme ähneln, erhöhen \(C_{eff}\) und damit \(\tau\).</li>
    <li><strong>Die ETF kann leichter zu Instabilitäten führen.</strong> Bei großem \(|\alpha|\) kann sich \(G_{eff}\) der Stabilitätsgrenze nähern.</li>
  </ul>

  <h4>7.2 Auswirkungen auf das Rauschen</h4>
  <p>In der Nähe eines Phasenübergangs kann die Schicht verstärktes 1/f-Rauschen und zufälliges Telegrafenrauschen (RTN) zeigen. Unterschiede in \(T_c\) und Hysteresebreite von Pixel zu Pixel können zudem das ortsfeste Musterrauschen (FPN) verstärken.</p>

  <h4>7.3 Mögliche Bildeffekte an konkreten Beispielen</h4>
  <p><strong>(1) Nachbilder oder „thermisches Gedächtnis“.</strong> Ein heller Handabdruck bleibt länger im Bild sichtbar, als allein aufgrund der Wärmediffusion zu erwarten wäre.</p>
  <p><strong>(2) Flackernde Bildpunkte durch das Umschalten von Domänen.</strong> Nahe dem Phasenübergang von VO₂ wechseln einzelne Pixel zwischen zwei Helligkeitsstufen.</p>
  <p><strong>(3) Abgestufte Grauwerte.</strong> In Bereichen mit einem gleichmäßigen Grauverlauf bilden sich deutlich abgegrenzte Stufen.</p>
  <p><strong>(4) Richtungsabhängige radiometrische Messwerte.</strong> Dieselbe Szene erscheint unterschiedlich, je nachdem, ob sich das System gerade erwärmt oder abkühlt.</p>
  <p><strong>(5) Temperaturabhängiges FPN.</strong> Das räumliche Muster der Ungleichmäßigkeiten ändert sich stark mit der Umgebungstemperatur.</p>

  <h4>7.4 Wann kann die Hysterese von VO₂ von Vorteil sein?</h4>
  <p>Bei der Erkennung von Ereignissen oder Schwellenwertüberschreitungen, bei der Kontrastverstärkung und in der neuromorphen Sensorik lassen sich die Nichtlinearität und der Gedächtniseffekt von VO₂ gezielt nutzen.</p>

  <hr>

  <h3>8) Was ich bei der Beurteilung eines Pixels im Blick behalte</h3>
  <ul>
    <li>Die <strong>thermischen Eigenschaften der MEMS-Struktur</strong> bestimmen \(\Delta T = P_{abs}/G_{th}\) und \(\tau = C_{th}/G_{th}\).</li>
    <li>Der <strong>Thermistor</strong> bestimmt die Widerstandsänderung \(\Delta R = \alpha R \Delta T\) und damit die Empfindlichkeit.</li>
    <li>Eine <strong>Verbesserung der NETD über \(\alpha\)</strong> ist nur dann möglich, wenn die Rauschspannungen am Ausgang dominieren.</li>
    <li>Die <strong>Hysterese von VO₂</strong> führt zu einem nichtlinearen Pixelverhalten, das von der thermischen Vorgeschichte abhängt.</li>
  </ul>

  <hr>
