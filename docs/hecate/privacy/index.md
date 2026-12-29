---
hide:
  - toc
description: "Privacy overview for the Hecate apps: each app has its own policy, and none uses a developer backend, third-party analytics or tracking."
---

# Privacy

Each Hecate app has its **own** privacy policy, because each handles data
differently. Pick the app you're using:

<div class="grid cards" markdown>

-   :material-cellphone: __Capture app__

    ---

    Records assets, including **location** and a device identity — personal data
    under GDPR.

    [:octicons-arrow-right-24: Capture privacy](capture/index.md)

-   :material-map-marker-radius: __Hecate Viewer__ · iPhone & iPad

    ---

    A pure subscriber with a live map. Location only for the "you are here" dot;
    assets stay **in memory only**. The map loads tiles from Apple.

    [:octicons-arrow-right-24: Viewer privacy](viewer-ios/index.md)

-   :material-android: __Hecate Viewer__ · Android

    ---

    A pure subscriber with a live map. Assets stay **in memory only**. The map
    loads tiles from OpenFreeMap.

    [:octicons-arrow-right-24: Android Viewer privacy](viewer/index.md)

-   :material-television: __Apple TV viewer__ · *planned*

    ---

    A pure subscriber. No camera, no location, no accounts. The map loads tiles
    from Apple.

    [:octicons-arrow-right-24: Apple TV viewer privacy](viewer-tvos/index.md)

-   :material-monitor: __Hecate Viewer__ · Windows, macOS, Linux

    ---

    Reads from the broker, **captures nothing and publishes no assets**. The map
    loads tiles from OpenFreeMap.

    [:octicons-arrow-right-24: Desktop Viewer privacy](viewer-desktop/index.md)

-   :material-tune-variant: __Admin app__

    ---

    Authors profiles and holds broker credentials. **No telemetry to us.**

    [:octicons-arrow-right-24: Admin privacy](admin/index.md)

</div>

Across all Hecate apps there is **no developer backend**, **no third-party
analytics**, and **no tracking**. Your data goes to the MQTT broker *you*
configure and control. Which other connections an app makes, for the map or for
reading codes on Android, for example, is described in its policy.
