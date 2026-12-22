# Datenschutzerklärung — Hecate Admin

**Gültig ab:** 18.06.2026
**Entwickler:** Matthias Morath

Hecate Admin ist ein **Authoring-Werkzeug**. Mit ihm werden die **Profile**
erstellt und veröffentlicht, die die Erfassungs-App konfigurieren, und die
Verbindung zu Ihrem MQTT-Broker eingerichtet. Es ist keine App zur
Datenerhebung.

## Was wir erheben

**Keine Telemetrie und keine personenbezogenen Daten.** Die Admin-App:

- fragt **keinen Standort** ab und hat **keine Kamera**;
- betreibt **keine Analyse-, Werbe- oder Tracking-Dienste Dritter**;
- sendet **nichts** an den Entwickler — es gibt **kein gehostetes Backend**.

## Womit sie umgeht

- **Profile, die Sie verfassen.** Ein Profil beschreibt die Felder und
  Schritte eines Erfassungs-Workflows. Profile sind **Konfiguration, keine
  personenbezogenen Daten**, und **dürfen keine Geheimnisse enthalten** — sie
  sind für die abonnierenden Geräte breit lesbar.
- **Broker-Zugangsdaten.** Zum Veröffentlichen von Profilen verbindet sich die
  App mit **Ihrem** MQTT-Broker mit Admin-Zugangsdaten. Das Passwort liegt im
  **Schlüsselbund** der Plattform — nie im Klartext, nie in einem Profil,
  einem Provisionierungs-QR oder einem Protokoll, und es wird nirgendwohin
  übertragen außer zur Authentifizierung an Ihrem Broker.

## Wohin die Daten gehen

Das einzige Netzwerkziel ist der **von Ihnen konfigurierte MQTT-Broker**. Die
Admin-App veröffentlicht dort auf Ihre Veranlassung Profile (als
Retained-Nachrichten). Sie überträgt nichts an den Entwickler oder Dritte; es
gibt keine Werbung, kein Profiling und kein App-übergreifendes Tracking.

## Speicherung und Sicherheit

- Profile und Verbindungseinstellungen werden **auf Ihrem Gerät** gespeichert.
- Das Broker-**Passwort liegt im Schlüsselbund**.
- Verbindungen zum Broker können **TLS** (`mqtts`) nutzen, sodass Daten
  während der Übertragung verschlüsselt sind.

## Ihre Wahlmöglichkeiten

- **Zugangsdaten:** liegen nur auf dem Gerät; jederzeit entfernbar.
- **Profile:** Sie verfassen, veröffentlichen und ziehen sie zurück; das
  Zurückziehen löscht die Retained-Nachricht auf Ihrem Broker.

## Diagnoseberichte, die Sie uns schicken

Eine einzige Ausnahme zu allem oben, und sie liegt jedes Mal bei Ihnen: Unter
**Einstellungen → Ereignisprotokoll** können Sie uns einen Bericht **schicken**,
wenn Sie Hilfe möchten. Das passiert nie von selbst.

- Sie sehen den **vollständigen** Bericht, bevor er das Gerät verlässt — nichts
  wird nach diesem Bildschirm noch hinzugefügt.
- Sie entscheiden bei **jedem einzelnen Mal** neu.
- Sie senden ihn aus **Ihrem eigenen E-Mail-Programm**. Die App schickt nichts
  im Hintergrund; es gibt keinen Server von uns, an den sie etwas schicken
  könnte.
- Darin stehen: Gerät und Systemversion, App- und Kernversion, Ihr Plan
  (Free/Pro) und Protokollzeilen. **Niemals** Fotos, Standortangaben,
  Passwörter, Tokens oder Broker-Zugangsdaten — entsprechende Muster werden vor
  dem Verschicken ersetzt.
- Ein **Kommentar** und eine **Rückmeldeadresse** sind freiwillig. Die Adresse
  benutzen wir ausschließlich, um auf diesen einen Bericht zu antworten.

Wenn Sie den Bericht lieber für sich behalten oder an Ihre eigene IT geben:
„Teilen …" auf demselben Bildschirm gibt Ihnen dieselben Angaben als Textdatei,
ohne dass wir etwas davon sehen.

## Android

Hecate Admin für Android gibt es aus **Google Play**. Was oben steht, gilt auch
dort, mit diesen Unterschieden:

- **Kamera (optional):** nur, solange der Scanner offen ist, um einen
  Einrichtungs- oder Profil-QR-Code oder einen Beispielcode zu lesen. Die
  Bilder werden auf dem Gerät dekodiert und nie gespeichert oder gesendet. Ein
  Bild aus der Galerie wählen Sie über die Fotoauswahl des Systems; dafür
  braucht die App keine Berechtigung.
- **Kein Standort:** Die App fragt keinen Standort ab.
- **Broker-Passwort:** verschlüsselt mit einem nicht exportierbaren Schlüssel im
  **Android-Keystore**, nie im Klartext. Die automatische Sicherung von Android
  (Google Drive, Gerätewechsel) ist für die App abgeschaltet.
- **Netzwerkziele:** Ihr Broker, Google Play für das Abo und, falls Ihr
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
Verschlüsselung selbst abschalten. Es gibt kein Hecate-Backend und keine
Analyse-, Werbe- oder Tracking-Dienste Dritter. Die Lizenz wird ohne Netz
geprüft. Was mit den Daten geschieht, nachdem sie Ihren Broker erreicht haben,
bestimmt dessen Betreiber, nicht Hecate. Ein Ereignisprotokoll erreicht
Hecate nur, wenn Sie es selbst aus Ihrem E-Mail-Programm senden, nachdem Sie
es vollständig gesehen haben (siehe „Bedingungen und Datenschutz“).

### Speicherung & Sicherheit

Einstellungen, Profile, Ihre Erfassungen, die Lizenz und das
Ereignisprotokoll liegen als Dateien im Benutzerverzeichnis dieses Rechners.
Das Broker-Passwort liegt im Schlüsselbund des Betriebssystems —
macOS-Schlüsselbund, Windows-Anmeldeinformationsverwaltung oder Secret Service
unter Linux —, nie im Klartext in einer Datei und nie im Protokoll. Das
Ereignisprotokoll bleibt auf dem Rechner, bis Sie es selbst speichern und
weitergeben; Passwörter und Zugangsdaten werden dabei ersetzt.

### Aufbewahrung & Löschung

Sie steuern die Aufbewahrung auf dem Rechner: Löschen Sie eine Erfassung oder
ein Profil, wird es aus dem lokalen Speicher entfernt; beim Löschen einer
Erfassung werden auch ihre ausstehenden Sendungen abgebrochen. Das
Ereignisprotokoll hält höchstens zwei Dateien von je etwa einem Megabyte und
überschreibt die ältere. Was Ihren Broker bereits erreicht hat, bewahrt er nach
seiner Konfiguration auf; Hecate kann es dort nicht für Sie löschen.

### Drittanbieter

Die Anwendungen sind aus quelloffenen Rust-Bibliotheken gebaut, darunter
rumqttc für die Verbindung zum Broker; die vollständige Liste mit ihren
Lizenzen steht unter „Über“. Es sind keine Analyse-, Werbe- oder
Tracking-Bibliotheken enthalten. Das einzige Netzwerkziel ist der Broker, den
Sie eintragen.

### Ihre Rechte

Da Ihre Daten auf Ihrem Rechner und auf Ihrem Broker liegen, können Sie die
meisten Datenschutzrechte direkt ausüben — Einträge in der Anwendung ansehen
und bearbeiten, vom Rechner löschen und die Aufbewahrung auf Ihrem Broker
verwalten (Auskunft, Berichtigung, Löschung). Für alles Weitere wenden Sie sich
an den unten genannten Verantwortlichen. Je nach Wohnort haben Sie zudem das
Recht, sich bei einer Datenschutzbehörde zu beschweren.

### Verantwortlicher & Kontakt

Hecate wird von MMM Software & Consulting entwickelt. Wenn Sie Hecate mit Ihrem
eigenen Broker betreiben, sind Sie (bzw. Ihre Organisation) für die erfassten
Daten verantwortlich. Fragen zu dieser Erklärung: per E-Mail an
info@hecateapps.com. Stand: September 2026.

<!-- desktop-privacy:end -->

## Kinder

Hecate ist ein professionelles Werkzeug und richtet sich nicht an Kinder.

## Änderungen dieser Erklärung

Ändert sich der Datenumgang der App, werden diese Seite und der
In-App-Datenschutzbildschirm gemeinsam aktualisiert.
