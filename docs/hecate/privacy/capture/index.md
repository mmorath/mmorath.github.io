---
description: "Privacy policy of Hecate Capture: which asset data, GPS location and device identity the app handles, and why there is no developer backend."
---

# Privacy Policy — Hecate Capture

**Effective date:** 2026-12-29
**Developer:** Matthias Morath

Hecate is a field tool for geo-referencing physical objects. It collects only
what is needed to identify and locate the assets you record. There is **no
hosted backend operated by the developer**, and **no third-party analytics or
tracking** of any kind. What Google ML Kit sends in the Android app is described
under [Android](#android).

## What we collect

What the app captures is **defined entirely by the profile** your organisation's
administrator configures — a profile is a customizable form describing the fields
and scans for one use case. **We, as the developer, neither create these profiles
nor ever see them or the data you capture against them.** What any given
deployment collects is therefore decided by *your* administrator, not by us.

For a typical profile the app handles:

- **Asset details** you enter or scan (e.g. serial number, order number, type).
- **Precise location (GPS)** at the moment of capture — *only if you grant the
  location permission*. You can decline or revoke it in iOS Settings at any
  time; the app still works without it.

## Where it goes

Asset data is published **only to the MQTT broker you configure**. You choose
and control that broker. The developer operates no server, receives none of your
data, and never sees the profiles you use or the assets you capture against
them. There is no advertising, no profiling, and no cross-app or cross-website
tracking. "Test connection" sends the broker a small test message without your
data, which it does not keep.

### What Apple receives (iPhone, iPad, Mac)

- **For the map.** When an asset detail shows a location, the map loads its
  tiles from Apple. Each request tells Apple the part of the map on screen, and
  so roughly where the asset is, and, like every request on the internet, your
  IP address.
- **An address you search for.** If you set the position of the scan station on a
  Mac with the address search, the search text goes to Apple.
- **For the purchase.** The subscription runs through the App Store. Apple
  handles the payment and the receipt; we see no payment details.

## Storage and security

- Assets are stored **on your device** until you delete them.
- The broker **password is held in the iOS Keychain** — never in plain text and
  never written to logs.
- Connections to the broker can use **TLS** (`mqtts`) so data in transit is
  encrypted.
- The **event log** stays on the device. It contains no password and no field
  values of assets, but it can name a broker, its address and topics, and asset
  IDs.

## Data sharing

We do **not** sell, rent, or share your data with third parties. The app
transmits asset data only to **your own** MQTT broker, on your behalf and at
your direction. What Apple and, on Android, OpenFreeMap and Google receive while
the app runs is described on this page.

## Your choices

- **Location:** grant, decline, or revoke at any time in iOS Settings → Privacy.
- **Photos:** none. Hecate Capture **cannot** take a photo — the capability was
  removed, not switched off, because a photo cannot travel to an MQTT broker and
  Hecate runs no image backend. Reading a QR code *from* a photo you pick is a
  different thing: the image is decoded on-device and never stored or sent.
- **Deletion:** delete any asset on-device at any time. Data already published
  to your broker is governed by *your* broker's retention.

## Support report

There is exactly one exception to everything above, and it is your decision
every time:

When you choose “Report error” or “Send to Hecate” in the app, the app creates a
report about the problem. It contains the app and its version, device type and
system version, language, region and time zone, your plan, the events of the
last hour and, if you use a floating licence of your company, a random support
ID of the licence pool. It also contains your answers to two optional questions
and, if you would like an answer, your reply address. Passwords, credentials,
broker addresses, topics, asset and device identifiers, profile names, photos,
locations and captured values are either not included or redacted first. Licence
files are never included.

You see the whole report before it leaves your device, and you send it yourself
from your own mail app to support@hecateapps.com. The app sends nothing by
itself. There is no telemetry and no usage data.

The e-mail reaches Hecate's mailbox and is taken into our ticket system (Odoo),
which a hosting provider operates for us. A ticket is created there with the
details from the report so that we can handle your request. A report that cannot
be processed (damaged, too large, contradictory) is held for 30 days at most and
then deleted. We delete the report on the ticket 24 months after your request is
closed.

Even a redacted report is not anonymous: your e-mail address, your reply address
and the support ID are personal data or can be linked to a person. The support
ID is neither a key nor a password. It grants no licence, no access and no
information; we only use it to assign your request provisionally to your
company's licence pool, and a person confirms that. The e-mail is encrypted in
transit, but not end-to-end.

The legal basis is Art. 6(1)(b) GDPR where you ask as a customer with a
contract, otherwise Art. 6(1)(f) GDPR (our legitimate interest in answering your
request). Your rights to access, rectification and erasure are unchanged; write
to info@hecateapps.com.

What the report looks like, step by step: [How the report from the app works](https://hecateapps.tertius.agenterp.com/hecate/support/report/).

## Android

Hecate Capture for Android is available from **Google Play** (phones) and,
distributed by your IT, for handhelds such as the Honeywell CT47. Everything
above applies there too, with these differences:

- **Location (optional):** only if you allow it, when saving a capture, and only
  in the foreground, never in the background. You can revoke the permission in
  the Android settings at any time; without it, captures are saved without a
  location.
- **Camera (optional):** only for scanning codes. Frames are decoded on the
  device and never stored or sent.
- **Google ML Kit:** reads the codes on the device and sends neither images nor
  the contents of codes to Google. [According to Google](https://developers.google.com/ml-kit/android-data-disclosure),
  it does send technical usage and diagnostic data to Google: device and app
  details, an identifier of this installation, performance figures and error
  codes.
- **Map and location:** Apple receives nothing from the Android app. The map
  comes from OpenFreeMap (below); the device's Google Play services determine
  the location.
- **Broker password:** encrypted with a non-exportable key in the **Android
  Keystore**, never in cleartext. Android's automatic backup (Google Drive,
  device transfer) is switched off for the app.

### The map

The asset detail shows an asset's location on vector tiles from **OpenFreeMap**, operated by Hyperknot Software Kft.
(Hungary, EU), possibly served through the Cloudflare CDN. Every tile request
tells the map service the map area shown, and with it roughly where the asset is, and, as
any web request does, your IP address. No asset data and no identifier of ours
is sent. According to OpenFreeMap, IP addresses are not logged, except
temporarily for up to 30 days during security incidents. The map is drawn by
the open-source MapLibre Native library, which contains no telemetry. Tiles load only while an asset detail with a location is open; an asset without a location loads no map.

### Subscription through Google Play

The subscription of the Google Play version runs through **Google Play
Billing**. Payment, your Google account and the purchase record are handled by
Google under its own privacy policy; we never see payment details. The app only
asks Google Play whether a subscription is active. Nothing about your profiles,
captures or broker is sent to Google.

### Your company's licence server (optional)

Besides the subscription through Google Play, the app can take a seat from
**your company's licence server**. For that you enter the server address and a
join token that your IT gives you (as a QR code, image, file or by hand). The app
then talks to that server over a TLS-encrypted connection and tells it only: the
app and its version, a random identifier of this installation, the join token,
and the device name you confirm when joining (prefilled with the device model,
editable). No captures, no profiles, no location and no broker credentials.
**Your company's IT runs the licence server, not us; this information never
reaches us.** The join token is stored encrypted (Android Keystore) on
the device. Without a licence server none of these connections
happen.

<!-- desktop-privacy:start — generated by tools/desktop_privacy.py from hecate-meta docs/specs/legal/en.md; edit there, not here -->

## Desktop application (Windows, macOS, Linux)

This is the privacy policy of Hecate's desktop applications, Capture and Admin
for Windows, macOS and Linux. There is no hosted backend of our own: your data
goes to the MQTT broker you enter, and whoever runs that broker is responsible
for it.

### What we collect

The asset data you enter or scan and — if you enter one — the station's
position, which you set once by hand; it is attached to every capture. The
application reads no device location, takes no photos and collects no analytics
or advertising identifiers.

### Permissions

The desktop applications ask for no permissions: no camera, no location, no
Bluetooth, no access to your photos. A scanner presents itself to the operating
system as a keyboard or as a serial port; the application reads only what it
sends.

### Where data goes

Captures and profiles go only to the MQTT broker you enter — encrypted with TLS,
unless you switch TLS off yourself for a broker without encryption. Each time it
connects, the application leaves a status message there: online or offline, the
application, its versions, the operating system and a random identifier. The
broker keeps this message. "Test connection" sends it a small test message
without your data, which it does not keep. There is no Hecate backend and no
third-party analytics, advertising or tracking service. A licence file is
checked without a network. If your company runs a licence server, the
application asks it for a seat over a TLS-encrypted connection and tells it only
the application, a random identifier of this installation and the access key
from the setup — no captures, no profiles, no user or computer name. Your
company runs the licence server, not Hecate. What happens to the data after it
reaches your broker is up to its operator, not Hecate. A support report reaches
Hecate only when you send it yourself from your e-mail program to
support@hecateapps.com, after seeing it in full. With us it is stored as a
ticket in our ticket system (see “Support report” and “Retention & deletion”).

### Support report

When you choose “Report error” or “Send to Hecate” in the app, the app creates a
report about the problem. It contains the app and its version, device type and
system version, language, region and time zone, your plan, the events of the
last hour and, if you use a floating licence of your company, a random support
ID of the licence pool. It also contains your answers to two optional questions
and, if you would like an answer, your reply address. Passwords, credentials,
broker addresses, topics, asset and device identifiers, profile names, photos,
locations and captured values are either not included or redacted first. Licence
files are never included.

You see the whole report before it leaves your device, and you send it yourself
from your own mail app to support@hecateapps.com. The app sends nothing by
itself. There is no telemetry and no usage data.

The e-mail reaches Hecate's mailbox and is taken into our ticket system (Odoo),
which a hosting provider operates for us. A ticket is created there with the
details from the report so that we can handle your request. A report that cannot
be processed (damaged, too large, contradictory) is held for 30 days at most and
then deleted. We delete the report on the ticket 24 months after your request is
closed.

Even a redacted report is not anonymous: your e-mail address, your reply address
and the support ID are personal data or can be linked to a person. The support
ID is neither a key nor a password. It grants no licence, no access and no
information; we only use it to assign your request provisionally to your
company's licence pool, and a person confirms that. The e-mail is encrypted in
transit, but not end-to-end.

The legal basis is Art. 6(1)(b) GDPR where you ask as a customer with a
contract, otherwise Art. 6(1)(f) GDPR (our legitimate interest in answering your
request). Your rights to access, rectification and erasure are unchanged; write
to info@hecateapps.com.

### The map

The asset detail shows an asset's location on vector tiles from OpenFreeMap, run
by Hyperknot Software Kft. (Hungary, EU); Cloudflare may serve as its CDN.
Capture asks OpenFreeMap for the current map version and for the tiles, and only
while a detail is open; the list and the capture flow request no tiles. Every
tile request tells the map service the part of the map on screen, and so roughly
where the asset is, and, like every request on the internet, your IP address.
OpenFreeMap states that it logs no IP addresses, except for up to 30 days during
security incidents. The request carries no identifier of this installation, only
the application's name and version. If the asset has no location, no tile is
requested. Loaded tiles are kept in the operating system's cache folder, which
it may empty at any time. "Open in browser" hands the asset's location to
openstreetmap.org, and only when you choose it.

### Storage & security

Settings, profiles, your captures, the licence or the last seat received, and
the event log are files in your user folder on this computer. The broker
password and the access to the licence server live in the operating system's
keyring — the macOS Keychain, the Windows Credential Manager or the Secret
Service on Linux —, never in plain text in a file and never in the log. The
event log stays on the computer until you save it and pass it on yourself;
passwords and credentials are replaced when you do.

### Retention & deletion

You control retention on the computer: delete a capture or a profile and it is
removed from local storage; deleting a capture also cancels its pending sends.
The event log keeps at most two files of about one megabyte each and overwrites
the older one. What has already reached your broker is kept there according to
its configuration; Hecate cannot delete it there for you. A support report you
have sent us is kept as a ticket until 24 months after your request is closed; a
report that cannot be processed is held in quarantine for 30 days at most.
Nothing is deleted on your device by this; only you can delete it from your sent
folder.

### Third parties

Capture is built from open-source Rust libraries, among them rumqttc for the
connection to the broker and walkers for the map in the asset detail; the full
list with their licences and the attribution of the map data are under "About".
No analytics, advertising or tracking libraries are included. The only network
destinations are the broker you enter, the map service OpenFreeMap and — if your
company runs one — its licence server.

### Your rights

Because your data lives on your computer and on your broker, you can exercise
most privacy rights directly — view and edit entries in the application, delete
them from the computer, and manage retention on your broker (access,
rectification, erasure). For anything else, contact the controller named below.
Depending on where you live, you also have the right to lodge a complaint with a
data-protection authority. For a support report you have sent us, you can ask us
for access, rectification and erasure (info@hecateapps.com). Because the sender
address of an e-mail does not prove who wrote it, we first check that the
request comes from you.

### Controller & contact

Hecate is developed by MMM Software & Consulting. When you run Hecate against
your own broker, you (or your organisation) act as the controller for the data
you capture. Questions about this policy: by e-mail to info@hecateapps.com. Last
updated: December 2026.

<!-- desktop-privacy:end -->

## Children

Hecate is a professional/field utility and is not directed at children.

## Changes to this policy

If the app's data handling changes, this page and the in-app
**Settings → Privacy** screen will be updated together.
