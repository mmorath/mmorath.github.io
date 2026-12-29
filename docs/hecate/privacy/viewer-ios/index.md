---
description: "Privacy policy of Hecate Viewer for iPhone and iPad: camera only for scanning, location only with your permission, assets in memory only."
---

# Privacy Policy — Hecate Viewer (iPhone)

**Effective date:** 2026-12-29
**Developer:** Matthias Morath

Hecate Viewer is a **read-only monitor**. It connects to an MQTT broker you
configure and **displays** the assets published to it. It is a subscriber, not
a sensor.

## What we collect

**Nothing.** The viewer:

- runs **no third-party analytics, advertising, or tracking** of any kind;
- has **no user accounts** and asks for no personal information;
- uses the **camera only** when you choose to scan a broker-provisioning QR code
  or the pairing code of an Apple TV in Settings — no images are stored or
  transmitted;
- uses your **location** to show the "you are here" dot on the live map, *and
  only if you grant the permission*. It is not stored and does not go to your
  broker. Decline or revoke the permission at any time; the map simply loses
  the blue dot.

There is **no hosted backend operated by the developer**. The developer
receives none of your data.

## What it displays

The app **subscribes** to the broker you point it at and shows the asset data it
receives — the objects, their captured fields, and any location or profile
information the broker already holds. That data is created elsewhere (by the
capture app) and governed entirely by **your** broker and its permissions.
Received assets are held **in memory only**; quitting the app discards them.
Before that, the app deletes an asset from memory once its display time has run
out. The default is 24 hours after the last report; you can change the time or
remove the limit.

## Where data goes

The viewer only **reads** from your broker. It never publishes, never writes,
and never transmits data to the developer. There are two further connections:

- **Apple, for the map.** The live map and the map of an asset load their tiles
  from Apple. Each request tells Apple the part of the map on screen, and so
  roughly where the assets are, and, like every request on the internet, your IP
  address.
- **Your Apple TV, if you choose to.** "Send to Apple TV" sends one broker
  configuration, including its password, and your device's name once, encrypted,
  over your local network straight to the Apple TV whose code you scanned and
  confirmed; never through the internet.

## Storage and security

- The app keeps only the **broker connection settings** you enter, so it can
  reconnect, plus a cache of the broker's **profile documents** (workflow
  descriptions; what they say is decided by whoever publishes them).
- Any password is held in the **iOS Keychain**, never in plain text and never
  written to logs. The event log stays on the device. It contains no password
  and no field values of assets, but it can name a broker, its address and
  topics, and asset IDs.
- Connections to the broker can use **TLS** (`mqtts`) so data in transit is
  encrypted.

## Your choices

- **Location and camera** can be granted, declined, or revoked at any time in
  iOS Settings; both are optional.
- Remove a broker configuration (and its Keychain password) at any time in
  the app's Settings. The asset data shown is governed by *your* broker's
  retention and access rules.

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
