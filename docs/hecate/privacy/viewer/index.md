# Privacy Policy — Hecate Viewer (Apple TV and Android)

**Effective date:** 2026-06-18
**Developer:** Matthias Morath

*This page covers Hecate Viewer on Apple TV and on Android. The sections up to "Your choices" describe Apple TV; what differs on Android is under [Android (Google Play)](#android-google-play).*

The Hecate Apple TV app is a **read-only viewer**. It connects to an MQTT broker
you configure and **displays** the assets published to it. It is a subscriber,
not a sensor.

## What we collect

**Nothing.** The viewer:

- has **no camera** and captures no images;
- requests **no location** and records no GPS data;
- has **no user accounts** and asks for no personal information;
- runs **no third-party analytics, advertising, or tracking** of any kind.

There is **no hosted backend operated by the developer**. The developer receives
none of your data.

## What it displays

The app **subscribes** to the broker you point it at and shows the asset data it
receives — the objects, their state, and any location or profile information
that the broker already holds. That data is created elsewhere (by the capture
app) and governed entirely by **your** broker and its permissions. The viewer
neither creates nor stores it persistently; it renders the live stream while
running.

## Where data goes

Nowhere new. The viewer only **reads** from your broker. It never publishes,
never writes, and never transmits data to the developer or any third party.

## Storage and security

- The app keeps only the **broker connection settings** you enter on the device
  so it can reconnect. Any password is held in the platform keychain, never in
  plain text and never written to logs.
- Connections to the broker can use **TLS** (`mqtts`) so data in transit is
  encrypted.

## Your choices

Because the viewer collects nothing, there is nothing to opt out of, export, or
delete beyond the broker connection settings, which you can change or remove on
the device at any time. The asset data shown is governed by *your* broker's
retention and access rules.

## Android (Google Play)

Hecate Viewer for Android is free on **Google Play**. As above, it only reads
from your broker and publishes nothing there. There is no subscription, no
licence server and no account. Unlike on Apple TV:

- **Your location (optional):** if you allow it, the map shows your position as
  a dot ("you are here"). The location stays on the device and is sent nowhere,
  neither to the broker nor to us. Without permission the Viewer works fully.
- **Camera (optional):** only to scan a QR code (e.g. setup or an Apple TV).
  Frames are decoded on the device and never stored or sent.
- **Send to Apple TV (optional):** if you choose it, the broker configuration
  including the password is sent **once**, encrypted (ChaCha20-Poly1305), over
  your **local network** directly to the Apple TV whose QR code you scanned, not
  over the internet and not through us.
- **Storage:** the Viewer keeps received assets in memory only. The broker
  password is encrypted with a non-exportable key in the **Android Keystore**;
  Android's automatic backup is switched off for the app.

### The map

The live map shows assets with a location on vector tiles from **OpenFreeMap**, operated by Hyperknot Software Kft.
(Hungary, EU), possibly served through the Cloudflare CDN. Every tile request
tells the map service the map area shown, and with it roughly where the displayed assets are and, when the map shows it, your own location, and, as
any web request does, your IP address. No asset data and no identifier of ours
is sent. According to OpenFreeMap, IP addresses are not logged, except
temporarily for up to 30 days during security incidents. The map is drawn by
the open-source MapLibre Native library, which contains no telemetry.

## Children

Hecate is a professional/field utility and is not directed at children.

## Changes to this policy

If the app's data handling changes, this page will be updated.
