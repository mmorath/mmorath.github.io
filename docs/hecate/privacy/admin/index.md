---
description: "Privacy policy of Hecate Admin: no location and no backend, camera only for scanning; the broker password stays in the device's secure key store."
---

# Privacy Policy — Hecate Admin

**Effective date:** 2026-12-29
**Developer:** Matthias Morath

Hecate Admin is an **authoring tool**. It is used to create and publish the
**profiles** that configure the capture app, and to set up the connection to
your MQTT broker. It is not a data-collection app. What Google ML Kit sends in
the Android app is described under [Android](#android).

## What we collect

**Nothing about you.** The admin app:

- requests **no location**;
- uses the **camera only** when you scan a code, such as a setup or profile QR
  code; images are neither stored nor sent;
- runs **no third-party analytics, advertising, or tracking**;
- sends **nothing** to the developer — there is **no hosted backend**.

## What it handles

- **Profiles you author.** A profile describes the fields and steps of a capture
  workflow. Profiles are **configuration**; what they say is up to you. They
  **must not contain secrets** — they are broadly readable by the devices that
  subscribe to them.
- **Broker credentials.** To publish profiles, the app connects to **your** MQTT
  broker with admin credentials. The password is held in the platform
  **Keychain** — never in plain text, never written to a profile, a provisioning
  QR, or a log, and never transmitted anywhere except to authenticate to your
  broker.

## Where data goes

Your profiles go only to the **MQTT broker you configure**. The admin app
publishes them there (as retained messages) at your direction. "Test connection"
sends the broker a small test message without your data, which it does not keep.
On Apple devices the App Store handles an Admin Pro purchase; we see no payment
details. The app transmits nothing to the developer, and there is no
advertising, profiling, or cross-app tracking.

## Storage and security

- Profiles and connection settings are stored **on your device**.
- The broker **password is held in the Keychain**.
- Connections to the broker can use **TLS** (`mqtts`) so data in transit is
  encrypted.
- The **event log** stays on the device. It contains no password, but it can name
  a broker, its address and topics, and profile IDs.

## Your choices

- **Credentials:** stored only on the device; remove them at any time.
- **Profiles:** you author, publish and retire them; retiring a profile clears
  its retained message on your broker.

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

Hecate Admin for Android is available from **Google Play**. Everything above
applies there too, with these differences:

- **Camera (optional):** only while the scanner is open, to read a setup or
  profile QR code or a sample code. Frames are decoded on the device and never
  stored or sent. You pick an image from your gallery through the system photo
  picker, which needs no permission.
- **Google ML Kit:** reads the codes on the device and sends neither images nor
  the contents of codes to Google. [According to Google](https://developers.google.com/ml-kit/android-data-disclosure),
  it does send technical usage and diagnostic data to Google: device and app
  details, an identifier of this installation, performance figures and error
  codes.
- **No location:** the app does not ask for your location.
- **Broker password:** encrypted with a non-exportable key in the **Android
  Keystore**, never in cleartext. Android's automatic backup (Google Drive,
  device transfer) is switched off for the app.
- **Network destinations:** your broker, Google (Play for the subscription, ML Kit as above) and,
  if your company runs one, its licence server. Admin has no map.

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

The profiles you author and the broker configurations you create. The Admin
captures no assets, reads no location and collects no analytics or advertising
identifiers.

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

The applications are built from open-source Rust libraries, among them rumqttc
for the connection to the broker; the full list with their licences is under
"About". No analytics, advertising or tracking libraries are included. The only
network destinations are the broker you enter and — if your company runs one —
its licence server.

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

Hecate is a professional utility and is not directed at children.

## Changes to this policy

If the app's data handling changes, this page and the in-app privacy screen will
be updated together.
