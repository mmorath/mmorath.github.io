---
description: "Datenschutzerklärung von Hecate Admin: kein Standort, kein Backend, Kamera nur zum Scannen; das Broker-Passwort bleibt im Schlüsselspeicher des Geräts."
---

# Datenschutzerklärung — Hecate Admin

**Gültig ab:** 29.12.2026
**Entwickler:** Matthias Morath

Hecate Admin ist ein **Authoring-Werkzeug**. Mit ihm werden die **Profile**
erstellt und veröffentlicht, die die Erfassungs-App konfigurieren, und die
Verbindung zu Ihrem MQTT-Broker eingerichtet. Es ist keine App zur
Datenerhebung. Was Google ML Kit in der Android-App sendet, steht unter
[Android](#android).

## Was wir erheben

**Nichts über Sie.** Die Admin-App:

- fragt **keinen Standort** ab;
- nutzt die **Kamera nur**, wenn Sie einen Code scannen, etwa einen
  Einrichtungs- oder Profil-QR-Code; Bilder werden weder gespeichert noch
  gesendet;
- betreibt **keine Analyse-, Werbe- oder Tracking-Dienste Dritter**;
- sendet **nichts** an den Entwickler — es gibt **kein gehostetes Backend**.

## Womit sie umgeht

- **Profile, die Sie verfassen.** Ein Profil beschreibt die Felder und Schritte
  eines Erfassungs-Workflows. Profile sind **Konfiguration**; was darin steht,
  bestimmen Sie. Sie **dürfen keine Geheimnisse enthalten** — sie sind für die
  abonnierenden Geräte breit lesbar.
- **Broker-Zugangsdaten.** Zum Veröffentlichen von Profilen verbindet sich die
  App mit **Ihrem** MQTT-Broker mit Admin-Zugangsdaten. Das Passwort liegt im
  **Schlüsselbund** der Plattform — nie im Klartext, nie in einem Profil,
  einem Provisionierungs-QR oder einem Protokoll, und es wird nirgendwohin
  übertragen außer zur Authentifizierung an Ihrem Broker.

## Wohin die Daten gehen

Ihre Profile gehen nur an den **von Ihnen konfigurierten MQTT-Broker**. Die
Admin-App veröffentlicht sie dort auf Ihre Veranlassung (als
Retained-Nachrichten). „Verbindung testen“ sendet dem Broker eine kleine
Testnachricht ohne Ihre Daten, die er nicht aufbewahrt. Den Kauf von Admin Pro
wickelt auf Apple-Geräten der App Store ab; wir sehen keine Zahlungsdaten. Die
App überträgt nichts an den Entwickler; es gibt keine Werbung, kein Profiling
und kein App-übergreifendes Tracking.

## Speicherung und Sicherheit

- Profile und Verbindungseinstellungen werden **auf Ihrem Gerät** gespeichert.
- Das Broker-**Passwort liegt im Schlüsselbund**.
- Verbindungen zum Broker können **TLS** (`mqtts`) nutzen, sodass Daten
  während der Übertragung verschlüsselt sind.
- Das **Ereignisprotokoll** bleibt auf dem Gerät. Es enthält kein Passwort, kann
  aber Name, Adresse und Topics eines Brokers und Profilkennungen nennen.

## Ihre Wahlmöglichkeiten

- **Zugangsdaten:** liegen nur auf dem Gerät; jederzeit entfernbar.
- **Profile:** Sie verfassen, veröffentlichen und ziehen sie zurück; das
  Zurückziehen löscht die Retained-Nachricht auf Ihrem Broker.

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

Hecate Admin für Android gibt es aus **Google Play**. Was oben steht, gilt auch
dort, mit diesen Unterschieden:

- **Kamera (optional):** nur, solange der Scanner offen ist, um einen
  Einrichtungs- oder Profil-QR-Code oder einen Beispielcode zu lesen. Die
  Bilder werden auf dem Gerät dekodiert und nie gespeichert oder gesendet. Ein
  Bild aus der Galerie wählen Sie über die Fotoauswahl des Systems; dafür
  braucht die App keine Berechtigung.
- **Google ML Kit:** liest die Codes auf dem Gerät und schickt weder Bilder noch
  Code-Inhalte an Google. Nach [Angaben von Google](https://developers.google.com/ml-kit/android-data-disclosure)
  sendet es aber technische Nutzungs- und Diagnosedaten an Google: Angaben zu
  Gerät und App, eine Kennung dieser Installation, Leistungswerte und
  Fehlercodes.
- **Kein Standort:** Die App fragt keinen Standort ab.
- **Broker-Passwort:** verschlüsselt mit einem nicht exportierbaren Schlüssel im
  **Android-Keystore**, nie im Klartext. Die automatische Sicherung von Android
  (Google Drive, Gerätewechsel) ist für die App abgeschaltet.
- **Netzwerkziele:** Ihr Broker, Google (Play für das Abo, ML Kit wie oben) und, falls Ihr
  Unternehmen einen betreibt, dessen Lizenzserver. Eine Karte gibt es im Admin
  nicht.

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

Die Profile, die Sie verfassen, und die Broker-Konfigurationen, die Sie
anlegen. Der Admin erfasst keine Assets, liest keinen Standort aus und erhebt
keine Analyse- oder Werbekennungen.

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

Die Anwendungen sind aus quelloffenen Rust-Bibliotheken gebaut, darunter rumqttc
für die Verbindung zum Broker; die vollständige Liste mit ihren Lizenzen steht
unter „Über“. Es sind keine Analyse-, Werbe- oder Tracking-Bibliotheken
enthalten. Die einzigen Netzwerkziele sind der Broker, den Sie eintragen, und —
wenn Ihr Unternehmen einen betreibt — dessen Lizenzserver.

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

Hecate ist ein professionelles Werkzeug und richtet sich nicht an Kinder.

## Änderungen dieser Erklärung

Ändert sich der Datenumgang der App, werden diese Seite und der
In-App-Datenschutzbildschirm gemeinsam aktualisiert.
