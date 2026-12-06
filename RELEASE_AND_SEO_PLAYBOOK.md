# Yash Tech Studio — Official GitHub Setup, Release & Google SEO Playbook

**Authoritative Maintainer SOP for Yash Tech And Tricks**  
**App:** Yash Tech Studio (`com.yashtechandtricks.yashtechstudio`)  
**Initial Release:** `v1.0.0` (Version Code: `1`)  
**Target:** Solo Developer Workflow (Works on Desktop Browser or Android Mobile Browser / Termux)

---

## Part 1: Exact GitHub Repository Setup

### 1.1 Recommended Repository Name
Create a clean, canonical public repository under your GitHub account (`<GITHUB_USERNAME>`):
- **Repository Name (`<REPO_NAME>`):** `yash-tech-studio` (clean, lowercase, matches brand search intent)
- **Visibility:** `Public` (required for free unlimited GitHub Releases APK bandwidth and public GitHub Pages)
- **Initialize:** Do **not** add an empty default README if you are pushing this package directly.

### 1.2 Repository "About" Section (Top-Right Gear Icon on GitHub)
Click the **Gear icon** next to **About** on your GitHub repository homepage and fill in these exact fields:
- **Description:**  
  `Official home of Yash Tech Studio (com.yashtechandtricks.yashtechstudio) — On-device Android & web-hybrid IDE with YTS Build Core, 40+ Forge SDK packages, Forge AI Builder, and 8-Layer SecurityGuard by Yash Tech And Tricks.`
- **Website:**  
  `https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/`
- **Checkboxes:** Uncheck "Packages" and "Environments"; keep **"Releases"** checked so your latest APK appears prominently in the sidebar.

### 1.3 Exact 12 GitHub Topics (Add in "About" → Topics)
Copy and paste these exact 12 topic tags (all lowercase, hyphenated):

1. `yash-tech-studio`
2. `yash-tech-and-tricks`
3. `android-ide`
4. `on-device-ide`
5. `apk-builder`
6. `kotlin`
7. `jetpack-compose`
8. `material-design-3`
9. `android-development`
10. `ai-app-builder`
11. `mobile-ide`
12. `android-security`

### 1.4 Enable Private Vulnerability Reporting (Zero Personal Email Needed)
In your GitHub repository → **Settings → Code security and analysis**, enable **Private vulnerability reporting**. Users can then report bugs or security issues confidentially through GitHub without you ever sharing a personal email address.

---

## Part 2: How to Publish & Replace APKs in GitHub Releases Without Breaking Links

**Golden Rule:** Never commit `.apk` files into your git branches (`main`). Always upload APKs as **GitHub Release Assets**. This keeps your git history tiny (`< 5 MB`) while giving unlimited worldwide download bandwidth via GitHub's CDN.

Your `README.md` and `docs/index.html` always point to:
`https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest`  
And `docs/index.html` dynamically queries `https://api.github.com/repos/<GITHUB_USERNAME>/<REPO_NAME>/releases/latest` to find the `.apk` asset URL, file size, tag, and release notes automatically!

### 2.1 Before Uploading Any APK: Generate Public APK Checksum & VirusTotal Scan

*(Note: The `sha256sum` below hashes only the public `.apk` file so users can verify their download was not corrupted. It does **not** expose your private keystore or secrets.)*

```bash
# Generate the public SHA-256 checksum file for your release APK (Linux / macOS / Termux)
sha256sum YashTechStudio-v1.0.0.apk > YashTechStudio-v1.0.0.apk.sha256
cat YashTechStudio-v1.0.0.apk.sha256
```

On Windows PowerShell:
```powershell
(Get-FileHash .\YashTechStudio-v1.0.0.apk -Algorithm SHA256).Hash.ToLower() + "  YashTechStudio-v1.0.0.apk" | Out-File -Encoding ascii YashTechStudio-v1.0.0.apk.sha256
```

**VirusTotal Verification:**
1. Go to [https://www.virustotal.com](https://www.virustotal.com) and upload `YashTechStudio-v1.0.0.apk`.
2. Wait for the scan to finish and copy the permanent analysis URL (e.g., `https://www.virustotal.com/gui/file/<SHA256>`).
3. Replace `[PASTE_YOUR_VIRUSTOTAL_SCAN_URL_HERE]` and `[PASTE_YOUR_RELEASE_SHA256_HERE]` in `README.md`, `SECURITY.md`, `docs/index.html`, and your Release Notes.

### 2.2 Publishing Your Initial Release (`v1.0.0`)

1. Open your GitHub repository → click **Releases** (right sidebar) → **Draft a new release**.
2. **Choose a tag:** Type `v1.0.0` and click **Create new tag: v1.0.0 on publish**.
3. **Release title:** `Yash Tech Studio v1.0.0 (Official Release)`
4. **Release notes:** Include changelog highlights + paste the APK SHA-256 and VirusTotal link.
5. **Attach binaries:** Drag & drop (or tap to select from Android Files):
   - `YashTechStudio-v1.0.0.apk`
   - `YashTechStudio-v1.0.0.apk.sha256`
6. Check **"Set as the latest release"**.
7. Click **Publish release**.

### 2.3 Scenario A: Hotfix — Delete Old APK & Replace APK Inside the SAME Release

Use this if you caught a packaging mistake in `v1.0.0` right after publishing and want to swap the binary cleanly without breaking `releases/latest`:

1. Go to `https://github.com/<GITHUB_USERNAME>/<REPO_NAME>/releases`.
2. Click the **Pencil (Edit release)** icon on `v1.0.0`.
3. Scroll down to **Attached binaries**:
   - Click the **Trash / X** icon next to `YashTechStudio-v1.0.0.apk` and `YashTechStudio-v1.0.0.apk.sha256`.
4. Upload the fixed `YashTechStudio-v1.0.0.apk` and regenerated `YashTechStudio-v1.0.0.apk.sha256`.
5. Update the SHA-256 hash and new VirusTotal scan URL in the release description (and commit the updated hash to `README.md`, `SECURITY.md`, and `docs/index.html`).
6. Click **Update release**.
7. **Result:** Every `releases/latest` link and your GitHub Pages website button automatically serve the new APK within ~60 seconds (GitHub API cache TTL).

### 2.4 Scenario B: Shipping a New Version (`v1.0.1`, `v1.1.0`, etc.)

Use this for all normal updates (recommended so version numbers increment cleanly for Android users):

1. Bump `versionCode` (e.g., `2`) and `versionName` (e.g., `"1.0.1"`) in your Android `build.gradle.kts`.
2. Sign with the **exact same release `.jks` keystore** (see Section 2.5 below).
3. Draft a **new release** on GitHub with tag `v1.0.1`.
4. Upload `YashTechStudio-v1.0.1.apk` and `YashTechStudio-v1.0.1.apk.sha256`.
5. Ensure **"Set as the latest release"** is checked and click **Publish release**.
6. Update the static fallback version & SHA-256 checksum in `README.md`, `SECURITY.md`, and `docs/index.html` (`softwareVersion` JSON-LD).
7. **Optional:** If you want to retire an old broken build, edit the old `v1.0.0` release and delete its `.apk` asset—your `releases/latest` links and website button automatically point to `v1.0.1`!

### 2.5 Private Maintainer Reminder: Keystore Backup & Firebase Console

1. **Keep your `.jks` file strictly offline/private (NEVER upload it to GitHub).**  
   Android requires updates (`v1.0.1`) to be signed with the same `.jks` key as `v1.0.0` so users can update smoothly without losing local Room DB projects or VaultKeys.
2. **Private Firebase Console Setup (for Google Sign-In & App Check):**  
   Inside your private Firebase Console → **Project Settings → Your Android App (`com.yashtechandtricks.yashtechstudio`)**, register your release keystore's SHA-1 and SHA-256 privately with Firebase so Credential Manager Google Sign-In and App Check authenticate release builds. You do **not** need to publish those keystore fingerprints on GitHub.

---

## Part 3: 30-Day Google Search & Google AI Recognition Checklist

Google Search, Google AI Overviews, and Safe Browsing evaluate **entity consistency**, **structured data**, and **corroborating authoritative signals** across the web. Follow this exact 30-day plan:

### Days 1–3: Launch Infrastructure & Replace Placeholders
- [ ] Replace `<GITHUB_USERNAME>`, `<REPO_NAME>`, `[PASTE_YOUR_RELEASE_SHA256_HERE]`, and `[PASTE_YOUR_VIRUSTOTAL_SCAN_URL_HERE]` across all repository files.
- [ ] Upload high-res screenshots to `docs/assets/screenshots/` and app icon (`512 × 512` PNG) to `docs/assets/icon.png` + `docs/assets/og-banner.png` (`1200 × 630` PNG).
- [ ] Push all files to the `main` branch.
- [ ] Enable **GitHub Pages**:
  1. Open Repo **Settings → Pages**.
  2. Under **Build and deployment → Source**, select **Deploy from a branch**.
  3. Select branch **`main`** and folder **`/docs`**, then click **Save**.
  4. Wait 2 minutes and verify `https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/` loads cleanly with HTTPS enforced.

### Days 4–7: Google Search Console & Structured Data Verification
- [ ] Open [Google Search Console](https://search.google.com/search-console) and add a **URL prefix** property: `https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/`.
- [ ] Verify ownership using the **HTML tag** verification method (paste the `<meta name="google-site-verification" content="..." />` tag inside `docs/index.html` `<head>`, push, and click **Verify**).
- [ ] Submit your sitemap in Search Console → **Sitemaps**: enter `sitemap.xml` (`https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/sitemap.xml`).
- [ ] Run **URL Inspection** on both `https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/` and `https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/privacy.html`, and click **Request Indexing**.
- [ ] Validate your JSON-LD `@graph` (`Organization` + `SoftwareApplication` + `FAQPage`) using Google's [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/) with zero errors.

### Days 8–14: Establish the 3-Way Entity Verification Loop
Google's Knowledge Graph connects entities when **three independent official surfaces cross-link each other with identical facts** (`Yash Tech Studio`, `Yash Tech And Tricks`, `com.yashtechandtricks.yashtechstudio`, `v1.0.0`):

1. **YouTube (`https://www.youtube.com/@YashTechAndTricks`):**
   - Add your official GitHub Pages URL (`https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/`) and GitHub Repo URL (`https://github.com/<GITHUB_USERNAME>/<REPO_NAME>`) in your YouTube Channel **About / Links** section.
   - Publish an official **"Yash Tech Studio v1.0.0 Launch & Official APK Download"** video on `@YashTechAndTricks` with the exact package name `com.yashtechandtricks.yashtechstudio` and official GitHub Pages/Releases link in the description.
2. **GitHub Repository (`https://github.com/<GITHUB_USERNAME>/<REPO_NAME>`):**
   - Set the **About → Website** field to `https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/`.
   - Keep `README.md` linked back to `@YashTechAndTricks` and the GitHub Pages site.
3. **GitHub Pages Official Website (`https://<GITHUB_USERNAME>.github.io/<REPO_NAME>/`):**
   - JSON-LD `sameAs` links to both `https://github.com/<GITHUB_USERNAME>/<REPO_NAME>` and `https://www.youtube.com/@YashTechAndTricks`.

### Days 15–30: Trust Signals, VirusTotal Hygiene & Indexing Monitoring
- [ ] Publish your VirusTotal scan link on every GitHub Release and inside `README.md` / `SECURITY.md` / `docs/index.html`.
- [ ] If any security vendor flags a heuristic false positive (common for newly compiled APKs containing an in-process compiler/DEX pipeline), submit a **false-positive vendor review** with your official GitHub Release link and `SECURITY.md` explanation.
- [ ] Check Google Search Console **Coverage / Pages** and **Enhancements (FAQ / Software App)** weekly for crawl errors.
- [ ] Search `site:<GITHUB_USERNAME>.github.io/<REPO_NAME>` and `"Yash Tech Studio" "Yash Tech And Tricks"` on Google to confirm your rich title, description, and FAQ snippets are indexed accurately.
