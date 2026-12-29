---
hide:
  - toc
description: "Datenschutz-Überblick der Hecate-Apps: Jede App hat eine eigene Erklärung, keine nutzt ein Entwickler-Backend, Analyse-Dienste Dritter oder Tracking."
---

# Datenschutz

Jede Hecate-App hat ihre **eigene** Datenschutzerklärung, weil jede anders mit
Daten umgeht. Wählen Sie die App, die Sie verwenden:

<div class="grid cards" markdown>

-   :material-cellphone: __Erfassungs-App__

    ---

    Erfasst Assets, einschließlich **Standort** und einer Geräteidentität —
    personenbezogene Daten im Sinne der DSGVO.

    [:octicons-arrow-right-24: Datenschutz Erfassung](capture/index.md)

-   :material-map-marker-radius: __Hecate Viewer__ · iPhone & iPad

    ---

    Ein reiner Abonnent mit Live-Karte. Standort nur für den „Sie sind
    hier"-Punkt; Assets bleiben **nur im Arbeitsspeicher**. Die Karte lädt
    Kacheln von Apple.

    [:octicons-arrow-right-24: Datenschutz Viewer](viewer-ios/index.md)

-   :material-android: __Hecate Viewer__ · Android

    ---

    Ein reiner Abonnent mit Live-Karte. Assets bleiben **nur im
    Arbeitsspeicher**. Die Karte lädt Kacheln von OpenFreeMap.

    [:octicons-arrow-right-24: Datenschutz Viewer für Android](viewer/index.md)

-   :material-television: __Apple-TV-Viewer__ · *geplant*

    ---

    Ein reiner Abonnent. Keine Kamera, kein Standort, keine Konten. Die Karte
    lädt Kacheln von Apple.

    [:octicons-arrow-right-24: Datenschutz Viewer](viewer-tvos/index.md)

-   :material-monitor: __Hecate Viewer__ · Windows, macOS, Linux

    ---

    Liest vom Broker, **erfasst nichts und veröffentlicht keine Assets**. Die
    Karte lädt Kacheln von OpenFreeMap.

    [:octicons-arrow-right-24: Datenschutz Desktop-Viewer](viewer-desktop/index.md)

-   :material-tune-variant: __Admin-App__

    ---

    Verfasst Profile und hält Broker-Zugangsdaten. **Keine Telemetrie an uns.**

    [:octicons-arrow-right-24: Datenschutz Admin](admin/index.md)

</div>

Über alle Hecate-Apps hinweg gilt: **kein Entwickler-Backend**, **keine
Analyse-Dienste Dritter**, **kein Tracking**. Ihre Daten gehen an den
MQTT-Broker, den *Sie* konfigurieren und kontrollieren. Welche weiteren
Verbindungen eine App aufbaut, etwa für die Karte oder zum Lesen von Codes auf
Android, steht in ihrer Erklärung.
