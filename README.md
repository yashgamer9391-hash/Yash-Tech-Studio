<div align="center">

<img src="docs/assets/app-icon.png" alt="Yash Tech Studio App Icon" width="104" height="104" />

# Yash Tech Studio

**On-Device Android & Web-Hybrid IDE, YTS Build Core, and Forge AI App Builder**

Created and maintained by **[Yash Tech And Tricks](https://www.youtube.com/@YashTechAndTricks)**

[![Latest Release](https://img.shields.io/github/v/release/<GITHUB_USERNAME>/<REPO_NAME>?style=for-the-badge&color=2563EB&label=Latest%20Release)](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest)
[![Total Downloads](https://img.shields.io/github/downloads/<GITHUB_USERNAME>/<REPO_NAME>/total?style=for-the-badge&color=1E3A8A&label=APK%20Downloads)](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest)
[![Platform](https://img.shields.io/badge/Android-7.0%2B%20%7C%20API%2024--36-0B1E47?style=for-the-badge&logo=android&logoColor=white)](#technical-specifications)
[![Package ID](https://img.shields.io/badge/Package-com.yashtechandtricks.yashtechstudio-4F46E5?style=for-the-badge)](#official-download--authenticity-verification)
[![YouTube](https://img.shields.io/badge/YouTube-%40YashTechAndTricks-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@YashTechAndTricks)
[![Terms](https://img.shields.io/badge/License-%26%20Terms-1E293B?style=for-the-badge)](TERMS.md)

[Official Website](https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/) · [Download Latest APK](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest) · [Verify Checksum](#official-download--authenticity-verification) · [Permissions](PRIVACY_POLICY.md) · [YouTube Tutorials](https://www.youtube.com/@YashTechAndTricks)

</div>

---

> ### Official Download & Authenticity Verification
>
> - **Official APK Download (Always Latest):** [`https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest`](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest)
> - **Official Landing Page:** [`https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/`](https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/)
> - **Official Package ID:** `com.yashtechandtricks.yashtechstudio`
> - **Current Release:** `v1.0.0` (Version Code `1`)
> - **VirusTotal Independent Scan Report:** [`[PASTE_YOUR_VIRUSTOTAL_SCAN_URL_HERE]`]([PASTE_YOUR_VIRUSTOTAL_SCAN_URL_HERE])
>
> **Important Notice on Android "Install Unknown Apps":**  
> Because **Yash Tech Studio** is distributed directly from this official GitHub repository rather than Google Play, Android displays its standard *"Install unknown apps"* prompt on first install. Additionally, Yash Tech Studio requests `REQUEST_INSTALL_PACKAGES` strictly so you can tap **Install APK** inside the app's **APK Vault** to launch Android's system package installer for the APKs you compile on your own device. Never install builds from third-party APK mirror sites—always download directly from GitHub Releases and verify the public APK SHA-256 checksum below.

---

## Table of Contents

- [Official Download & Authenticity Verification](#official-download--authenticity-verification)
- [APK Integrity Verification](#apk-integrity-verification)
- [Technical Specifications](#technical-specifications)
- [Core Features & Architecture](#core-features--architecture)
- [Screenshot Gallery](#screenshot-gallery)
- [Transparent Android Permissions Disclosure](#transparent-android-permissions-disclosure)
- [Frequently Asked Questions (FAQ)](#frequently-asked-questions-faq)
- [Governance, Security & Support](#governance-security--support)
- [Official Links](#official-links)

---

## APK Integrity Verification

Before installing any APK, confirm that the downloaded file's **public SHA-256 file checksum** matches the official release asset published by **Yash Tech And Tricks** (this is simply a public file integrity hash of the `.apk` installer, never a private key).

| Verification Field | Official Value (`v1.0.0`) |
| :--- | :--- |
| **Package Name (Application ID)** | `com.yashtechandtricks.yashtechstudio` |
| **Version Name / Version Code** | `1.0.0` (`1`) |
| **APK File Name** | `YashTechStudio-v1.0.0.apk` |
| **APK File SHA-256 Checksum** | `[PASTE_YOUR_RELEASE_SHA256_HERE]` |
| **VirusTotal Scan URL** | `[PASTE_YOUR_VIRUSTOTAL_SCAN_URL_HERE]` |

### Verify the Downloaded APK File (`sha256sum`)

```bash
# Linux / macOS / Android Termux
sha256sum YashTechStudio-v1.0.0.apk
# Or compare directly against the published .sha256 file:
sha256sum -c YashTechStudio-v1.0.0.apk.sha256
```

```powershell
# Windows PowerShell
Get-FileHash .\YashTechStudio-v1.0.0.apk -Algorithm SHA256
```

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

## Core Features & Architecture

### 1. On-Device YTS Build Core & 40+ Forge SDK Packages
- **In-Process Native Compilation Pipeline:** Compiles Java, Kotlin, Android XML layouts/resources, and HTML/JS web-hybrid applications directly inside the app without downloading external native binaries (`compile`, DEX conversion, APK v1/v2/v3 signing, and 4-byte ZipAlign).
- **40+ Pre-Bundled Forge SDK Packages & Shims:** Includes `ForgeUIKit`, `ForgeCharts`, `ForgeGameView`, `ForgePdf`, `ForgeQr`, `ForgeCrypto`, `ForgePrefs`, API 35 SDK stubs, Compose stubs, and Coroutines stubs.
- **Tamper-Verified Runtime Extraction:** All Forge SDK modules are extracted and SHA-256 verified inside app-private storage (`files/forge_sdk/*.ytsdata`).

### 2. Forge AI Full-App Builder & AutoPatch
- **10 Supported AI Providers:** Connect your own API keys for **Gemini**, **Groq**, **OpenRouter**, **Hugging Face**, **Mistral**, **Cohere**, **Together**, **Fireworks**, **DeepSeek**, or any **custom OpenAI-compatible endpoint**.
- **Hardware-Backed Key Security:** User-supplied AI API keys are stored strictly on-device inside AES-256-GCM hardware-backed Keystore preferences—never uploaded to Yash Tech And Tricks servers.
- **Full-App Project Wizard:** Multi-file project generation via *"Build Full App with AI"* complete with starter beginner-friendly `README.md` and optional Firebase configuration setup per generated project.
- **Clickable AutoPatch & Multimodal Context:** Tap Forge Build error diagnostics for targeted AI AutoPatch fixes, and attach screenshots, UI images, or specification documents directly to prompts.

### 3. Unlimited Importers & Local Time-Travel Snapshots
- **Live Maven Central JAR Importer:** Search and import Java/Android library JARs directly into `app/libs/`.
- **Zero-Permission Drawable Image Picker:** Uses Android's privacy-preserving `PickVisualMedia` photo picker without requesting broad storage access.
- **Asset File Importer (`OpenDocument`):** Import fonts, JSON, audio, or web assets cleanly via Storage Access Framework.
- **Project ZIP Import/Export & Time-Travel Snapshots:** Export or import complete project archives and create one-tap **Local Project Snapshots** for instant backup and rollback.

### 4. Pro Multi-Tab Code Editor & Source Tree
- **Multi-Tab & DualPane Editing:** Open multiple source files simultaneously or enable side-by-side DualPane mode.
- **Developer Typography & Code Intelligence:** JetBrains Mono typography controls, syntax highlighting, SmartFill autocomplete, and Static CodeGuard inspection.
- **Project-Wide Tooling:** Project-wide Find & Replace, visual `AndroidManifest.xml` Permissions Manager, and Quick New Screen/Activity generator.

### 5. Developer Tools Suite & APK Vault
- **ShellCore & DevStream:** Built-in ShellCore terminal workspace and DevStream live diagnostics log.
- **VaultKeys & SnapBits:** On-device RSA/EC keystore generator (`VaultKeys`) and reusable code snippet library (`SnapBits`).
- **PackInspect & APK Vault:** Inspect compiled APK manifests/signatures (`PackInspect`) and browse **APK Vault** build history with one-tap Android package installation and APK sharing.

### 6. Zero-Trust Security & Cloud Sync
- **8-Layer `SecurityGuard` Runtime Self-Audit:** Continuous runtime integrity verification inside Yash Tech Studio.
- **Mandatory 8-Check Pre-Build Security Gate:** Automatically scans user projects before compilation and blocks hardcoded API secrets, cleartext traffic risks, and unsafe shell execution inside user-built apps.
- **Zero-Trust Cloud Firestore & Serverless Broadcasts:** Strict Firestore rules (`role == "admin"` enforced server-side only; zero client privilege escalation), real-time Firestore broadcast notifications with Android notification channels, and a community Bug Report / Suggestion inbox.

---

## Screenshot Gallery

Place official high-resolution screenshots (`1080 × 2400` px portrait PNG/WebP or `1440 × 900` px landscape for tablet/Chromebook) inside `docs/assets/screenshots/` using the exact filenames below:

| Screenshot Slot | Target Path | Recommended Dimensions | Description |
| :--- | :--- | :--- | :--- |
| **01. Project Dashboard & Forge AI Wizard** | `docs/assets/screenshots/01_dashboard_forge_ai.png` | `1080 × 2400` px (9:20) | Home workspace showing project list, Forge AI "Build Full App" wizard, and quick snapshots. |
| **02. Pro Multi-Tab Editor & DualPane** | `docs/assets/screenshots/02_code_editor_dualpane.png` | `1080 × 2400` px (9:20) | JetBrains Mono syntax-highlighted Kotlin/Compose editor with SmartFill and CodeGuard alerts. |
| **03. YTS Build Core & AutoPatch** | `docs/assets/screenshots/03_yts_build_autopatch.png` | `1080 × 2400` px (9:20) | On-device compilation log (`compile`, DEX, APK v1/v2/v3 signing, ZipAlign) and clickable AutoPatch. |
| **04. APK Vault & PackInspect** | `docs/assets/screenshots/04_apk_vault_packinspect.png` | `1080 × 2400` px (9:20) | Built APK history with direct Android installation, APK sharing, and certificate inspection. |
| **05. Security Gate & VaultKeys** | `docs/assets/screenshots/05_security_gate_vaultkeys.png` | `1080 × 2400` px (9:20) | 8-check Pre-Build Security Gate summary and on-device RSA/EC keystore generator. |

```markdown
<!-- Uncomment once screenshots are placed in docs/assets/screenshots/ -->
<p align="center">
  <img src="docs/assets/screenshots/01_dashboard_forge_ai.png" width="18%" alt="Dashboard and Forge AI" />
  <img src="docs/assets/screenshots/02_code_editor_dualpane.png" width="18%" alt="Code Editor DualPane" />
  <img src="docs/assets/screenshots/03_yts_build_autopatch.png" width="18%" alt="YTS Build Core and AutoPatch" />
  <img src="docs/assets/screenshots/04_apk_vault_packinspect.png" width="18%" alt="APK Vault and PackInspect" />
  <img src="docs/assets/screenshots/05_security_gate_vaultkeys.png" width="18%" alt="Pre-Build Security Gate" />
</p>
```

---

## Transparent Android Permissions Disclosure

Yash Tech Studio enforces **data minimization** and **zero broad storage access**:

| Permission | Required? | Exact Purpose in Yash Tech Studio |
| :--- | :--- | :--- |
| `INTERNET` | Yes | AI provider API calls (using your own local keys), Maven Central JAR downloads, Firebase Auth/Firestore sync, and Unity Ads. |
| `ACCESS_NETWORK_STATE` | Yes | Checks active connectivity before Maven Central downloads, AI requests, or cloud sync. |
| `ACCESS_WIFI_STATE` | Yes | Network quality checks for large dependency downloads and telemetry-free diagnostics. |
| `VIBRATE` | Yes | Tactile haptic feedback on build completion, error alerts, and editor actions. |
| `POST_NOTIFICATIONS` | Optional (Android 13+) | Optional build-ready notifications and official studio broadcast alerts via Android notification channels. |
| `REQUEST_INSTALL_PACKAGES` | On-Demand | Triggered **strictly** when you tap **Install APK** in the APK Vault to launch Android's system package installer for APKs you built on-device. |
| `com.google.android.gms.permission.AD_ID` | Standard SDK | Required by the Unity Ads SDK for ad delivery and attribution compliance. |
| `READ_EXTERNAL_STORAGE` / `READ_MEDIA_IMAGES` / `READ_MEDIA_VIDEO` | **NOT REQUESTED** | Media and project files are accessed strictly through Android's privacy-preserving `PickVisualMedia` Photo Picker and `OpenDocument` Storage Access Framework. |

Read the complete [Privacy Policy](PRIVACY_POLICY.md) for full details on local AES-256-GCM key encryption, Firebase Auth, and data deletion.

---

## Frequently Asked Questions (FAQ)

### Is Yash Tech Studio safe to download from GitHub?
Yes. Official releases of **Yash Tech Studio** (`com.yashtechandtricks.yashtechstudio`) are published exclusively on this GitHub repository's [Releases](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest) page by **Yash Tech And Tricks**. Every APK is paired with a public `.sha256` file checksum and a VirusTotal scan link, and protected internally by an 8-layer `SecurityGuard` runtime self-audit and an 8-check Pre-Build Security Gate.

### Why does Android show "Install unknown apps" when installing the APK?
Android displays *"Install unknown apps"* for every application downloaded outside the Google Play Store (including direct GitHub Releases). Enabling installation for your browser or file manager once allows Android to verify and install `YashTechStudio-v1.0.0.apk`. You can disable that browser permission immediately after installation.

### Why does Yash Tech Studio request `REQUEST_INSTALL_PACKAGES`?
Because Yash Tech Studio is an **on-device Android IDE** that compiles real `.apk` files locally using the YTS Build Core. When you finish building your own app and tap **Install APK** inside the APK Vault, Android requires `REQUEST_INSTALL_PACKAGES` so the IDE can hand your newly built APK to Android's official system package installer.

### Does Yash Tech Studio upload or read my AI API keys?
No. All AI provider keys (Gemini, Groq, OpenRouter, Hugging Face, Mistral, Cohere, Together, Fireworks, DeepSeek, or custom OpenAI-compatible endpoints) are encrypted locally on your device using **AES-256-GCM hardware-backed Android Keystore preferences**. Requests to your selected AI provider go directly from your device using your own key.

### Where is the official APK hosted, and how do updates work?
All official APKs are hosted exclusively under [GitHub Releases](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest) (`https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest`). Compiled `.apk` binaries are never committed inside the git source tree, keeping cloning fast while guaranteeing immutable release assets and public download counters.

---

## Governance, Security & Support

- [Privacy Policy](PRIVACY_POLICY.md)
- [Terms of Use](TERMS.md)
- [Security Policy & Vulnerability Reporting](SECURITY.md)
- [Contributing Guidelines](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Release & SEO Playbook (Maintainer SOP)](RELEASE_AND_SEO_PLAYBOOK.md)
- [Report a Bug](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/issues/new?template=bug_report.yml) · [Request a Feature](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/issues/new?template=feature_request.yml)

---

## Official Links

- **Official Website:** [https://\<GITHUB_USERNAME\>.github.io/\<REPO_NAME\>/](https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/)
- **Latest Official APK:** [https://github.com/\<GITHUB_USERNAME\>/\<REPO_NAME\>/releases/latest](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest)
- **Official YouTube Channel:** [https://www.youtube.com/@YashTechAndTricks](https://www.youtube.com/@YashTechAndTricks)
- **Developer Brand:** Yash Tech And Tricks

---

<div align="center">
  <sub>© 2026 Yash Tech And Tricks · Yash Tech Studio (<code>com.yashtechandtricks.yashtechstudio</code>)</sub>
</div>
