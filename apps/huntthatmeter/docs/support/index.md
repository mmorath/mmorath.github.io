# Support — HuntThatMeter

Help for [HuntThatMeter](../index.md), the meter-reading app for iPhone and iPad. The
app is in testing (TestFlight). Found a bug or have a question? Here's how to get in
touch.

## Contact

!!! note "Contact address"
    **Email:** `kubisch-gemacht3p@icloud.com` (subject starting with “HuntThatMeter”)

When reporting a problem, the quickest way is to **attach the log** (see
[Share the log](#share-the-log)) and add a line on what you did and what you expected
to happen.

## Feedback from TestFlight

- In TestFlight, open HuntThatMeter and tap **Send Beta Feedback**. You can attach a
  screenshot and write a few words.
- Or take a screenshot in the app and choose **Share Beta Feedback** from the
  screenshot preview.
- A screenshot of the screen with a line on what is wrong is more exact than a
  description from memory.

## Share the log

1. Open **Settings** (gear icon) › **Logs**.
2. Tap **Share**. The report screen opens.
3. Send it by e-mail to the address above or share it another way.

The report holds the app, version, device, language and the log lines. It contains **no
meter readings, no names and no credentials**. It leaves your device only when you send
it.

## Frequently asked questions

### Is the app in the App Store?
Not yet. It is in testing through TestFlight.

### What can I test?
The first version can set up a house, add meters with a wizard, print a QR label per
meter, read a value by camera or keyboard with a plausibility check, show the history
with a chart, export PDF or CSV and send reminders. Some rows in Settings are grey on
purpose: those features are planned and not built yet.

### The camera read the wrong number.
Camera reading may misread displays, especially seven-segment ones. You always see the
value and confirm it before it is saved. If it is wrong, correct it with the keyboard
and, if you like, send us the photo with your feedback. That is the purpose of the test.

### Can I use the app without the camera?
Yes. Typing always works, with the same checks as the camera. If you refuse the camera,
the app shows one sentence and a button to open iOS Settings.

### The app refuses my value.
The app refuses a value that is lower than the last reading, and it warns about an
unusual change or a zero. If the meter really shows that value, for example after a
defect, you can document it as an incident.

### I refused the location. Does the app still work?
Yes. A reading is saved without a position. Location is optional and used only while
the app is in use.

### How do I open a meter from its QR label?
Scan the printed label with the camera of the app or with the system scanner. The app
opens at the reading of that meter. Labels open through the app's own link scheme for now.

### Where is my data? Is it backed up?
Only on your device, in the app's own storage. There is no account and no copy on a
server, so **deleting the app deletes the data**. iCloud sync is planned, not built yet.
Export a PDF or CSV if you want a copy.

### Does the app need the internet?
No, except for the map background where you choose a place, which Apple Maps loads. See
the [privacy policy](../privacy/index.md).

### Can I change the language?
Yes: Settings › Language. English, German, Spanish and French.

## Known limits

- Camera reading is not yet measured on many real displays. Seven-segment displays may be
  misread, so the person always confirms the value.
- Typing always works.
- Data is only on the device. Deleting the app deletes it.
- iCloud sync, apartments and costs, reading by link, roles and radio meters are planned
  and not in this version.

---

See also the [privacy policy](../privacy/index.md).
