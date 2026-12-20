**English** | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Español](README.es.md) | [Русский](README.ru.md) | [العربية](README.ar.md)

# Future Oratory — Official Desktop & Android Clients

Official desktop and Android clients for Future Oratory — a structured speaking practice, classic speech library, and local-only vocal playback platform.

**Official Website**: [https://futureoratory.cn](https://futureoratory.cn)

## Download (`v1.0.0`)

| Platform | File | Size | Notes |
| --- | --- | --- | --- |
| Android | [`FutureOratory-1.0.0-Android.apk`](https://github.com/thePaideiaLabs/future-oratory-client/releases/download/v1.0.0/FutureOratory-1.0.0-Android.apk) | 2.1 MB | Signed APK (Android 9+ / API 28+), sideload ready |
| Windows x64 | [`FutureOratory-1.0.0-Windows-x64.exe`](https://github.com/thePaideiaLabs/future-oratory-client/releases/download/v1.0.0/FutureOratory-1.0.0-Windows-x64.exe) | 74.9 MB | NSIS installer (unsigned) |
| macOS (Apple Silicon) | [`FutureOratory-1.0.0-macOS-arm64.dmg`](https://github.com/thePaideiaLabs/future-oratory-client/releases/download/v1.0.0/FutureOratory-1.0.0-macOS-arm64.dmg) | 91.2 MB | M1 / M2 / M3 / M4 (ad-hoc signed) |
| macOS (Intel) | [`FutureOratory-1.0.0-macOS-x64.dmg`](https://github.com/thePaideiaLabs/future-oratory-client/releases/download/v1.0.0/FutureOratory-1.0.0-macOS-x64.dmg) | 98.3 MB | Intel x86_64 (ad-hoc signed) |
| Linux x64 (AppImage) | [`future-oratory-1.0.0-Linux-x86_64.AppImage`](https://github.com/thePaideiaLabs/future-oratory-client/releases/download/v1.0.0/future-oratory-1.0.0-Linux-x86_64.AppImage) | 102.2 MB | Portable AppImage (chmod +x to run) |
| Linux x64 (deb) | [`future-oratory-1.0.0-Linux-amd64.deb`](https://github.com/thePaideiaLabs/future-oratory-client/releases/download/v1.0.0/future-oratory-1.0.0-Linux-amd64.deb) | 71.1 MB | Debian / Ubuntu package |
| Linux ARM64 (AppImage) | [`future-oratory-1.0.0-Linux-arm64.AppImage`](https://github.com/thePaideiaLabs/future-oratory-client/releases/download/v1.0.0/future-oratory-1.0.0-Linux-arm64.AppImage) | 102.5 MB | Portable AppImage (chmod +x to run) |
| Linux ARM64 (deb) | [`future-oratory-1.0.0-Linux-arm64.deb`](https://github.com/thePaideiaLabs/future-oratory-client/releases/download/v1.0.0/future-oratory-1.0.0-Linux-arm64.deb) | 66.7 MB | Debian / Ubuntu package |

**iOS & iPadOS**: Apple restricts unapproved sideloading; open the website in Safari, tap **Share**, and select **Add to Home Screen** for a full-screen PWA experience.

## Installation Notes

### Android

Requires Android 9 (API 28) or later. Enable **Install unknown apps** in system settings, then open the downloaded `.apk` file.

### Windows

The installer is not EV code-signed, so Microsoft Defender SmartScreen may display an "Unknown publisher" prompt. Click **More info** → **Run anyway**.

### macOS

The app is ad-hoc signed and not notarized with Apple. On first launch, **right-click the app → Open → Open**, or allow it under **System Settings → Privacy & Security → Open Anyway**.

### Linux

AppImage runs directly without installation:

```bash
chmod +x future-oratory-1.0.0-Linux-x86_64.AppImage
./future-oratory-1.0.0-Linux-x86_64.AppImage
```

Debian / Ubuntu installation:

```bash
sudo dpkg -i future-oratory-1.0.0-Linux-amd64.deb
```

## Architecture & Privacy

- Dedicated native wrapper window synced live with the web application — no manual content updates required.
- Authentication, payments, and downloads run directly inside the app.
- Microphone permission is used strictly locally for speaking practice playback and never uploads audio to any server.

## Build from Source

Desktop clients use Electron (`desktop/`); the Android client is a native WebView project (`android/`). Release signing keys are excluded from this repository.

## License

Client wrapper source code is provided for transparency. Brand assets and platform content remain the property of Paideia Labs and Future Oratory.
