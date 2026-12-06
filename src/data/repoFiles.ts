import readmeRaw from '@/README.md?raw';
import docsIndexRaw from '@/docs/index.html?raw';
import docsPrivacyRaw from '@/docs/privacy.html?raw';
import docsRobotsRaw from '@/docs/robots.txt?raw';
import docsSitemapRaw from '@/docs/sitemap.xml?raw';
import privacyPolicyRaw from '@/PRIVACY_POLICY.md?raw';
import termsRaw from '@/TERMS.md?raw';
import securityRaw from '@/SECURITY.md?raw';
import codeOfConductRaw from '@/CODE_OF_CONDUCT.md?raw';
import contributingRaw from '@/CONTRIBUTING.md?raw';
import bugReportRaw from '@/.github/ISSUE_TEMPLATE/bug_report.yml?raw';
import featureRequestRaw from '@/.github/ISSUE_TEMPLATE/feature_request.yml?raw';
import gitignoreRaw from '@/.gitignore?raw';
import playbookRaw from '@/RELEASE_AND_SEO_PLAYBOOK.md?raw';

export type FileCategory = 'all' | 'docs' | 'website' | 'governance' | 'github';

export interface RepoFileItem {
  id: string;
  path: string;
  title: string;
  category: Exclude<FileCategory, 'all'>;
  language: 'markdown' | 'html' | 'xml' | 'yaml' | 'text';
  summary: string;
  content: string;
}

export interface RepoConfig {
  githubUsername: string;
  repoName: string;
  releaseSha256: string;
  virusTotalUrl: string;
}

export const DEFAULT_REPO_CONFIG: RepoConfig = {
  githubUsername: '<GITHUB_USERNAME>',
  repoName: '<REPO_NAME>',
  releaseSha256: '[PASTE_YOUR_RELEASE_SHA256_HERE]',
  virusTotalUrl: '[PASTE_YOUR_VIRUSTOTAL_SCAN_URL_HERE]',
};

export const REPO_FILES: RepoFileItem[] = [
  {
    id: 'docs-index',
    path: 'docs/index.html',
    title: 'Official GitHub Pages Site',
    category: 'website',
    language: 'html',
    summary: 'Light-theme responsive landing page with @graph JSON-LD SEO schema and live GitHub Releases API script.',
    content: docsIndexRaw,
  },
  {
    id: 'readme',
    path: 'README.md',
    title: 'Master Repository README',
    category: 'docs',
    language: 'markdown',
    summary: 'Shields.io badges, authenticity verification, full feature matrix, permissions table, and rich-snippet FAQ.',
    content: readmeRaw,
  },
  {
    id: 'docs-privacy',
    path: 'docs/privacy.html',
    title: 'GitHub Pages Privacy Page',
    category: 'website',
    language: 'html',
    summary: 'Web-hosted privacy policy matching the official light-theme site and Google Search Console canonical URL.',
    content: docsPrivacyRaw,
  },
  {
    id: 'docs-robots',
    path: 'docs/robots.txt',
    title: 'Search Crawler Directives',
    category: 'website',
    language: 'text',
    summary: 'Permits full Googlebot indexing and declares the canonical GitHub Pages sitemap location.',
    content: docsRobotsRaw,
  },
  {
    id: 'docs-sitemap',
    path: 'docs/sitemap.xml',
    title: 'XML Sitemap',
    category: 'website',
    language: 'xml',
    summary: 'Structured URL inventory for Search Console submission covering index.html and privacy.html.',
    content: docsSitemapRaw,
  },
  {
    id: 'playbook',
    path: 'RELEASE_AND_SEO_PLAYBOOK.md',
    title: 'Release & Google SEO Playbook',
    category: 'docs',
    language: 'markdown',
    summary: 'Solo-maintainer SOP for repo topics, swapping APKs without breaking links, and 30-day Google indexing.',
    content: playbookRaw,
  },
  {
    id: 'privacy',
    path: 'PRIVACY_POLICY.md',
    title: 'Privacy Policy',
    category: 'governance',
    language: 'markdown',
    summary: 'Covers local AES-256-GCM key storage, Firebase Auth, Firestore rules, Unity Ads, and GitHub support.',
    content: privacyPolicyRaw,
  },
  {
    id: 'terms',
    path: 'TERMS.md',
    title: 'Terms of Use',
    category: 'governance',
    language: 'markdown',
    summary: 'Defines acceptable use, user responsibility for compiled apps, keystore backups, and official APK sources.',
    content: termsRaw,
  },
  {
    id: 'security',
    path: 'SECURITY.md',
    title: 'Security Policy',
    category: 'governance',
    language: 'markdown',
    summary: 'Documents supported versions, 8-layer SecurityGuard, APK checksum check, and GitHub Private Advisories.',
    content: securityRaw,
  },
  {
    id: 'contributing',
    path: 'CONTRIBUTING.md',
    title: 'Contributing Guide',
    category: 'governance',
    language: 'markdown',
    summary: 'Guidelines for bug reports, DevStream log sanitization, and feature suggestions.',
    content: contributingRaw,
  },
  {
    id: 'conduct',
    path: 'CODE_OF_CONDUCT.md',
    title: 'Code of Conduct',
    category: 'governance',
    language: 'markdown',
    summary: 'Contributor Covenant 2.1 standards for Yash Tech Studio community spaces.',
    content: codeOfConductRaw,
  },
  {
    id: 'issue-bug',
    path: '.github/ISSUE_TEMPLATE/bug_report.yml',
    title: 'Bug Report Form Template',
    category: 'github',
    language: 'yaml',
    summary: 'Structured GitHub Issue form capturing app version, Android API level, module, and scrubbed logs.',
    content: bugReportRaw,
  },
  {
    id: 'issue-feature',
    path: '.github/ISSUE_TEMPLATE/feature_request.yml',
    title: 'Feature Request Form Template',
    category: 'github',
    language: 'yaml',
    summary: 'Structured GitHub Issue form for Forge SDK packages, YTS Build Core, and IDE workflows.',
    content: featureRequestRaw,
  },
  {
    id: 'gitignore',
    path: '.gitignore',
    title: 'Android & Release .gitignore',
    category: 'github',
    language: 'text',
    summary: 'Blocks accidental commits of .apk binaries, .jks keystores, private .env files, and Gradle caches.',
    content: gitignoreRaw,
  },
];

export function applyRepoConfig(rawContent: string, config: RepoConfig): string {
  const safeReplace = (input: string, placeholder: string, value: string, fallback: string) => {
    const clean = value.trim() || fallback;
    return input.split(placeholder).join(clean);
  };

  let output = rawContent;
  output = safeReplace(output, '<GITHUB_USERNAME>', config.githubUsername, '<GITHUB_USERNAME>');
  output = safeReplace(output, '<REPO_NAME>', config.repoName, '<REPO_NAME>');
  output = safeReplace(output, '[PASTE_YOUR_RELEASE_SHA256_HERE]', config.releaseSha256, '[PASTE_YOUR_RELEASE_SHA256_HERE]');
  output = safeReplace(output, '[PASTE_YOUR_VIRUSTOTAL_SCAN_URL_HERE]', config.virusTotalUrl, '[PASTE_YOUR_VIRUSTOTAL_SCAN_URL_HERE]');
  return output;
}

export const GITHUB_TOPICS = [
  'yash-tech-studio',
  'yash-tech-and-tricks',
  'android-ide',
  'on-device-ide',
  'apk-builder',
  'kotlin',
  'jetpack-compose',
  'material-design-3',
  'android-development',
  'ai-app-builder',
  'mobile-ide',
  'android-security',
];
