# Datenschutzerklärung — Hecate Viewer (Apple TV und Android)

**Gültig ab:** 18.06.2026
**Entwickler:** Matthias Morath

*Diese Seite gilt für Hecate Viewer auf Apple TV und auf Android. Die Abschnitte bis „Ihre Wahlmöglichkeiten“ beschreiben Apple TV; was auf Android anders ist, steht unter [Android (Google Play)](#android-google-play).*

Die Hecate-App für Apple TV ist ein **rein lesender Viewer**. Sie verbindet
sich mit einem von Ihnen konfigurierten MQTT-Broker und **zeigt** die dort
veröffentlichten Assets an. Sie ist ein Abonnent, kein Sensor.

## Was wir erheben

**Nichts.** Der Viewer:

- hat **keine Kamera** und nimmt keine Bilder auf;
- fragt **keinen Standort** ab und speichert keine GPS-Daten;
- hat **keine Benutzerkonten** und fragt keine persönlichen Daten ab;
- betreibt **keine Analyse-, Werbe- oder Tracking-Dienste Dritter**.

Es gibt **kein vom Entwickler betriebenes Backend**. Der Entwickler erhält
keine Ihrer Daten.

## Was er anzeigt

Die App **abonniert** den Broker, auf den Sie sie richten, und zeigt die
empfangenen Asset-Daten — die Objekte, ihren Zustand und die Standort- oder
Profilinformationen, die der Broker bereits hält. Diese Daten entstehen
anderswo (in der Erfassungs-App) und unterliegen vollständig **Ihrem** Broker
und seinen Berechtigungen. Der Viewer erzeugt sie weder noch speichert er sie
dauerhaft; er rendert den Live-Strom, solange er läuft.

## Wohin die Daten gehen

Nirgendwohin Neues. Der Viewer **liest** nur von Ihrem Broker. Er
veröffentlicht nie, schreibt nie und überträgt keine Daten an den Entwickler
oder Dritte.

## Speicherung und Sicherheit

- Die App behält nur die **Broker-Verbindungseinstellungen**, die Sie auf dem
  Gerät eingeben, um sich wieder verbinden zu können. Passwörter liegen im
  Schlüsselbund der Plattform — nie im Klartext, nie in Protokollen.
- Verbindungen zum Broker können **TLS** (`mqtts`) nutzen, sodass Daten
  während der Übertragung verschlüsselt sind.

## Ihre Wahlmöglichkeiten

Weil der Viewer nichts erhebt, gibt es nichts abzubestellen, zu exportieren
oder zu löschen — außer den Broker-Verbindungseinstellungen, die Sie jederzeit
auf dem Gerät ändern oder entfernen können. Die angezeigten Asset-Daten
unterliegen den Aufbewahrungs- und Zugriffsregeln *Ihres* Brokers.

## Android (Google Play)

Hecate Viewer für Android gibt es kostenlos aus **Google Play**. Er liest wie
oben nur von Ihrem Broker und veröffentlicht dort nichts. Es gibt kein Abo,
keinen Lizenzserver und kein Konto. Anders als auf Apple TV:

- **Ihr Standort (optional):** Wenn Sie es erlauben, zeigt die Karte Ihre
  Position als Punkt („Sie sind hier“). Der Standort bleibt auf dem Gerät und
  wird nirgendwohin gesendet, weder an den Broker noch an uns. Ohne Erlaubnis
  funktioniert der Viewer vollständig.
- **Kamera (optional):** nur zum Scannen eines QR-Codes (z. B. Einrichtung oder
  Apple TV). Die Bilder werden auf dem Gerät dekodiert und nie gespeichert oder
  gesendet.
- **An ein Apple TV senden (optional):** Wählen Sie es, geht die
  Broker-Konfiguration einschließlich Passwort **einmal**, verschlüsselt
  (ChaCha20-Poly1305), über Ihr **lokales Netz** direkt an das Apple TV, dessen
  QR-Code Sie gescannt haben, nicht über das Internet und nicht über uns.
- **Speicherung:** Die empfangenen Assets hält der Viewer nur im
  Arbeitsspeicher. Das Broker-Passwort ist mit einem nicht exportierbaren
  Schlüssel im **Android-Keystore** verschlüsselt; die automatische Sicherung
  von Android ist für die App abgeschaltet.

### Die Karte

Die Live-Karte zeigt Assets mit Standort auf Vektorkacheln von **OpenFreeMap**, betrieben von Hyperknot Software
Kft. (Ungarn, EU); als CDN kann Cloudflare dienen. Jeder Kachelabruf nennt dem
Kartendienst den Kartenausschnitt und damit ungefähr, wo die angezeigten Assets sind und, wenn die Karte ihn zeigt, Ihr eigener Standort, und wie jeder
Abruf im Netz Ihre IP-Adresse. Asset-Daten und eine Kennung von uns gehen nicht
mit. OpenFreeMap protokolliert nach eigener Aussage keine IP-Adressen, außer
befristet bis zu 30 Tage bei Sicherheitsvorfällen. Die Karte zeichnet die
quelloffene Bibliothek MapLibre Native, ohne Telemetrie.

## Kinder

Hecate ist ein professionelles Werkzeug und richtet sich nicht an Kinder.

## Änderungen dieser Erklärung

Ändert sich der Datenumgang der App, wird diese Seite aktualisiert.
