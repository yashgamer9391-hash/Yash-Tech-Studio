<div align="center">

<img src="docs/assets/app-icon.png" alt="Yash Tech Studio" width="108" height="108" />

<br/>

# Yash Tech Studio

**On-Device Android & Web-Hybrid IDE · YTS Build Core · Forge AI App Builder**

<br/>

Developed and maintained by **[Yash Tech And Tricks](https://www.youtube.com/@YashTechAndTricks)**

<br/>

[![Latest Release](https://img.shields.io/github/v/release/yashgamer9391-hash/Yash-Tech-Studio?style=for-the-badge&color=1D4ED8&label=Latest%20Release)](https://github.com/yashgamer9391-hash/Yash-Tech-Studio/releases/latest)
[![Total Downloads](https://img.shields.io/github/downloads/yashgamer9391-hash/Yash-Tech-Studio/total?style=for-the-badge&color=1E3A8A&label=APK%20Downloads)](https://github.com/yashgamer9391-hash/Yash-Tech-Studio/releases/latest)
[![Android](https://img.shields.io/badge/Android-7.0%2B%20%7C%20API%2024--36-0F3460?style=for-the-badge&logo=android&logoColor=white)](#technical-specifications)
[![Package ID](https://img.shields.io/badge/Package%20ID-com.yashtechandtricks.yashtechstudio-3730A3?style=for-the-badge)](#official-download)
[![YouTube](https://img.shields.io/badge/YouTube-%40YashTechAndTricks-DC2626?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@YashTechAndTricks)
[![Terms](https://img.shields.io/badge/Terms%20%26%20Privacy-Policy-1E293B?style=for-the-badge)](TERMS.md)

<br/>

[Official Website](https://yashgamer9391-hash.github.io/Yash-Tech-Studio/) &nbsp;&middot;&nbsp; [Download APK](https://github.com/yashgamer9391-hash/Yash-Tech-Studio/releases/latest) &nbsp;&middot;&nbsp; [Verify Checksum](#apk-sha-256-verification) &nbsp;&middot;&nbsp; [Permissions](#android-permissions-disclosure) &nbsp;&middot;&nbsp; [YouTube Tutorials](https://www.youtube.com/@YashTechAndTricks)

</div>

---

## Table of Contents

1. [About Yash Tech Studio](#about-yash-tech-studio)
2. [Official Download](#official-download)
3. [Project Highlights](#project-highlights)
4. [Features & Capabilities](#features--capabilities)
5. [Forge AI Architecture](#forge-ai-architecture)
6. [YTS Build Core](#yts-build-core)
7. [Code Editor & Developer Tools](#code-editor--developer-tools)
8. [APK Vault](#apk-vault)
9. [Security Architecture](#security-architecture)
10. [Screenshot Gallery](#screenshot-gallery)
11. [Technical Specifications](#technical-specifications)
12. [Android Permissions Disclosure](#android-permissions-disclosure)
13. [Installation Guide](#installation-guide)
14. [APK SHA-256 Verification](#apk-sha-256-verification)
15. [VirusTotal Security Scan](#virustotal-security-scan)
16. [Frequently Asked Questions](#frequently-asked-questions)
17. [Privacy & Terms](#privacy--terms)
18. [Developer & Community](#developer--community)
19. [Official Links](#official-links)

---

## About Yash Tech Studio

<div align="center">
  <img src="docs/assets/hero-studio.jpg" alt="Yash Tech Studio Hero" width="720" />
</div>

<br/>

**Yash Tech Studio** is a fully self-contained, on-device Android IDE that enables developers — from beginners to experienced engineers — to design, build, compile, sign, and install real `.apk` files without leaving their Android device. It combines an on-device compilation pipeline (the **YTS Build Core**), a 10-provider **Forge AI App Builder**, a professional multi-tab code editor, an extensive **40+ Forge SDK library**, and a **Zero-Trust Security Architecture** — all bundled into a single application distributed exclusively from this official GitHub repository.

No desktop toolchain required. No external native binary downloads. Everything runs privately on your device.

---

## Official Download

> **The only official distribution channel for Yash Tech Studio is this GitHub repository.**
> Never install builds sourced from third-party APK mirror sites.

| Field | Value |
| :--- | :--- |
| **Official APK Download** | [github.com/yashgamer9391-hash/Yash-Tech-Studio/releases/latest](https://github.com/yashgamer9391-hash/Yash-Tech-Studio/releases/latest) |
| **Official Landing Page** | [yashgamer9391-hash.github.io/Yash-Tech-Studio/](https://yashgamer9391-hash.github.io/Yash-Tech-Studio/) |
| **Official Package ID** | `com.yashtechandtricks.yashtechstudio` |
| **Current Release** | `v1.0.0` (Version Code `1`) |
| **APK File Name** | `YashTechStudio-v1.0.0.apk` |

**Note on "Install Unknown Apps":** Because Yash Tech Studio is distributed directly from this official GitHub repository rather than the Google Play Store, Android displays its standard *Install unknown apps* prompt during first installation. This is expected behavior for all sideloaded applications. Enable the permission for your browser or file manager, complete the installation, and you may disable that permission immediately afterward. Yash Tech Studio is not available on Google Play.

---

## Project Highlights

| Capability | Detail |
| :--- | :--- |
| On-Device Compilation | Full Java, Kotlin, XML, and HTML/JS build pipeline — no external tools required |
| Forge AI App Builder | Bring your own API key across 10 AI providers; keys stored with AES-256-GCM hardware-backed encryption |
| 40+ Forge SDK Packages | Pre-bundled ForgeUIKit, ForgeCharts, ForgeGameView, ForgePdf, ForgeQr, ForgeCrypto, ForgePrefs, and more |
| APK Signing | On-device APK v1 / v2 / v3 signing and 4-byte ZipAlign |
| Zero Broad Storage Access | Photo Picker and Storage Access Framework; no `READ_EXTERNAL_STORAGE` requested |
| 8-Layer Security Runtime | Continuous `SecurityGuard` runtime self-audit and mandatory 8-check Pre-Build Security Gate |
| Cloud Sync | Firebase Auth (Credential Manager Google Sign-In), Cloud Firestore, and Firebase App Check |
| VaultKeys | On-device RSA and EC keystore generator |
| Time-Travel Snapshots | One-tap local project snapshots for instant backup and rollback |

---

## Features & Capabilities

### On-Device YTS Build Core

The **YTS Build Core** is the compilation engine at the heart of Yash Tech Studio. It performs the entire Android build process natively inside the app, without downloading external native binaries:

- Compiles Java, Kotlin, Android XML layouts, and resources
- Performs DEX conversion, APK v1/v2/v3 signing, and 4-byte ZipAlign
- Supports HTML/JS web-hybrid application projects
- Bundles **40+ pre-built Forge SDK packages and shims**: `ForgeUIKit`, `ForgeCharts`, `ForgeGameView`, `ForgePdf`, `ForgeQr`, `ForgeCrypto`, `ForgePrefs`, API 35 SDK stubs, Compose stubs, and Coroutines stubs
- All Forge SDK modules are extracted and **SHA-256 verified** at runtime inside app-private storage (`files/forge_sdk/*.ytsdata`)

### Forge AI Full-App Builder & AutoPatch

Forge AI enables full multi-file Android project generation using your own AI provider keys:

- **10 Supported AI Providers:** Gemini, Groq, OpenRouter, Hugging Face, Mistral, Cohere, Together, Fireworks, DeepSeek, or any custom OpenAI-compatible endpoint
- **Hardware-Backed Key Security:** All user-supplied API keys are stored exclusively on-device using AES-256-GCM hardware-backed Keystore preferences — never transmitted to Yash Tech And Tricks servers
- **Build Full App Wizard:** Multi-file project generation with an auto-generated beginner-friendly `README.md` and optional Firebase configuration per project
- **AutoPatch:** Tap any Forge Build error diagnostic to trigger a targeted AI-powered fix suggestion
- **Multimodal Prompts:** Attach screenshots, UI images, or specification documents directly to AI prompts

### Importers & Time-Travel Snapshots

- **Live Maven Central JAR Importer:** Search and import Java/Android library JARs directly into `app/libs/`
- **Zero-Permission Drawable Image Picker:** Integrates Android's privacy-preserving `PickVisualMedia` photo picker without requesting broad storage access
- **Asset File Importer (OpenDocument):** Import fonts, JSON, audio, or web assets via Storage Access Framework
- **Project ZIP Import/Export:** Export and import complete project archives
- **Local Time-Travel Snapshots:** One-tap project snapshots for instant backup and rollback

### Pro Multi-Tab Code Editor

- **Multi-Tab Editing:** Open multiple source files simultaneously
- **DualPane Mode:** Side-by-side dual-pane editing for comparing or cross-referencing files
- **Developer Typography:** JetBrains Mono with configurable typography controls
- **SmartFill Autocomplete:** Context-aware code completion
- **Static CodeGuard Inspection:** Inline static analysis and code quality inspection
- **Project-Wide Find & Replace:** Global search and replace across all project files
- **Permissions Manager:** Visual `AndroidManifest.xml` permissions editor
- **Quick New Screen Generator:** One-tap Activity/Screen scaffold generator

### Developer Tools Suite

- **ShellCore Terminal:** Built-in terminal workspace for on-device shell commands
- **DevStream Live Diagnostics:** Real-time build and runtime log stream
- **VaultKeys:** On-device RSA and EC keystore generator
- **SnapBits:** Reusable personal code snippet library
- **PackInspect:** APK manifest and certificate signature inspector

---

## Forge AI Architecture

Forge AI operates as a bring-your-own-key system. No AI provider key is ever stored on Yash Tech And Tricks infrastructure. The complete data path is:

1. The user enters their API key into the Forge AI settings inside the app.
2. The key is immediately encrypted using **AES-256-GCM** and stored inside the **Android Keystore hardware-backed encrypted preferences** on the user's device.
3. When a Forge AI request is initiated, the key is decrypted in memory on-device and sent directly from the user's device to their chosen AI provider's endpoint.
4. No intermediate proxy, logging, or relay is used by Yash Tech And Tricks.

**Supported providers:** Gemini · Groq · OpenRouter · Hugging Face · Mistral · Cohere · Together · Fireworks · DeepSeek · Custom OpenAI-compatible endpoint

---

## YTS Build Core

The YTS Build Core performs the following pipeline stages entirely in-process on the Android device:

| Stage | Description |
| :--- | :--- |
| **Source Compilation** | Java and Kotlin source compilation to `.class` bytecode |
| **XML Resource Processing** | Android XML layout and resource compilation |
| **DEX Conversion** | `.class` to Dalvik `.dex` bytecode conversion |
| **APK Assembly** | Packaging of compiled classes, resources, and assets into an unsigned APK |
| **APK Signing** | APK v1, v2, and v3 signature schemes applied on-device |
| **ZipAlign** | 4-byte boundary alignment for optimized runtime memory mapping |
| **Forge SDK Injection** | 40+ pre-bundled Forge SDK packages injected and SHA-256 verified |

---

## Code Editor & Developer Tools

| Tool | Description |
| :--- | :--- |
| Multi-Tab Editor | Open and edit multiple source files in named tabs |
| DualPane Mode | Side-by-side file editing view |
| JetBrains Mono Typography | Professional monospaced developer font with size controls |
| SmartFill Autocomplete | Context-sensitive completion for Java, Kotlin, XML, and HTML |
| CodeGuard Inspection | Static code quality and security analysis |
| Project-Wide Find & Replace | Global multi-file search and replace |
| Permissions Manager | Visual AndroidManifest.xml permission editor |
| Quick Screen Generator | Instant Activity and Fragment scaffolding |
| ShellCore Terminal | Built-in on-device shell terminal workspace |
| DevStream Log | Live scrolling build and runtime diagnostics log |
| SnapBits | Personal reusable code snippet manager |
| VaultKeys | On-device RSA/EC keystore key generator |

---

## APK Vault

The **APK Vault** is Yash Tech Studio's compiled application browser. After completing a build, your APK is automatically catalogued in the Vault with the following capabilities:

- Browse the full history of APKs compiled on your device
- Inspect any APK's `AndroidManifest.xml` and signing certificate via **PackInspect**
- Tap **Install APK** to hand the compiled APK to Android's official system package installer (requires `REQUEST_INSTALL_PACKAGES` — see [Permissions Disclosure](#android-permissions-disclosure))
- Share the compiled APK directly from the Vault

---

## Security Architecture

<div align="center">
  <img src="docs/assets/security-shield.jpg" alt="Yash Tech Studio Security Architecture" width="680" />
</div>

<br/>

Yash Tech Studio enforces a multi-layer security architecture across the entire IDE:

### 8-Layer SecurityGuard Runtime Self-Audit

A continuous runtime integrity verification system (`SecurityGuard`) monitors the studio environment across 8 independent check layers throughout the session lifecycle.

### 8-Check Pre-Build Security Gate

Before any user project is compiled, the YTS Build Core automatically runs a mandatory 8-check security scan on the user's source code. The gate blocks compilation if it detects:

- Hardcoded API secrets or credentials in source files
- Cleartext HTTP traffic risks
- Unsafe shell execution patterns in user-built apps

### Zero-Trust Cloud Architecture

- **Firebase Firestore Rules:** `role == "admin"` enforced server-side only; zero client privilege escalation
- **Firebase App Check:** Attestation-backed API protection
- **Serverless Broadcast Notifications:** Real-time Firestore-driven notifications with Android notification channels
- **Community Inbox:** Integrated Bug Report and Suggestion submission system

### On-Device Key Security

- All user-supplied AI provider API keys: **AES-256-GCM hardware-backed Android Keystore**
- No private signing keys, Keystore passwords, or API secrets are ever exposed in this repository or transmitted to external servers

---

## Screenshot Gallery

Official screenshots should be placed in `docs/assets/screenshots/` using the filenames below. Recommended dimensions: `1080 x 2400 px` portrait (9:20 aspect ratio) for phone, `1440 x 900 px` for tablet/Chromebook.

| Slot | File Path | Description |
| :--- | :--- | :--- |
| 01 | `docs/assets/screenshots/01_dashboard_forge_ai.png` | Home workspace: project list, Forge AI wizard, and quick snapshots |
| 02 | `docs/assets/screenshots/02_code_editor_dualpane.png` | Multi-tab editor with JetBrains Mono, SmartFill, and CodeGuard |
| 03 | `docs/assets/screenshots/03_yts_build_autopatch.png` | On-device build log: compile, DEX, sign, ZipAlign, and AutoPatch |
| 04 | `docs/assets/screenshots/04_apk_vault_packinspect.png` | APK Vault history with PackInspect and direct installation |
| 05 | `docs/assets/screenshots/05_security_gate_vaultkeys.png` | Pre-Build Security Gate results and VaultKeys keystore generator |

<!-- Uncomment the block below after placing screenshots in docs/assets/screenshots/ -->
<!--
<p align="center">
  <img src="docs/assets/screenshots/01_dashboard_forge_ai.png" width="18%" alt="Dashboard and Forge AI" />
  <img src="docs/assets/screenshots/02_code_editor_dualpane.png" width="18%" alt="Code Editor DualPane" />
  <img src="docs/assets/screenshots/03_yts_build_autopatch.png" width="18%" alt="YTS Build Core and AutoPatch" />
  <img src="docs/assets/screenshots/04_apk_vault_packinspect.png" width="18%" alt="APK Vault and PackInspect" />
  <img src="docs/assets/screenshots/05_security_gate_vaultkeys.png" width="18%" alt="Pre-Build Security Gate" />
</p>
-->

---

## Technical Specifications

| Specification | Detail |
| :--- | :--- |
| **Application Name** | Yash Tech Studio |
| **Developer / Brand** | Yash Tech And Tricks |
| **Package Name / Application ID** | `com.yashtechandtricks.yashtechstudio` |
| **Latest Version** | `1.0.0` (Version Code: `1`) |
| **Minimum Android Version** | Android 7.0 Nougat (`minSdk 24`) |
| **Target / Compile SDK** | Android 16 (`targetSdk 36` / `compileSdk 36`) |
| **IDE Technology Stack** | Kotlin, Jetpack Compose (Material Design 3), Room DB, Kotlin Coroutines / Flow |
| **Cloud & Auth Stack** | Firebase Auth (Credential Manager Google Sign-In), Cloud Firestore, Firebase App Check |
| **Security & Storage** | AES-256-GCM Hardware-Backed Android Keystore Encryption |
| **Monetization SDK** | Unity Ads SDK |
| **Distribution Channel** | Official GitHub Releases (`releases/latest`) |

---

## Android Permissions Disclosure

Yash Tech Studio enforces **data minimization** and requests **zero broad storage access**. All file and media access is performed through Android's privacy-preserving system pickers.

| Permission | Required? | Purpose in Yash Tech Studio |
| :--- | :---: | :--- |
| `INTERNET` | Yes | AI provider API calls (using your own local keys), Maven Central JAR downloads, Firebase Auth/Firestore sync, and Unity Ads |
| `ACCESS_NETWORK_STATE` | Yes | Checks active connectivity before Maven Central downloads, AI requests, or cloud sync operations |
| `ACCESS_WIFI_STATE` | Yes | Network quality checks for large dependency downloads and telemetry-free diagnostics |
| `VIBRATE` | Yes | Tactile haptic feedback on build completion, error alerts, and editor actions |
| `POST_NOTIFICATIONS` | Optional (Android 13+) | Optional build-ready notifications and official studio broadcast alerts via Android notification channels |
| `REQUEST_INSTALL_PACKAGES` | On-Demand | Triggered strictly when you tap **Install APK** in the APK Vault to launch Android's official system package installer for APKs you built on-device |
| `com.google.android.gms.permission.AD_ID` | Standard SDK | Required by the Unity Ads SDK for ad delivery and attribution compliance |
| `READ_EXTERNAL_STORAGE` / `READ_MEDIA_IMAGES` / `READ_MEDIA_VIDEO` | **Not Requested** | Media and project files are accessed exclusively through Android's `PickVisualMedia` Photo Picker and `OpenDocument` Storage Access Framework |

For complete details on local AES-256-GCM key encryption, Firebase Auth, and data deletion, read the [Privacy Policy](PRIVACY_POLICY.md).

---

## Installation Guide

**Prerequisites:** Android 7.0 (API 24) or higher.

**Step 1 — Download the official APK**

Download `YashTechStudio-v1.0.0.apk` exclusively from the official GitHub Releases page:

```
https://github.com/yashgamer9391-hash/Yash-Tech-Studio/releases/latest
```

**Step 2 — Verify the SHA-256 checksum** _(recommended)_

Before installing, confirm the downloaded file matches the official checksum listed in [APK SHA-256 Verification](#apk-sha-256-verification).

**Step 3 — Enable installation from your browser or file manager**

When prompted by Android, enable *Install unknown apps* for the app you are using to open the APK (your browser or file manager). You may revoke this permission immediately after installation.

**Step 4 — Install**

Open the downloaded `YashTechStudio-v1.0.0.apk` file and confirm the installation when Android's package installer prompts you.

---

## APK SHA-256 Verification

Before installing any APK, verify that the downloaded file's public SHA-256 checksum matches the official value published by **Yash Tech And Tricks** for this release. This is a public file integrity hash of the `.apk` installer — not a private signing key.

| Verification Field | Official Value (`v1.0.0`) |
| :--- | :--- |
| **Package Name (Application ID)** | `com.yashtechandtricks.yashtechstudio` |
| **Version Name / Version Code** | `1.0.0` / `1` |
| **APK File Name** | `YashTechStudio-v1.0.0.apk` |
| **APK SHA-256 Checksum** | `[PENDING — Will be published with the official v1.0.0 release]` |

### How to Verify

**Linux, macOS, or Android (Termux):**

```bash
sha256sum YashTechStudio-v1.0.0.apk
# Or compare directly against the published checksum file:
sha256sum -c YashTechStudio-v1.0.0.apk.sha256
```

**Windows PowerShell:**

```powershell
Get-FileHash .\YashTechStudio-v1.0.0.apk -Algorithm SHA256
```

The output hash must match the official checksum in the table above. If the values do not match, do not install the file and report it via [GitHub Issues](https://github.com/yashgamer9391-hash/Yash-Tech-Studio/issues).

---

## VirusTotal Security Scan

An independent VirusTotal scan of the official `YashTechStudio-v1.0.0.apk` release asset will be linked here upon the official `v1.0.0` release publication.

| Field | Status |
| :--- | :--- |
| **VirusTotal Scan URL** | `[PENDING — Will be linked with the official v1.0.0 release]` |

> **Important:** Only trust a VirusTotal scan of the APK file downloaded directly from the official GitHub Releases page above. Scans of APKs obtained from third-party sources cannot be verified as authentic.

---

## Frequently Asked Questions

**Is Yash Tech Studio safe to download from GitHub?**

Yes. Official releases of Yash Tech Studio (`com.yashtechandtricks.yashtechstudio`) are published exclusively on this GitHub repository's [Releases](https://github.com/yashgamer9391-hash/Yash-Tech-Studio/releases/latest) page by Yash Tech And Tricks. Every official APK release will include a publicly available SHA-256 checksum file for independent integrity verification, and is protected internally by an 8-layer `SecurityGuard` runtime self-audit and an 8-check Pre-Build Security Gate.

---

**Why does Android show "Install unknown apps" during installation?**

Android displays the *Install unknown apps* prompt for every application installed outside the Google Play Store, including applications distributed directly from GitHub Releases. This is standard Android behavior. Enable the permission for your browser or file manager for the duration of the install, then disable it immediately afterward.

---

**Why does Yash Tech Studio request `REQUEST_INSTALL_PACKAGES`?**

Yash Tech Studio is an on-device Android IDE that compiles real `.apk` files locally using the YTS Build Core. When you finish building your own application and tap **Install APK** inside the APK Vault, Android requires `REQUEST_INSTALL_PACKAGES` so the IDE can hand your newly compiled APK to Android's official system package installer. This permission is never used for any other purpose.

---

**Does Yash Tech Studio upload or read my AI API keys?**

No. All AI provider keys — Gemini, Groq, OpenRouter, Hugging Face, Mistral, Cohere, Together, Fireworks, DeepSeek, or any custom OpenAI-compatible endpoint — are encrypted locally on your device using AES-256-GCM hardware-backed Android Keystore preferences. API requests go directly from your device to your chosen provider using your own key. Yash Tech And Tricks never receives, stores, or proxies your keys.

---

**Where is the official APK hosted, and how do I receive updates?**

All official APKs are hosted exclusively under [GitHub Releases](https://github.com/yashgamer9391-hash/Yash-Tech-Studio/releases/latest). Compiled `.apk` binaries are never committed inside the git source tree, keeping repository cloning fast while guaranteeing immutable release assets and accurate public download counters. Watch this repository or check the Releases page for new versions.

---

**Does Yash Tech Studio collect telemetry or analytics?**

Refer to the [Privacy Policy](PRIVACY_POLICY.md) for a complete and accurate description of all data handling, Firebase usage, and data deletion procedures.

---

## Privacy & Terms

| Document | Description |
| :--- | :--- |
| [Privacy Policy](PRIVACY_POLICY.md) | Full details on data collection, Firebase Auth, AES-256-GCM encryption, and data deletion |
| [Terms of Use](TERMS.md) | Terms governing the use of Yash Tech Studio |
| [Security Policy](SECURITY.md) | Vulnerability reporting policy and security contact |
| [Contributing Guidelines](CONTRIBUTING.md) | How to contribute to this project |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Community standards and expected behavior |
| [Release & SEO Playbook](RELEASE_AND_SEO_PLAYBOOK.md) | Maintainer SOP for releases and documentation |

---

## Developer & Community

| Channel | Link |
| :--- | :--- |
| Report a Bug | [Open a Bug Report](https://github.com/yashgamer9391-hash/Yash-Tech-Studio/issues/new?template=bug_report.yml) |
| Request a Feature | [Open a Feature Request](https://github.com/yashgamer9391-hash/Yash-Tech-Studio/issues/new?template=feature_request.yml) |
| YouTube Tutorials | [youtube.com/@YashTechAndTricks](https://www.youtube.com/@YashTechAndTricks) |
| Official Repository | [github.com/yashgamer9391-hash/Yash-Tech-Studio](https://github.com/yashgamer9391-hash/Yash-Tech-Studio) |

---

## Official Links

| Resource | URL |
| :--- | :--- |
| **Official Website** | [yashgamer9391-hash.github.io/Yash-Tech-Studio/](https://yashgamer9391-hash.github.io/Yash-Tech-Studio/) |
| **Latest APK Download** | [github.com/yashgamer9391-hash/Yash-Tech-Studio/releases/latest](https://github.com/yashgamer9391-hash/Yash-Tech-Studio/releases/latest) |
| **GitHub Repository** | [github.com/yashgamer9391-hash/Yash-Tech-Studio](https://github.com/yashgamer9391-hash/Yash-Tech-Studio) |
| **YouTube Channel** | [youtube.com/@YashTechAndTricks](https://www.youtube.com/@YashTechAndTricks) |
| **Developer Brand** | Yash Tech And Tricks |

---

<div align="center">
  <sub>Copyright &copy; 2026 Yash Tech And Tricks &nbsp;&middot;&nbsp; Yash Tech Studio &nbsp;&middot;&nbsp; <code>com.yashtechandtricks.yashtechstudio</code></sub>
</div>
