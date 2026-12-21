# Security policy

Myric Authenticator keeps 2FA secrets, so security reports matter a lot.

## Reporting a problem
Please **don't** open a public issue for a security problem. Use GitHub's private reporting instead: open the **Security** tab of this repository and choose **Report a vulnerability**.

Include what you found, the app version (Settings → About), your Android version and the steps to reproduce it.

## Supported versions
Only the newest release gets security fixes.

## How the app protects your data
- Accounts are encrypted with AES-256-GCM using a key kept in the Android Keystore.
- The PIN is stored only as a salted PBKDF2-HMAC-SHA256 hash, with lockout after wrong attempts.
- Backup files are encrypted with AES-256-GCM using a key derived from your password (PBKDF2, 210,000 rounds).
- Android cloud backup is off, and screenshots are blocked unless you allow them.
- Updates are offered only from myricbot.com or this repository's releases, and every release is signed with the same key.
