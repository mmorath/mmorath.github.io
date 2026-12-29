---
description: "Datenschutzerklärung von Hecate Viewer für iPhone und iPad: Kamera nur zum Scannen, Standort nur mit Ihrer Erlaubnis, Assets nur im Arbeitsspeicher."
---

# Datenschutzerklärung — Hecate Viewer (iPhone)

**Gültig ab:** 29.12.2026
**Entwickler:** Matthias Morath

Hecate Viewer ist ein **rein lesender Monitor**. Er verbindet sich mit einem
von Ihnen konfigurierten MQTT-Broker und **zeigt** die dort veröffentlichten
Assets an. Er ist ein Abonnent, kein Sensor.

## Was wir erheben

**Nichts.** Der Viewer:

- betreibt **keine Analyse-, Werbe- oder Tracking-Dienste Dritter**;
- hat **keine Benutzerkonten** und fragt keine persönlichen Daten ab;
- nutzt die **Kamera nur**, wenn Sie in den Einstellungen einen
  Provisionierungs-QR-Code oder den Kopplungscode eines Apple TV scannen — es
  werden keine Bilder gespeichert oder übertragen;
- nutzt Ihren **Standort** für den „Sie sind hier"-Punkt auf der Live-Karte,
  *und nur, wenn Sie die Berechtigung erteilen*. Er wird nicht gespeichert und
  geht nicht an Ihren Broker. Sie können die Berechtigung jederzeit verweigern oder widerrufen; die
  Karte verliert dann lediglich den blauen Punkt.

Es gibt **kein vom Entwickler betriebenes Backend**. Der Entwickler erhält
keine Ihrer Daten.

## Was er anzeigt

Die App **abonniert** den Broker, auf den Sie sie richten, und zeigt die
empfangenen Asset-Daten — die Objekte, ihre erfassten Felder und die Standort-
oder Profilinformationen, die der Broker bereits hält. Diese Daten entstehen
anderswo (in der Erfassungs-App) und unterliegen vollständig **Ihrem** Broker
und seinen Berechtigungen. Empfangene Assets werden **nur im Arbeitsspeicher**
gehalten; beim Beenden der App sind sie weg. Schon vorher löscht die App ein
Asset aus dem Arbeitsspeicher, wenn seine Anzeigedauer abgelaufen ist.
Voreingestellt sind 24 Stunden nach der letzten Meldung; Sie können die Dauer
ändern oder aufheben.

## Wohin die Daten gehen

Der Viewer **liest** nur von Ihrem Broker. Er veröffentlicht nie, schreibt nie
und überträgt keine Daten an den Entwickler. Zwei weitere Verbindungen gibt es:

- **Apple, für die Karte.** Die Live-Karte und die Karte eines Assets laden ihre
  Kacheln von Apple. Jeder Abruf nennt Apple den gezeigten Kartenausschnitt und
  damit ungefähr, wo die Assets sind, und wie jeder Abruf im Netz Ihre
  IP-Adresse.
- **Ihr Apple TV, wenn Sie es wählen.** „An Apple TV senden“ schickt eine
  Broker-Konfiguration samt Passwort und den Namen Ihres Geräts einmal,
  verschlüsselt, über Ihr lokales Netz direkt an das Apple TV, dessen Code Sie
  gescannt und bestätigt haben; nie über das Internet.

## Speicherung und Sicherheit

- Die App speichert nur die von Ihnen eingegebenen
  **Broker-Verbindungseinstellungen** (für die Wiederverbindung) sowie einen
  Cache der **Profil-Dokumente** des Brokers (Workflow-Beschreibungen; was darin
  steht, bestimmt, wer sie veröffentlicht).
- Passwörter liegen im **iOS-Schlüsselbund** — nie im Klartext, nie in
  Protokollen. Das Ereignisprotokoll bleibt auf dem Gerät. Es enthält kein
  Passwort und keine Feldwerte von Assets, kann aber Name, Adresse und Topics
  eines Brokers und Asset-Kennungen nennen.
- Verbindungen zum Broker können **TLS** (`mqtts`) nutzen, sodass Daten
  während der Übertragung verschlüsselt sind.

## Ihre Wahlmöglichkeiten

- **Standort und Kamera** können jederzeit in den iOS-Einstellungen erteilt,
  verweigert oder widerrufen werden; beides ist optional.
- Broker-Konfigurationen (samt Schlüsselbund-Passwort) können jederzeit in
  den App-Einstellungen entfernt werden. Die angezeigten Asset-Daten
  unterliegen den Aufbewahrungs- und Zugriffsregeln *Ihres* Brokers.

## Support-Bericht

Eine einzige Ausnahme zu allem oben, und sie liegt jedes Mal bei Ihnen:

Wenn Sie in der App „Fehler melden“ oder „An Hecate senden“ wählen, erstellt die
App einen Bericht über den Fehler. Darin stehen App und Version, Gerätetyp und
Systemversion, Sprache, Region und Zeitzone, Ihr Plan und die Ereignisse der
letzten Stunde. Dazu kommen Ihre Antworten auf zwei freiwillige Fragen und, wenn
Sie eine Antwort möchten, Ihre Rückmeldeadresse. Passwörter, Zugangsdaten,
Broker-Adressen, Topics, Asset- und Gerätekennungen, Fotos, Standorte und
erfasste Werte sind nicht enthalten oder werden vorher geschwärzt. Lizenzdateien
sind nie enthalten.

Sie sehen den ganzen Bericht, bevor er Ihr Gerät verlässt, und senden ihn selbst
aus Ihrem E-Mail-Programm an support@hecateapps.com. Die App sendet nichts von
allein. Es gibt keine Telemetrie und keine Nutzungsdaten.

Die E-Mail erreicht das Postfach von Hecate und wird in unser Ticketsystem
(Odoo) übernommen, das ein Hosting-Dienstleister für uns betreibt. Dort entsteht
ein Ticket mit den Angaben aus dem Bericht, damit wir Ihre Anfrage bearbeiten
können. Ein Bericht, der sich nicht verarbeiten lässt (beschädigt, zu groß,
widersprüchlich), wird höchstens 30 Tage zurückgehalten und dann gelöscht. Den
Bericht am Ticket löschen wir 24 Monate nach Abschluss Ihrer Anfrage.

Auch ein geschwärzter Bericht ist nicht anonym: Ihre E-Mail-Adresse und Ihre
Rückmeldeadresse sind personenbezogene Daten oder lassen sich auf Personen
beziehen. Die E-Mail ist auf dem Transportweg verschlüsselt, aber nicht
Ende-zu-Ende.

Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Sie als Kunde mit Vertrag
anfragen, sonst lit. f DSGVO (unser berechtigtes Interesse, Ihre Anfrage zu
beantworten). Ihre Rechte auf Auskunft, Berichtigung und Löschung bestehen
unverändert; schreiben Sie an info@hecateapps.com.

Wie der Bericht aussieht, Schritt für Schritt: [So funktioniert der Bericht aus der App](https://hecateapps.tertius.agenterp.com/de/hecate/support/report/).

## Kinder

Hecate ist ein professionelles Werkzeug und richtet sich nicht an Kinder.

## Änderungen dieser Erklärung

Ändert sich der Datenumgang der App, wird diese Seite aktualisiert.
