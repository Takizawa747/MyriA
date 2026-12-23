# MyriA · Myric Authenticator

Myric Authenticator is a free, offline two-factor authentication (2FA) app for Android, part of the Myric family.

- **Codes:** 6 or 8 digit TOTP codes (RFC 6238), SHA-1, SHA-256 and SHA-512.
- **Adding accounts:** scan a QR code, paste an `otpauth://` link, type the key by hand, or import from Google Authenticator (export QR codes).
- **Private by design:** accounts stay only on your phone, encrypted with the Android Keystore. No accounts, no sync, no ads, no analytics.
- **Lock:** optional PIN and fingerprint/face unlock.
- **Hidden codes:** the list shows no codes. Tap an account to open its code in a separate window, where screenshots are always blocked.
- **Backups:** encrypted export and import with your own password.
- **Languages:** English, Azərbaycanca, Türkçe, Русский.

The app's only network request is the update check to `https://myricbot.com/myria/version.json`, which you can turn off.

## Download
Get the APK from [Releases](https://github.com/Takizawa747/MyriA/releases) or from https://myricbot.com/myria. Install it only from these two places.

Requires Android 8.0 or newer.

## Documents
- Terms of Service: [English](docs/terms/en.md) · [Azərbaycanca](docs/terms/az.md) · [Türkçe](docs/terms/tr.md) · [Русский](docs/terms/ru.md)
- Privacy Policy: [English](docs/privacy/en.md) · [Azərbaycanca](docs/privacy/az.md) · [Türkçe](docs/privacy/tr.md) · [Русский](docs/privacy/ru.md)
- [Changelog](CHANGELOG.md)
- [Security policy](SECURITY.md)
- [Contributing](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md)

## Website files
`web/myria/` holds the static pages for https://myricbot.com/myria (home, terms, privacy) and `version.json`. Rebuild the terms and privacy pages after editing `docs/` with:

```
python3 tools/build_pages.py
```

## Source code
The source code is kept in a private repository for now. This repository holds everything public: releases, documents and the website files.

## Reporting problems
Open an [issue](https://github.com/Takizawa747/MyriA/issues). Report security problems privately, as [SECURITY.md](SECURITY.md) explains.
