# Myric Authenticator Privacy Policy

**Draft.** Effective date: (set on release). Policy version: 1.

Myric Authenticator ("the app") is a two-factor authentication (2FA) app made by Myric. This policy explains what the app does with information. In short: **the app collects nothing about you.**

## What stays on your phone
- The accounts you add (service name, account name, secret key, settings) are stored **only on your phone**, encrypted with a key kept in the Android Keystore.
- Your PIN is never stored as text. Only a salted, slow hash is kept, so the PIN can't be read back.
- Backup files are created only when you tap Export. They are encrypted with the password you choose and saved where you pick. We never see them.
- Android cloud backup is turned off for the app, so your accounts are not copied to Google's servers.

## What the app sends
- **Update check:** if "Check for updates automatically" is on (you can turn it off in Settings), the app downloads `https://myricbot.com/myria/version.json` at most once a day, and also when you tap "Check for updates". The request carries nothing about you or your accounts. Like any web request, the server can see your IP address and basic connection details; Myric does not use them to identify or track you.
- **Nothing else.** No analytics, no ads, no crash reports, no accounts, no sync.

## Camera
The camera is used only to read QR codes while the scan screen is open. Pictures are not saved or sent anywhere.

## Links you open
Buttons such as "Download", "Terms of Service" and "Privacy Policy" open pages on myricbot.com or github.com in your browser. Those sites have their own policies.

## Children
The app does not collect data from anyone, including children.

## Deleting your data
Uninstalling the app, or clearing its storage, deletes everything it stored. Export a backup first if you want to keep your accounts.

## Changes
If this policy changes, the app will ask you to accept the new version.

## Contact
Questions: open an issue at https://github.com/Takizawa747/MyriA/issues.
