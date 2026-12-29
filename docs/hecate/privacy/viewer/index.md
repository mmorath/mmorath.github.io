---
description: "Privacy policy of Hecate Viewer for Android: read-only, map from OpenFreeMap, location and camera only with your permission, assets in memory only."
---

# Privacy Policy — Hecate Viewer (Android)

**Effective date:** 2026-12-29
**Developer:** Matthias Morath

!!! info "Another viewer?"

    There are separate policies for [iPhone and iPad](../viewer-ios/index.md),
    for [Apple TV](../viewer-tvos/index.md) and for
    [Windows, macOS and Linux](../viewer-desktop/index.md).

Hecate Viewer for Android is free on **Google Play**. It only reads from your
broker and publishes nothing there. There is no subscription, no licence server
and no account.

## What we collect

**Nothing about you.** The viewer:

- has **no user accounts** and asks for no personal information;
- runs **no third-party analytics, advertising, or tracking**; what Google ML Kit
  sends is described below.

There is **no hosted backend operated by the developer**. The developer receives
none of your data.

## Permissions, storage and transmission

- **Your location (optional):** if you allow it, the map shows your position as
  a dot ("you are here"). The location goes neither to the broker nor to us;
  what the map service learns is under "The map". Without permission the Viewer
  works fully.
- **Camera (optional):** only to scan a QR code (e.g. setup or an Apple TV).
  Frames are decoded on the device and never stored or sent.
- **Google ML Kit:** reads the codes on the device and sends neither images nor
  the contents of codes to Google. [According to Google](https://developers.google.com/ml-kit/android-data-disclosure),
  it does send technical usage and diagnostic data to Google: device and app
  details, an identifier of this installation, performance figures and error
  codes.
- **Broker:** connections can use **TLS** (`mqtts`), so that your data is encrypted
  in transit.
- **Send to Apple TV (optional):** if you choose it, the broker configuration
  including the password is sent **once**, encrypted (ChaCha20-Poly1305), over
  your **local network** directly to the Apple TV whose QR code you scanned, not
  over the internet and not through us.
- **Storage:** the Viewer keeps received assets in memory only. It deletes an
  asset once its display time after the last report has run out, 24 hours by
  default; all are gone when you quit the app. It caches your broker's profile
  documents on the device; what they say is decided by whoever publishes them.
  The event log stays on the device. The broker password is encrypted with a
  non-exportable key in the **Android Keystore**; Android's automatic backup is
  switched off for the app.

## The map

The live map shows assets with a location on vector tiles from **OpenFreeMap**, operated by Hyperknot Software Kft.
(Hungary, EU), possibly served through the Cloudflare CDN. Every tile request
tells the map service the map area shown, and with it roughly where the displayed assets are and, when the map shows it, your own location, and, as
any web request does, your IP address. No asset data and no identifier of ours
is sent. According to OpenFreeMap, IP addresses are not logged, except
temporarily for up to 30 days during security incidents. The map is drawn by
the open-source MapLibre Native library, which contains no telemetry.

## Your choices

You can grant, decline or revoke location and camera at any time in Android
Settings; you remove a broker configuration and its password in the app's
settings. The asset data shown is governed by *your* broker's retention and access
rules.

## Support report

There is exactly one exception to everything above, and it is your decision
every time:

When you choose “Report error” or “Send to Hecate” in the app, the app creates a
report about the problem. It contains the app and its version, device type and
system version, language, region and time zone, your plan and the events of the
last hour. It also contains your answers to two optional questions and, if you
would like an answer, your reply address. Passwords, credentials, broker
addresses, topics, asset and device identifiers, photos, locations and captured
values are either not included or redacted first. Licence files are never
included.

You see the whole report before it leaves your device, and you send it yourself
from your own mail app to support@hecateapps.com. The app sends nothing by
itself. There is no telemetry and no usage data.

The e-mail reaches Hecate's mailbox and is taken into our ticket system (Odoo),
which a hosting provider operates for us. A ticket is created there with the
details from the report so that we can handle your request. A report that cannot
be processed (damaged, too large, contradictory) is held for 30 days at most and
then deleted. We delete the report on the ticket 24 months after your request is
closed.

Even a redacted report is not anonymous: your e-mail address and your reply
address are personal data or can be linked to a person. The e-mail is encrypted
in transit, but not end-to-end.

The legal basis is Art. 6(1)(b) GDPR where you ask as a customer with a
contract, otherwise Art. 6(1)(f) GDPR (our legitimate interest in answering your
request). Your rights to access, rectification and erasure are unchanged; write
to info@hecateapps.com.

What the report looks like, step by step: [How the report from the app works](https://hecateapps.tertius.agenterp.com/hecate/support/report/).

## Children

Hecate is a professional/field utility and is not directed at children.

## Changes to this policy

If the app's data handling changes, this page will be updated.
