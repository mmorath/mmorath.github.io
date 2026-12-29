---
description: "Privacy policy of Hecate Viewer TV: a live wall display for Apple TV with no camera, no photo access, no location, no accounts and no tracking."
---

# Privacy Policy — Hecate Viewer TV

**Effective date:** 2026-12-29
**Developer:** Matthias Morath

Hecate Viewer TV is a **display**. It runs on an Apple TV, connects to an MQTT
broker you configure, and **shows** the assets published to it on a live wall.
It is a subscriber, not a sensor.

## What we collect

**Nothing.** The app:

- has **no camera** and captures no images;
- has **no photo library access** and reads none of your media;
- requests **no location** and records no GPS data — an Apple TV does not move,
  so the wall plots the positions your *capture* app recorded, and asks the
  television for nothing;
- has **no user accounts** and asks for no personal information;
- runs **no third-party analytics, advertising, or tracking** of any kind;
- contains **no crash-reporting SDK**.

There is **no hosted backend operated by the developer**. The developer receives
none of your data.

## The three things it talks to

The app uses the network for three things:

1. **Your local network, to be set up.** Typing on a remote is painful, so
   the TV never types. Instead it shows a QR code and waits on your local
   network for **Hecate Viewer on your iPhone or iPad** to hand it the broker
   configuration. tvOS asks your permission for local-network access the first
   time this happens; the handoff is encrypted, travels only between your two
   devices, and reaches no server of ours. The configuration is stored on the
   Apple TV, the broker password in the device keychain.
2. **Your MQTT broker, to subscribe.** After that the app **reads** from the
   broker you pointed it at.
3. **Apple, for the map.** As soon as the wall shows assets, the map loads its
   tiles from Apple. Each request tells Apple the part of the map on screen, and
   so roughly where the assets are, and, like every request on the internet,
   your IP address.

## What it displays

The app **subscribes** to your broker and shows the asset data it receives — the
objects, their captured fields, and any location or profile information the
broker already holds. That data is created elsewhere (by the capture app) and
governed entirely by **your** broker and its permissions. Received assets are
held **in memory only**; quitting the app discards them.

## Where data goes

The app only **reads** from your broker. It never publishes, never writes, and
never transmits data to the developer. What Apple learns when the map loads is
described above.

## Storage and security

- The app keeps the **broker connection settings** it was paired with, so it can
  reconnect after a power cut without being paired again, plus a cache of the
  broker's **profile documents** (workflow descriptions and their colours; what
  they say is decided by whoever publishes them). tvOS may empty this cache, and
  it is removed together with the broker.
- The broker password is held in the **device keychain**, never in plain text
  and never written to logs. The event log stays on the device. It contains no
  password and no field values of assets, but it can name a broker, its address
  and topics, the phone that sent the configuration, and asset IDs.
- Connections to the broker can use **TLS** (`mqtts`) so data in transit is
  encrypted.
- The app also stores how the wall is set up: which profile or zone it is scoped
  to, in the device keychain; the wall's name, the display time and the demo
  switch, in the app's own preferences.

## Your choices

- **Local-network access** can be declined or revoked at any time in tvOS
  Settings. Note that pairing is the app's only setup path, so declining it
  leaves the wall with nothing to show.
- Re-pair the Apple TV at any time to point it at a different broker. The asset
  data shown is governed by *your* broker's retention and access rules.

## Children

Hecate is a professional/field utility and is not directed at children.

## Changes to this policy

If the app's data handling changes, this page will be updated.

---

[:octicons-arrow-right-24: The Apple TV app](../../viewer-tvos/index.md) ·
[:octicons-arrow-right-24: Support](../../support/operator/index.md)
