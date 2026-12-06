# Privacy Policy — Yash Tech Studio

**Effective Date:** December 5, 2026  
**Application Name:** Yash Tech Studio  
**Package Name / Application ID:** `com.yashtechandtricks.yashtechstudio`  
**Developer / Brand:** Yash Tech And Tricks  
**Official YouTube Channel:** [https://www.youtube.com/@YashTechAndTricks](https://www.youtube.com/@YashTechAndTricks)  
**Official Website:** `https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/`  
**Official Support Channel:** [GitHub Issues](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/issues) & In-App Feedback Inbox

---

## 1. Overview & Commitment to Developer Privacy

**Yash Tech Studio** ("the App"), developed and published by **Yash Tech And Tricks**, is an on-device Android & web-hybrid Integrated Development Environment (IDE). We respect your privacy and your intellectual property: **we do not sell, rent, trade, or harvest your personal source code, projects, or API keys.**

This Privacy Policy explains what data is processed locally on your device, what optional cloud services are used when you sign in, and how third-party SDKs operate inside the App.

---

## 2. Data Stored Strictly On-Device (Never Uploaded to Us)

The following data remains exclusively inside your device's private application sandbox or local storage:

1. **Source Code, Projects & Local Snapshots:**  
   All Java, Kotlin, XML, HTML/JS files, Maven Central JARs (`app/libs/`), `SnapBits` code snippets, `VaultKeys` RSA/EC keystores, compiled APKs in the **APK Vault**, and **Local Project Snapshots** are stored locally on your device (Room DB and app-private storage). Yash Tech And Tricks never copies or reads your private project source code.
2. **User-Supplied AI Provider API Keys (AES-256-GCM):**  
   When you enter an API key for Gemini, Groq, OpenRouter, Hugging Face, Mistral, Cohere, Together, Fireworks, DeepSeek, or a custom OpenAI-compatible endpoint, that key is encrypted locally using **AES-256-GCM hardware-backed Android Keystore preferences**. Keys are transmitted **only** directly from your device to the AI provider endpoint you selected when you invoke Forge AI features.
3. **Forge SDK Runtime Files:**  
   Pre-bundled Forge SDK packages (`files/forge_sdk/*.ytsdata`) are extracted and SHA-256 verified locally on-device.

---

## 3. Account & Cloud Data (Optional Firebase Services)

If you choose to sign in or submit community feedback, the App uses Google Firebase services:

- **Firebase Authentication (Credential Manager Google Sign-In):**  
  Processes your Google account identifier (`uid`), display name, email address, and profile photo URL solely to authenticate your session.
- **Cloud Firestore:**  
  Stores authenticated user profile metadata (with strict server-side zero-trust rules ensuring zero client privilege escalation), serverless studio broadcast notifications, and voluntary **Bug Reports / Feature Suggestions** you submit from inside the App.
- **Firebase App Check:**  
  Verifies that backend requests originate from an authentic, untampered installation of `com.yashtechandtricks.yashtechstudio` to protect against abuse.

---

## 4. Advertising (Unity Ads SDK)

Yash Tech Studio integrates the **Unity Ads SDK** to support free access to the IDE. Unity Ads may collect device identifiers (including the Android Advertising ID via `com.google.android.gms.permission.AD_ID`), IP address, device model, OS version, and ad interaction metrics in accordance with Unity's privacy policy. You can reset or limit ad personalization at any time in your Android device settings (`Settings → Google → Ads` or `Settings → Privacy → Ads`).

---

## 5. AI Provider Requests & Maven Central

- **AI Requests:** When you use **Forge AI Full-App Builder** or **AutoPatch**, prompts, code excerpts, or optional image/document attachments you explicitly provide are sent directly to the third-party AI provider whose API key you configured, subject to that provider's terms and privacy policy.
- **Maven Central JAR Importer:** Searches and downloads public open-source libraries directly from Maven Central over HTTPS into your project's `app/libs/` directory.

---

## 6. Android Permissions & Privacy-Preserving Access

| Permission | Purpose |
| :--- | :--- |
| `INTERNET`, `ACCESS_NETWORK_STATE`, `ACCESS_WIFI_STATE` | Connectivity checks, direct AI API calls, Maven Central JAR downloads, Firebase Auth/Firestore sync, and Unity Ads. |
| `VIBRATE` | Haptic feedback on build events and editor interactions. |
| `POST_NOTIFICATIONS` (Android 13+) | Optional build-ready notifications and studio broadcast alerts. |
| `REQUEST_INSTALL_PACKAGES` | Triggered only when you tap **Install APK** in the APK Vault to open Android's system package installer for an APK you compiled on-device. |
| `com.google.android.gms.permission.AD_ID` | Unity Ads SDK compliance. |

**Zero Broad Storage Permissions:** Yash Tech Studio does **not** request `READ_EXTERNAL_STORAGE`, `READ_MEDIA_IMAGES`, or `READ_MEDIA_VIDEO`. Image and document attachments use Android's privacy-preserving Photo Picker (`PickVisualMedia`) and Storage Access Framework (`OpenDocument`), granting access strictly to the individual items you explicitly choose.

---

## 7. Data Retention & Deletion Requests

- **Local Data:** Uninstalling Yash Tech Studio or clearing App Storage removes all local Room databases, snapshots, VaultKeys, and encrypted API key preferences from your device.
- **Cloud Account & Feedback Data:** To request deletion of your Firebase Auth account, profile record, or submitted Bug Reports/Suggestions, submit a deletion request via the in-app **Feedback Inbox** or open a support ticket on [GitHub Issues](https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/issues) (do not post private credentials publicly). Deletion requests are processed within 30 days.

---

## 8. Children's Privacy

Yash Tech Studio is a developer IDE intended for general programming audiences and is not directed at children under the age of 13 (or the applicable age of digital consent in your jurisdiction). We do not knowingly collect personal information from children.

---

## 9. Changes to This Policy

We may update this Privacy Policy as new features or legal requirements evolve. Updates will be published in this repository (`PRIVACY_POLICY.md`) and on our official website (`https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/privacy.html`) with a revised effective date.

---

## 10. Official Channels

- **Developer:** Yash Tech And Tricks
- **YouTube:** [https://www.youtube.com/@YashTechAndTricks](https://www.youtube.com/@YashTechAndTricks)
- **GitHub Repository:** `https://github.com/<GITHUB_USERNAME>/<REPO_NAME>`
- **Support Issues:** `https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/issues`
