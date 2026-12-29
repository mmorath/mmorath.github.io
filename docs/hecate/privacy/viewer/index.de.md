---
description: "Datenschutzerklärung von Hecate Viewer für Android: nur lesend, Karte von OpenFreeMap, Standort und Kamera nur mit Ihrer Erlaubnis, Assets nur im Arbeitsspeicher."
---

# Datenschutzerklärung — Hecate Viewer (Android)

**Gültig ab:** 29.12.2026
**Entwickler:** Matthias Morath

!!! info "Anderer Viewer?"

    Für [iPhone und iPad](../viewer-ios/index.md), für
    [Apple TV](../viewer-tvos/index.md) und für
    [Windows, macOS und Linux](../viewer-desktop/index.md) gibt es eigene
    Erklärungen.

Hecate Viewer für Android gibt es kostenlos aus **Google Play**. Er liest nur
von Ihrem Broker und veröffentlicht dort nichts. Es gibt kein Abo, keinen
Lizenzserver und kein Konto.

## Was wir erheben

**Nichts über Sie.** Der Viewer:

- hat **keine Benutzerkonten** und fragt keine persönlichen Daten ab;
- betreibt **keine Analyse-, Werbe- oder Tracking-Dienste Dritter**; was Google
  ML Kit sendet, steht unten.

Es gibt **kein vom Entwickler betriebenes Backend**. Der Entwickler erhält keine
Ihrer Daten.

## Berechtigungen, Speicherung und Übertragung

- **Ihr Standort (optional):** Wenn Sie es erlauben, zeigt die Karte Ihre
  Position als Punkt („Sie sind hier“). Der Standort geht weder an den Broker
  noch an uns; was der Kartendienst erfährt, steht unter „Die Karte“. Ohne
  Erlaubnis funktioniert der Viewer vollständig.
- **Kamera (optional):** nur zum Scannen eines QR-Codes (z. B. Einrichtung oder
  Apple TV). Die Bilder werden auf dem Gerät dekodiert und nie gespeichert oder
  gesendet.
- **Google ML Kit:** liest die Codes auf dem Gerät und schickt weder Bilder noch
  Code-Inhalte an Google. Nach [Angaben von Google](https://developers.google.com/ml-kit/android-data-disclosure)
  sendet es aber technische Nutzungs- und Diagnosedaten an Google: Angaben zu
  Gerät und App, eine Kennung dieser Installation, Leistungswerte und
  Fehlercodes.
- **Broker:** Verbindungen können **TLS** (`mqtts`) nutzen; dann sind Ihre Daten
  während der Übertragung verschlüsselt.
- **An ein Apple TV senden (optional):** Wählen Sie es, geht die
  Broker-Konfiguration einschließlich Passwort **einmal**, verschlüsselt
  (ChaCha20-Poly1305), über Ihr **lokales Netz** direkt an das Apple TV, dessen
  QR-Code Sie gescannt haben, nicht über das Internet und nicht über uns.
- **Speicherung:** Die empfangenen Assets hält der Viewer nur im
  Arbeitsspeicher. Er löscht ein Asset, wenn seine Anzeigedauer nach der letzten
  Meldung abgelaufen ist, voreingestellt sind 24 Stunden; beim Beenden sind alle
  fort. Profil-Dokumente Ihres Brokers speichert er auf dem Gerät zwischen; was
  darin steht, bestimmt, wer sie veröffentlicht. Das Ereignisprotokoll bleibt
  auf dem Gerät. Das Broker-Passwort ist mit einem nicht exportierbaren
  Schlüssel im **Android-Keystore** verschlüsselt; die automatische Sicherung
  von Android ist für die App abgeschaltet.

## Die Karte

Die Live-Karte zeigt Assets mit Standort auf Vektorkacheln von **OpenFreeMap**, betrieben von Hyperknot Software
Kft. (Ungarn, EU); als CDN kann Cloudflare dienen. Jeder Kachelabruf nennt dem
Kartendienst den Kartenausschnitt und damit ungefähr, wo die angezeigten Assets sind und, wenn die Karte ihn zeigt, Ihr eigener Standort, und wie jeder
Abruf im Netz Ihre IP-Adresse. Asset-Daten und eine Kennung von uns gehen nicht
mit. OpenFreeMap protokolliert nach eigener Aussage keine IP-Adressen, außer
befristet bis zu 30 Tage bei Sicherheitsvorfällen. Die Karte zeichnet die
quelloffene Bibliothek MapLibre Native, ohne Telemetrie.

## Ihre Wahlmöglichkeiten

Standort und Kamera können Sie jederzeit in den Android-Einstellungen erteilen,
verweigern oder widerrufen; eine Broker-Konfiguration samt Passwort entfernen Sie
in den Einstellungen der App. Die angezeigten Asset-Daten unterliegen den
Aufbewahrungs- und Zugriffsregeln *Ihres* Brokers.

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
