# Support — HuntThatMeter

Hilfe zu [HuntThatMeter](../index.md), der App zum Ablesen von Zählern für iPhone und
iPad. Die App ist in der Erprobung (TestFlight). Du hast einen Fehler gefunden oder eine
Frage? So erreichst du mich.

## Kontakt

!!! note "Kontaktadresse"
    **E-Mail:** `kubisch-gemacht3p@icloud.com` (Betreff beginnt mit „HuntThatMeter“)

Bei einem Problem geht es am schnellsten, wenn du **das Protokoll anhängst** (siehe
[Protokoll teilen](#protokoll-teilen)) und in einer Zeile schreibst, was du getan hast und
was du erwartet hast.

## Rückmeldung über TestFlight

- Öffne in TestFlight HuntThatMeter und tippe auf **Beta-Feedback senden**. Du kannst einen
  Screenshot anhängen und ein paar Worte schreiben.
- Oder mache in der App einen Screenshot und wähle in der Vorschau **Beta-Feedback
  teilen**.
- Ein Screenshot des Bildschirms mit einer Zeile dazu, was nicht stimmt, ist genauer als
  eine Beschreibung aus dem Gedächtnis.

## Protokoll teilen

1. Öffne **Einstellungen** (Zahnrad) › **Logs**.
2. Tippe auf **Teilen**. Der Berichtsbildschirm öffnet sich.
3. Schicke den Bericht per E-Mail an die Adresse oben oder teile ihn anders.

Der Bericht enthält App, Version, Gerät, Sprache und die Protokollzeilen. Er enthält
**keine Zählerstände, keine Namen und keine Zugangsdaten**. Er verlässt dein Gerät nur,
wenn du ihn sendest.

## Häufige Fragen

### Ist die App im App Store?
Noch nicht. Sie ist über TestFlight in der Erprobung.

### Was kann ich testen?
Die erste Version kann ein Haus anlegen, Zähler mit einem Assistenten hinzufügen, ein
QR-Etikett pro Zähler drucken, einen Wert per Kamera oder Tastatur mit Plausibilitätsprüfung
ablesen, den Verlauf mit Diagramm zeigen, PDF oder CSV exportieren und erinnern. Manche
Zeilen in den Einstellungen sind absichtlich grau: Diese Funktionen sind geplant und noch
nicht gebaut.

### Die Kamera hat die falsche Zahl gelesen.
Die Kamera kann Anzeigen falsch lesen, besonders Siebensegment-Anzeigen. Du siehst den Wert
immer und bestätigst ihn, bevor er gespeichert wird. Stimmt er nicht, korrigiere ihn mit der
Tastatur und schicke uns auf Wunsch das Foto mit deiner Rückmeldung. Das ist der Zweck des
Tests.

### Geht die App auch ohne Kamera?
Ja. Tippen geht immer, mit denselben Prüfungen wie die Kamera. Lehnst du die Kamera ab,
zeigt die App einen Satz und einen Knopf, der die iOS-Einstellungen öffnet.

### Die App lehnt meinen Wert ab.
Die App lehnt einen Wert ab, der niedriger ist als die letzte Ablesung, und warnt vor einer
ungewöhnlichen Änderung oder einer Null. Zeigt der Zähler wirklich diesen Wert, zum Beispiel
nach einem Defekt, kannst du es als Vorfall dokumentieren.

### Ich habe den Standort abgelehnt. Geht die App trotzdem?
Ja. Eine Ablesung wird ohne Position gespeichert. Der Standort ist freiwillig und wird nur
benutzt, während die App geöffnet ist.

### Wie öffne ich einen Zähler über sein QR-Etikett?
Scanne das gedruckte Etikett mit der Kamera der App oder mit dem Systemscanner. Die App
öffnet die Ablesung dieses Zählers. Etiketten öffnen vorerst über das eigene Link-Schema der
App.

### Wo sind meine Daten? Gibt es eine Sicherung?
Nur auf deinem Gerät, im eigenen Speicher der App. Es gibt kein Konto und keine Kopie auf
einem Server, also **löscht das Löschen der App die Daten**. Ein iCloud-Abgleich ist
geplant, noch nicht gebaut. Exportiere ein PDF oder CSV, wenn du eine Kopie willst.

### Braucht die App das Internet?
Nein, außer für den Kartenhintergrund, wo du einen Ort wählst; ihn lädt Apple Karten. Siehe
die [Datenschutzerklärung](../privacy/index.md).

### Kann ich die Sprache ändern?
Ja: Einstellungen › Sprache. Englisch, Deutsch, Spanisch und Französisch.

## Bekannte Grenzen

- Die Kamera-Ablesung ist an echten Displays noch kaum gemessen. Siebensegment-Anzeigen
  können falsch gelesen werden, deshalb bestätigt immer die Person den Wert.
- Tippen geht immer.
- Die Daten liegen nur auf dem Gerät. Löschst du die App, sind sie weg.
- iCloud-Abgleich, Wohnungen und Kosten, Ablesen per Link, Rollen und Funkzähler sind
  geplant und nicht in dieser Version.

---

Siehe auch die [Datenschutzerklärung](../privacy/index.md).
