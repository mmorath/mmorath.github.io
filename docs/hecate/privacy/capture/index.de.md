---
description: "Datenschutzerklärung von Hecate Capture: welche Anlagendaten, GPS-Standorte und Geräte-Kennungen die App verarbeitet und warum es kein Backend gibt."
---

# Datenschutzerklärung — Hecate Capture

**Gültig ab:** 29.12.2026
**Entwickler:** Matthias Morath

Hecate ist ein Feldwerkzeug zur Geo-Referenzierung physischer Objekte. Es
erfasst nur, was zur Identifizierung und Lokalisierung der von Ihnen erfassten
Assets erforderlich ist. Es gibt **kein vom Entwickler betriebenes Backend** und
**keine Analyse- oder Tracking-Dienste Dritter**. Was Google ML Kit in der
Android-App sendet, steht unter [Android](#android).

## Was wir erfassen

Was die App erfasst, wird **ausschließlich durch das Profil** bestimmt, das die
Administratorin oder der Administrator Ihrer Organisation einrichtet — ein Profil
ist ein anpassbares Formular, das die Felder und Scans für einen Anwendungsfall
beschreibt. **Wir als Entwickler erstellen diese Profile nicht und sehen weder
die von Ihnen verwendeten Profile noch die damit erfassten Daten.** Was eine
konkrete Installation erfasst, entscheidet daher *Ihr* Administrator, nicht wir.

Bei einem typischen Profil verarbeitet die App:

- **Asset-Daten**, die Sie eingeben oder scannen (z. B. Serien-, Auftragsnummer,
  Typ).
- **Den genauen GPS-Standort** zum Zeitpunkt der Erfassung — *nur, wenn Sie die
  Standortberechtigung erteilen*. Sie können diese jederzeit in den
  iOS-Einstellungen verweigern oder widerrufen; die App funktioniert auch ohne.

## Wohin die Daten gehen

Asset-Daten werden **ausschließlich an den von Ihnen konfigurierten
MQTT-Broker** gesendet. Diesen Broker wählen und kontrollieren Sie selbst. Der
Entwickler betreibt keinen Server, erhält keine Ihrer Daten und sieht weder die
von Ihnen verwendeten Profile noch die damit erfassten Assets. Es gibt keine
Werbung, kein Profiling und kein App- oder Website-übergreifendes Tracking.
„Verbindung testen“ sendet dem Broker eine kleine Testnachricht ohne Ihre Daten,
die er nicht aufbewahrt.

### Was Apple erhält (iPhone, iPad, Mac)

- **Für die Karte.** Zeigt ein Asset-Detail einen Standort, lädt die Karte ihre
  Kacheln von Apple. Jeder Abruf nennt Apple den gezeigten Kartenausschnitt und
  damit ungefähr, wo das Asset ist, und wie jeder Abruf im Netz Ihre IP-Adresse.
- **Eine gesuchte Adresse.** Legen Sie auf dem Mac den Standort der Scan-Station
  über die Adresssuche fest, geht der Suchtext an Apple.
- **Für den Kauf.** Das Abo läuft über den App Store. Zahlung und Kaufbeleg
  verarbeitet Apple; wir sehen keine Zahlungsdaten.

## Speicherung und Sicherheit

- Assets werden **auf Ihrem Gerät gespeichert**, bis Sie sie löschen.
- Das Broker-**Passwort wird im iOS-Schlüsselbund** gespeichert — niemals im
  Klartext und niemals in Protokollen.
- Verbindungen zum Broker können **TLS** (`mqtts`) nutzen, sodass Daten während
  der Übertragung verschlüsselt sind.
- Das **Ereignisprotokoll** bleibt auf dem Gerät. Es enthält kein Passwort und
  keine Feldwerte von Assets, kann aber Name, Adresse und Topics eines Brokers
  und Asset-Kennungen nennen.

## Weitergabe von Daten

Wir **verkaufen, vermieten oder teilen Ihre Daten nicht** mit Dritten.
Asset-Daten überträgt die App nur an **Ihren eigenen** MQTT-Broker, in Ihrem
Auftrag und auf Ihre Veranlassung. Was Apple und, auf Android, OpenFreeMap und
Google beim Betrieb der App erhalten, steht auf dieser Seite.

## Ihre Wahlmöglichkeiten

- **Standort:** jederzeit in iOS-Einstellungen → Datenschutz erteilen,
  verweigern oder widerrufen.
- **Fotos:** keine. Hecate Capture **kann** kein Foto aufnehmen — die Fähigkeit wurde
  entfernt, nicht abgeschaltet: ein Foto kann nicht zu einem MQTT-Broker reisen, und
  Hecate betreibt kein Bild-Backend. Einen QR-Code *aus* einem gewählten Foto zu lesen
  ist etwas anderes: das Bild wird auf dem Gerät dekodiert, nie gespeichert oder gesendet.
- **Löschung:** Sie können jedes Asset jederzeit auf dem Gerät löschen. Bereits
  an Ihren Broker gesendete Daten unterliegen der Aufbewahrung *Ihres* Brokers.

## Support-Bericht

Eine einzige Ausnahme zu allem oben, und sie liegt jedes Mal bei Ihnen:

Wenn Sie in der App „Fehler melden“ oder „An Hecate senden“ wählen, erstellt die
App einen Bericht über den Fehler. Darin stehen App und Version, Gerätetyp und
Systemversion, Sprache, Region und Zeitzone, Ihr Plan, die Ereignisse der
letzten Stunde und, wenn Sie eine Floating-Lizenz Ihres Unternehmens nutzen,
eine zufällige Support-Kennung des Lizenzpools. Dazu kommen Ihre Antworten auf
zwei freiwillige Fragen und, wenn Sie eine Antwort möchten, Ihre
Rückmeldeadresse. Passwörter, Zugangsdaten, Broker-Adressen, Topics, Asset- und
Gerätekennungen, Profilnamen, Fotos, Standorte und erfasste Werte sind nicht
enthalten oder werden vorher geschwärzt. Lizenzdateien sind nie enthalten.

Sie sehen den ganzen Bericht, bevor er Ihr Gerät verlässt, und senden ihn selbst
aus Ihrem E-Mail-Programm an support@hecateapps.com. Die App sendet nichts von
allein. Es gibt keine Telemetrie und keine Nutzungsdaten.

Die E-Mail erreicht das Postfach von Hecate und wird in unser Ticketsystem
(Odoo) übernommen, das ein Hosting-Dienstleister für uns betreibt. Dort entsteht
ein Ticket mit den Angaben aus dem Bericht, damit wir Ihre Anfrage bearbeiten
können. Ein Bericht, der sich nicht verarbeiten lässt (beschädigt, zu groß,
widersprüchlich), wird höchstens 30 Tage zurückgehalten und dann gelöscht. Den
Bericht am Ticket löschen wir 24 Monate nach Abschluss Ihrer Anfrage.

Auch ein geschwärzter Bericht ist nicht anonym: Ihre E-Mail-Adresse, Ihre
Rückmeldeadresse und die Support-Kennung sind personenbezogene Daten oder lassen
sich auf Personen beziehen. Die Support-Kennung ist weder Schlüssel noch
Passwort. Sie gewährt keine Lizenz, keinen Zugang und keine Auskunft; wir ordnen
damit Ihre Anfrage nur vorläufig dem Lizenzpool Ihres Unternehmens zu, und ein
Mensch prüft das. Die E-Mail ist auf dem Transportweg verschlüsselt, aber nicht
Ende-zu-Ende.

Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Sie als Kunde mit Vertrag
anfragen, sonst lit. f DSGVO (unser berechtigtes Interesse, Ihre Anfrage zu
beantworten). Ihre Rechte auf Auskunft, Berichtigung und Löschung bestehen
unverändert; schreiben Sie an info@hecateapps.com.

Wie der Bericht aussieht, Schritt für Schritt: [So funktioniert der Bericht aus der App](https://hecateapps.tertius.agenterp.com/de/hecate/support/report/).

## Android

Hecate Capture für Android gibt es aus **Google Play** (Telefone) und, von Ihrer
IT verteilt, für Handhelds wie den Honeywell CT47. Was oben steht, gilt auch
dort, mit diesen Unterschieden:

- **Standort (optional):** nur, wenn Sie es erlauben, beim Speichern einer
  Erfassung und nur im Vordergrund, nie im Hintergrund. Sie können die
  Berechtigung in den Android-Einstellungen jederzeit widerrufen; ohne sie wird
  ohne Standort gespeichert.
- **Kamera (optional):** nur zum Scannen von Codes. Die Bilder werden auf dem
  Gerät dekodiert und nie gespeichert oder gesendet.
- **Google ML Kit:** liest die Codes auf dem Gerät und schickt weder Bilder noch
  Code-Inhalte an Google. Nach [Angaben von Google](https://developers.google.com/ml-kit/android-data-disclosure)
  sendet es aber technische Nutzungs- und Diagnosedaten an Google: Angaben zu
  Gerät und App, eine Kennung dieser Installation, Leistungswerte und
  Fehlercodes.
- **Karte und Standort:** Apple erhält von der Android-App nichts. Die Karte
  kommt von OpenFreeMap (unten); den Standort bestimmen die Google-Play-Dienste
  des Geräts.
- **Broker-Passwort:** verschlüsselt mit einem nicht exportierbaren Schlüssel im
  **Android-Keystore**, nie im Klartext. Die automatische Sicherung von Android
  (Google Drive, Gerätewechsel) ist für die App abgeschaltet.

### Die Karte

Das Asset-Detail zeigt den Standort eines Assets auf Vektorkacheln von **OpenFreeMap**, betrieben von Hyperknot Software
Kft. (Ungarn, EU); als CDN kann Cloudflare dienen. Jeder Kachelabruf nennt dem
Kartendienst den Kartenausschnitt und damit ungefähr, wo das Asset ist, und wie jeder
Abruf im Netz Ihre IP-Adresse. Asset-Daten und eine Kennung von uns gehen nicht
mit. OpenFreeMap protokolliert nach eigener Aussage keine IP-Adressen, außer
befristet bis zu 30 Tage bei Sicherheitsvorfällen. Die Karte zeichnet die
quelloffene Bibliothek MapLibre Native, ohne Telemetrie. Kacheln werden nur geladen, solange ein Asset-Detail mit Standort offen ist; ein Asset ohne Standort lädt keine Karte.

### Abo über Google Play

Das Abo der Fassung aus Google Play läuft über **Google Play Billing**.
Zahlung, Google-Konto und Kaufbeleg verarbeitet Google nach seiner eigenen
Datenschutzerklärung; wir sehen keine Zahlungsdaten. Die App fragt Google Play
nur, ob ein Abo aktiv ist. Nichts über Ihre Profile, Erfassungen oder Ihren
Broker geht an Google.

### Lizenzserver Ihres Unternehmens (optional)

Neben dem Abo über Google Play kann die App einen Platz vom **Lizenzserver
Ihres Unternehmens** belegen. Dafür übernehmen Sie die Adresse des Servers und
einen Beitritts-Token, die Ihnen Ihre IT gibt (per QR-Code, Bild, Datei oder von
Hand). Die App spricht dann über eine mit TLS verschlüsselte Verbindung mit
diesem Server und nennt ihm nur: die App und ihre Version, eine zufällige
Kennung dieser Installation, den Beitritts-Token und den Gerätenamen, den Sie
beim Beitritt bestätigen (vorbelegt mit der Modellbezeichnung des Geräts,
änderbar). Keine Erfassungen, keine Profile, keinen Standort und keine
Broker-Zugangsdaten. **Den Lizenzserver betreibt die IT Ihres Unternehmens,
nicht wir; diese Angaben erreichen uns nie.** Der Beitritts-Token liegt
verschlüsselt (Android-Keystore) auf dem Gerät. Ohne Lizenzserver findet keine
dieser Verbindungen statt.

<!-- desktop-privacy:start — generated by tools/desktop_privacy.py from hecate-meta docs/specs/legal/de.md; edit there, not here -->

## Desktop-Anwendung (Windows, macOS, Linux)

Dies ist die Datenschutzerklärung der Desktop-Anwendungen von Hecate, Capture
und Admin für Windows, macOS und Linux. Es gibt kein eigenes gehostetes
Backend: Ihre Daten gehen an den MQTT-Broker, den Sie eintragen, und wer diesen
Broker betreibt, ist dafür verantwortlich.

### Was wir erfassen

Die Asset-Daten, die Sie eingeben oder scannen, und — wenn Sie ihn eintragen —
den Standort der Station, den Sie einmal von Hand festlegen; er wird jeder
Erfassung beigefügt. Die Anwendung liest keinen Gerätestandort aus, nimmt keine
Fotos auf und erhebt keine Analyse- oder Werbekennungen.

### Berechtigungen

Die Desktop-Anwendungen fragen keine Berechtigungen ab: keine Kamera, kein
Standort, kein Bluetooth, kein Zugriff auf Ihre Fotos. Ein Scanner meldet sich
beim Betriebssystem als Tastatur oder als serielle Schnittstelle; die Anwendung
liest nur, was er ihr schickt.

### Wohin die Daten gehen

Erfassungen und Profile gehen ausschließlich an den MQTT-Broker, den Sie
eintragen — verschlüsselt über TLS, solange Sie TLS nicht für einen Broker ohne
Verschlüsselung selbst abschalten. Bei jedem Verbinden hinterlegt die Anwendung
dort eine Statusmeldung: online oder offline, die Anwendung, ihre Versionen, das
Betriebssystem und eine zufällige Kennung. Der Broker bewahrt diese Meldung auf.
„Verbindung testen“ sendet ihm eine kleine Testnachricht ohne Ihre Daten, die er
nicht aufbewahrt. Es gibt kein Hecate-Backend und keine Analyse-, Werbe- oder
Tracking-Dienste Dritter. Eine Lizenzdatei wird ohne Netz geprüft. Betreibt Ihr
Unternehmen einen Lizenzserver, fragt die Anwendung dort über eine mit TLS
verschlüsselte Verbindung nach einem Platz und nennt dafür nur die Anwendung,
eine zufällige Kennung dieser Installation und den Zugangsschlüssel aus der
Einrichtung — keine Erfassungen, keine Profile, keinen Benutzer- oder
Rechnernamen. Den Lizenzserver betreibt Ihr Unternehmen, nicht Hecate. Was mit
den Daten geschieht, nachdem sie Ihren Broker erreicht haben, bestimmt dessen
Betreiber, nicht Hecate. Ein Support-Bericht erreicht Hecate nur, wenn Sie ihn
selbst aus Ihrem E-Mail-Programm an support@hecateapps.com senden, nachdem Sie
ihn vollständig gesehen haben. Bei uns wird er als Ticket in unserem
Ticketsystem gespeichert (siehe „Support-Bericht“ und „Aufbewahrung &
Löschung“).

### Support-Bericht

Wenn Sie in der App „Fehler melden“ oder „An Hecate senden“ wählen, erstellt die
App einen Bericht über den Fehler. Darin stehen App und Version, Gerätetyp und
Systemversion, Sprache, Region und Zeitzone, Ihr Plan, die Ereignisse der
letzten Stunde und, wenn Sie eine Floating-Lizenz Ihres Unternehmens nutzen,
eine zufällige Support-Kennung des Lizenzpools. Dazu kommen Ihre Antworten auf
zwei freiwillige Fragen und, wenn Sie eine Antwort möchten, Ihre
Rückmeldeadresse. Passwörter, Zugangsdaten, Broker-Adressen, Topics, Asset- und
Gerätekennungen, Profilnamen, Fotos, Standorte und erfasste Werte sind nicht
enthalten oder werden vorher geschwärzt. Lizenzdateien sind nie enthalten.

Sie sehen den ganzen Bericht, bevor er Ihr Gerät verlässt, und senden ihn selbst
aus Ihrem E-Mail-Programm an support@hecateapps.com. Die App sendet nichts von
allein. Es gibt keine Telemetrie und keine Nutzungsdaten.

Die E-Mail erreicht das Postfach von Hecate und wird in unser Ticketsystem
(Odoo) übernommen, das ein Hosting-Dienstleister für uns betreibt. Dort entsteht
ein Ticket mit den Angaben aus dem Bericht, damit wir Ihre Anfrage bearbeiten
können. Ein Bericht, der sich nicht verarbeiten lässt (beschädigt, zu groß,
widersprüchlich), wird höchstens 30 Tage zurückgehalten und dann gelöscht. Den
Bericht am Ticket löschen wir 24 Monate nach Abschluss Ihrer Anfrage.

Auch ein geschwärzter Bericht ist nicht anonym: Ihre E-Mail-Adresse, Ihre
Rückmeldeadresse und die Support-Kennung sind personenbezogene Daten oder lassen
sich auf Personen beziehen. Die Support-Kennung ist weder Schlüssel noch
Passwort. Sie gewährt keine Lizenz, keinen Zugang und keine Auskunft; wir ordnen
damit Ihre Anfrage nur vorläufig dem Lizenzpool Ihres Unternehmens zu, und ein
Mensch prüft das. Die E-Mail ist auf dem Transportweg verschlüsselt, aber nicht
Ende-zu-Ende.

Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Sie als Kunde mit Vertrag
anfragen, sonst lit. f DSGVO (unser berechtigtes Interesse, Ihre Anfrage zu
beantworten). Ihre Rechte auf Auskunft, Berichtigung und Löschung bestehen
unverändert; schreiben Sie an info@hecateapps.com.

### Die Karte

Das Asset-Detail zeigt den Standort eines Assets auf Vektorkacheln von
OpenFreeMap, betrieben von Hyperknot Software Kft. (Ungarn, EU); als CDN kann
Cloudflare dienen. Capture fragt OpenFreeMap nach dem aktuellen Kartenstand und
nach den Kacheln, und nur, solange ein Detail offen ist; Liste und Erfassung
rufen keine Kacheln ab. Jeder Kachelabruf nennt dem Kartendienst den
Kartenausschnitt und damit ungefähr, wo das Asset ist, und wie jeder Abruf im
Netz Ihre IP-Adresse. OpenFreeMap protokolliert nach eigener Aussage keine
IP-Adressen, außer befristet bis zu 30 Tage bei Sicherheitsvorfällen. Der Abruf
trägt keine Kennung dieser Installation, nur den Namen der Anwendung und ihre
Version. Hat das Asset keinen Standort, wird keine Kachel abgerufen. Geladene
Kacheln liegen im Cache-Verzeichnis des Betriebssystems, das es jederzeit leeren
darf. „Im Browser öffnen“ übergibt den Standort des Assets an openstreetmap.org,
und erst, wenn Sie es wählen.

### Speicherung & Sicherheit

Einstellungen, Profile, Ihre Erfassungen, die Lizenz oder der zuletzt erhaltene
Platz und das Ereignisprotokoll liegen als Dateien im Benutzerverzeichnis dieses
Rechners. Das Broker-Passwort und der Zugang zum Lizenzserver liegen im
Schlüsselbund des Betriebssystems — macOS-Schlüsselbund,
Windows-Anmeldeinformationsverwaltung oder Secret Service unter Linux —, nie im
Klartext in einer Datei und nie im Protokoll. Das Ereignisprotokoll bleibt auf
dem Rechner, bis Sie es selbst speichern und weitergeben; Passwörter und
Zugangsdaten werden dabei ersetzt.

### Aufbewahrung & Löschung

Sie steuern die Aufbewahrung auf dem Rechner: Löschen Sie eine Erfassung oder
ein Profil, wird es aus dem lokalen Speicher entfernt; beim Löschen einer
Erfassung werden auch ihre ausstehenden Sendungen abgebrochen. Das
Ereignisprotokoll hält höchstens zwei Dateien von je etwa einem Megabyte und
überschreibt die ältere. Was Ihren Broker bereits erreicht hat, bewahrt er nach
seiner Konfiguration auf; Hecate kann es dort nicht für Sie löschen. Einen
Support-Bericht, den Sie uns geschickt haben, bewahren wir als Ticket bis 24
Monate nach Abschluss Ihrer Anfrage auf; ein Bericht, der sich nicht verarbeiten
lässt, liegt höchstens 30 Tage in einer Quarantäne. Auf Ihrem Gerät wird dadurch
nichts gelöscht; aus Ihrem Gesendet-Ordner löschen nur Sie.

### Drittanbieter

Capture ist aus quelloffenen Rust-Bibliotheken gebaut, darunter rumqttc für die
Verbindung zum Broker und walkers für die Karte im Asset-Detail; die
vollständige Liste mit ihren Lizenzen und die Namensnennung der Kartendaten
stehen unter „Über“. Es sind keine Analyse-, Werbe- oder Tracking-Bibliotheken
enthalten. Die einzigen Netzwerkziele sind der Broker, den Sie eintragen, der
Kartendienst OpenFreeMap und — wenn Ihr Unternehmen einen betreibt — dessen
Lizenzserver.

### Ihre Rechte

Da Ihre Daten auf Ihrem Rechner und auf Ihrem Broker liegen, können Sie die
meisten Datenschutzrechte direkt ausüben — Einträge in der Anwendung ansehen und
bearbeiten, vom Rechner löschen und die Aufbewahrung auf Ihrem Broker verwalten
(Auskunft, Berichtigung, Löschung). Für alles Weitere wenden Sie sich an den
unten genannten Verantwortlichen. Je nach Wohnort haben Sie zudem das Recht,
sich bei einer Datenschutzbehörde zu beschweren. Für einen Support-Bericht, den
Sie uns geschickt haben, können Sie bei uns Auskunft, Berichtigung und Löschung
verlangen (info@hecateapps.com). Weil die Absenderadresse einer E-Mail nicht
beweist, wer sie geschrieben hat, prüfen wir vorher, dass die Anfrage von Ihnen
kommt.

### Verantwortlicher & Kontakt

Hecate wird von MMM Software & Consulting entwickelt. Wenn Sie Hecate mit Ihrem
eigenen Broker betreiben, sind Sie (bzw. Ihre Organisation) für die erfassten
Daten verantwortlich. Fragen zu dieser Erklärung: per E-Mail an
info@hecateapps.com. Stand: Dezember 2026.

<!-- desktop-privacy:end -->

## Kinder

Hecate ist ein professionelles Feld-Werkzeug und richtet sich nicht an Kinder.

## Änderungen dieser Erklärung

Ändert sich der Datenumgang der App, werden diese Seite und der In-App-Bildschirm
**Einstellungen → Datenschutz** gemeinsam aktualisiert.
