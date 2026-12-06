# Security Policy — Yash Tech Studio

**Application:** Yash Tech Studio (`com.yashtechandtricks.yashtechstudio`)  
**Developer:** Yash Tech And Tricks  
**Private Vulnerability Reporting:** [GitHub Security Advisories](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/security/advisories/new)

---

## 1. Supported Versions

Security updates, bug fixes, and verified APK releases are provided exclusively for the latest stable release published on [GitHub Releases](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest).

| Version | Version Code | Supported | Official Release Link |
| :--- | :--- | :--- | :--- |
| `1.0.0` (Latest) | `1` | Yes | [`releases/latest`](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest) |

---

## 2. Official APK File Integrity Verification

Every official **Yash Tech Studio** release is published on GitHub Releases alongside a public `.sha256` file checksum and an independent VirusTotal scan report. *(Note: An APK file SHA-256 checksum is simply a public mathematical digest of the installer file—never a private key or secret.)*

### Official Release Checksum (`v1.0.0`)

- **Package ID:** `com.yashtechandtricks.yashtechstudio`
- **APK File:** `YashTechStudio-v1.0.0.apk`
- **APK File SHA-256 Checksum:** `[PASTE_YOUR_RELEASE_SHA256_HERE]`
- **VirusTotal Scan Report:** `[PASTE_YOUR_VIRUSTOTAL_SCAN_URL_HERE]`

### Step-by-Step Verification Command

```bash
# Verify APK file integrity against the published .sha256 checksum
sha256sum YashTechStudio-v1.0.0.apk
sha256sum -c YashTechStudio-v1.0.0.apk.sha256
```

If the SHA-256 file hash differs from the official checksum published on GitHub Releases, **do not install the file** and download directly from `releases/latest`.

---

## 3. Built-In Security Architecture of Yash Tech Studio

Yash Tech Studio is engineered with defense-in-depth protections for both the IDE itself and the Android applications you build:

1. **8-Layer `SecurityGuard` Runtime Self-Audit:**  
   Continuously validates application integrity, package identity, certificate consistency, and runtime tamper resistance inside Yash Tech Studio.
2. **Mandatory 8-Check Pre-Build Security Gate:**  
   Every user project passes through 8 mandatory static security checks before **YTS Build Core** compiles an APK—blocking hardcoded API secrets, cleartext network risks, and unsafe shell execution inside user-built apps.
3. **Hardware-Backed AES-256-GCM Secret Storage:**  
   User-supplied AI provider API keys are encrypted locally using Android's Keystore-backed AES-256-GCM cipher.
4. **SHA-256 Verified Forge SDK Extraction:**  
   All 40+ Forge SDK packages (`files/forge_sdk/*.ytsdata`) are verified with SHA-256 hashes during extraction into app-private storage.
5. **Zero-Trust Cloud Firestore & Firebase App Check:**  
   Administrative privileges (`role == "admin"`) are enforced strictly server-side in Firestore Security Rules, preventing client-side privilege escalation, backed by Firebase App Check attestation.
6. **Zero Broad Storage Permissions:**  
   Uses Android's `PickVisualMedia` Photo Picker and `OpenDocument` Storage Access Framework instead of requesting `READ_EXTERNAL_STORAGE` or `READ_MEDIA_*` permissions.

---

## 4. Responsible Vulnerability Disclosure

If you discover a security vulnerability in **Yash Tech Studio**, our Firestore rules, our GitHub Pages website, or our distribution pipeline, please report it **privately** before public disclosure:

- **Private Reporting (Recommended):** Use GitHub's built-in **Security → Advisories → Report a vulnerability** form (`https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/security/advisories/new`). This keeps reports strictly confidential without exposing personal emails.
- **Please Do Not:** Post active exploits, exposed credentials, or zero-day reproduction steps in public GitHub Issues.

### What to Include in a Security Report
1. App version (`v1.0.0`, Version Code `1`) and Android OS version / device model.
2. Clear description of the vulnerability and potential security impact.
3. Step-by-step reproduction instructions or minimal proof of concept.
4. Any suggested remediation (optional).

We aim to acknowledge security reports within **48 hours** and provide status updates until a patched release is shipped.
