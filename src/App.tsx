import {useMemo, useState} from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  FolderTree,
  Globe,
  RotateCcw,
  Search,
  Settings2,
  ShieldCheck,
} from 'lucide-react';
import {
  applyRepoConfig,
  DEFAULT_REPO_CONFIG,
  GITHUB_TOPICS,
  REPO_FILES,
  type FileCategory,
  type RepoConfig,
} from './data/repoFiles';
import {LandingPreview} from './components/LandingPreview';

type WorkspaceTab = 'preview' | 'files' | 'seo-playbook';

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('preview');
  const [categoryFilter, setCategoryFilter] = useState<FileCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFileId, setSelectedFileId] = useState<string>('docs-index');
  const [config, setConfig] = useState<RepoConfig>(DEFAULT_REPO_CONFIG);
  const [configOpen, setConfigOpen] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REPO_FILES.filter((file) => {
      const matchesCat = categoryFilter === 'all' || file.category === categoryFilter;
      const matchesQuery =
        !q ||
        file.path.toLowerCase().includes(q) ||
        file.title.toLowerCase().includes(q) ||
        file.summary.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [categoryFilter, searchQuery]);

  const activeFile = useMemo(() => {
    return REPO_FILES.find((f) => f.id === selectedFileId) ?? REPO_FILES[0];
  }, [selectedFileId]);

  const renderedActiveContent = useMemo(() => {
    return applyRepoConfig(activeFile.content, config);
  }, [activeFile.content, config]);

  const jsonLdPreview = useMemo(() => {
    const docsIndex = REPO_FILES.find((f) => f.id === 'docs-index');
    if (!docsIndex) return '';
    const hydrated = applyRepoConfig(docsIndex.content, config);
    const match = hydrated.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    return match ? match[1].trim() : '';
  }, [config]);

  const isCustomized = useMemo(() => {
    return (
      config.githubUsername !== DEFAULT_REPO_CONFIG.githubUsername ||
      config.repoName !== DEFAULT_REPO_CONFIG.repoName ||
      config.releaseSha256 !== DEFAULT_REPO_CONFIG.releaseSha256 ||
      config.virusTotalUrl !== DEFAULT_REPO_CONFIG.virusTotalUrl
    );
  }, [config]);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  const handleDownloadFile = (filePath: string, content: string) => {
    const fileName = filePath.split('/').pop() || 'file.txt';
    const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Top Bar Contract: Zone 1 Wordmark | Zone 2 Nav Links | Zone 3 Primary Action */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6">
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className="font-display text-lg font-extrabold tracking-tight text-[#0B1E47] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Yash Tech Studio
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            <button
              type="button"
              onClick={() => setActiveTab('preview')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'preview'
                  ? 'text-blue-600 underline underline-offset-8 decoration-blue-600 decoration-2'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Website Preview
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('files')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'files'
                  ? 'text-blue-600 underline underline-offset-8 decoration-blue-600 decoration-2'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Repository Files
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('seo-playbook')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'seo-playbook'
                  ? 'text-blue-600 underline underline-offset-8 decoration-blue-600 decoration-2'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              SEO &amp; Release Guide
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setConfigOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Settings2 className="h-3.5 w-3.5" />
              <span>{configOpen ? 'Close Settings' : 'Set GitHub Repo'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Strip */}
      <div className="flex md:hidden items-center gap-2 overflow-x-auto border-b border-slate-200 px-4 py-2.5 bg-white">
        <button
          type="button"
          onClick={() => setActiveTab('preview')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'preview' ? 'bg-[#1E3A8A] text-white' : 'text-slate-600'
          }`}
        >
          Website Preview
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('files')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'files' ? 'bg-[#1E3A8A] text-white' : 'text-slate-600'
          }`}
        >
          Repository Files
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('seo-playbook')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'seo-playbook' ? 'bg-[#1E3A8A] text-white' : 'text-slate-600'
          }`}
        >
          SEO &amp; Release Guide
        </button>
      </div>

      {/* Summary & Live Placeholder Configuration Drawer */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1360px] px-6 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-blue-700 font-medium mb-1">
                <span>Yash Tech And Tricks</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">com.yashtechandtricks.yashtechstudio</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">v1.0.0 (Version Code 1)</span>
              </div>
              <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1E47] text-balance">
                Official Product Landing Page &amp; GitHub Release Package
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2">
                <span className="text-slate-500">Package Files: </span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {REPO_FILES.length}
                </span>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2">
                <span className="text-slate-500">Status: </span>
                <span className="font-semibold text-blue-700">
                  {isCustomized ? 'Customized' : 'Ready for Your Username'}
                </span>
              </div>
            </div>
          </div>

          {configOpen && (
            <div className="mt-5 rounded-2xl border border-blue-200 bg-slate-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-200">
                <div>
                  <h2 className="font-display text-base font-bold text-[#0B1E47]">
                    Repository &amp; Release Link Settings
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Zero personal details required. Enter only your public GitHub username, repo
                    name, and optional public APK checksum / VirusTotal scan link.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfig(DEFAULT_REPO_CONFIG)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <label className="block">
                  <span className="block text-xs font-medium text-slate-700 mb-1">
                    GitHub Username
                  </span>
                  <input
                    type="text"
                    value={config.githubUsername}
                    onChange={(e) => setConfig({...config, githubUsername: e.target.value})}
                    placeholder="<GITHUB_USERNAME>"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-slate-700 mb-1">
                    Repository Name
                  </span>
                  <input
                    type="text"
                    value={config.repoName}
                    onChange={(e) => setConfig({...config, repoName: e.target.value})}
                    placeholder="yash-tech-studio"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-slate-700 mb-1">
                    APK File SHA-256 (Public File Hash)
                  </span>
                  <input
                    type="text"
                    value={config.releaseSha256}
                    onChange={(e) => setConfig({...config, releaseSha256: e.target.value})}
                    placeholder="[PASTE_YOUR_RELEASE_SHA256_HERE]"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-slate-700 mb-1">
                    VirusTotal Report URL
                  </span>
                  <input
                    type="url"
                    value={config.virusTotalUrl}
                    onChange={(e) => setConfig({...config, virusTotalUrl: e.target.value})}
                    placeholder="[PASTE_YOUR_VIRUSTOTAL_SCAN_URL_HERE]"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Content Area */}
      <main className="mx-auto w-full max-w-[1360px] flex-1 px-6 py-8">
        {activeTab === 'preview' && <LandingPreview config={config} />}

        {activeTab === 'files' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1E47]">
                  <FolderTree className="h-4 w-4 text-blue-600" />
                  <span>Repository Package</span>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {filteredFiles.length} / {REPO_FILES.length}
                </span>
              </div>

              <div className="relative mb-3">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter files..."
                  aria-label="Filter repository files"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 border border-slate-200 mb-3">
                {(
                  [
                    {id: 'all', label: 'All'},
                    {id: 'website', label: 'Pages'},
                    {id: 'docs', label: 'Docs'},
                    {id: 'governance', label: 'Trust'},
                    {id: 'github', label: 'GitHub'},
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`flex-1 px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      categoryFilter === cat.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-1.5 max-h-[540px] overflow-y-auto pr-1">
                {filteredFiles.length === 0 ? (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
                    No files match &ldquo;{searchQuery}&rdquo;.
                  </div>
                ) : (
                  filteredFiles.map((file) => {
                    const isSelected = file.id === activeFile.id;
                    return (
                      <button
                        key={file.id}
                        type="button"
                        onClick={() => setSelectedFileId(file.id)}
                        className={`w-full text-left rounded-xl border px-3.5 py-2.5 transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-blue-200 bg-blue-50/70'
                            : 'border-transparent hover:border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#0B1E47] truncate">
                            {file.path}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 shrink-0">
                            {file.language}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 line-clamp-2">{file.summary}</p>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <FileCode2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <h2 className="font-mono text-sm font-semibold text-[#0B1E47] truncate">
                      {activeFile.path}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">{activeFile.title}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(renderedActiveContent, activeFile.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedId === activeFile.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy File</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadFile(activeFile.path, renderedActiveContent)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>

              <div className="bg-[#0F172A]">
                <pre className="max-h-[640px] overflow-auto p-5 font-mono text-xs leading-6 text-slate-100 whitespace-pre-wrap break-words">
                  <code>{renderedActiveContent}</code>
                </pre>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'seo-playbook' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h2 className="font-display text-lg font-bold text-[#0B1E47]">
                    12 Exact GitHub Topics
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleCopy(GITHUB_TOPICS.join(', '), 'topics')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    {copiedId === 'topics' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy List</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-slate-600 mb-4">
                  Add these exact lowercase hyphenated topics in your repository About settings so
                  GitHub search and Google crawlers categorize Yash Tech Studio accurately.
                </p>
                <div className="grid grid-cols-2 gap-2 font-mono text-xs text-slate-800">
                  {GITHUB_TOPICS.map((topic, index) => (
                    <div
                      key={topic}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 tabular-nums"
                    >
                      {String(index + 1).padStart(2, '0')}. {topic}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="h-5 w-5 text-blue-600" />
                  <h2 className="font-display text-lg font-bold text-[#0B1E47]">
                    3-Way Entity Verification Loop
                  </h2>
                </div>
                <p className="text-xs text-slate-600 mb-4">
                  Google Knowledge Graph confirms official software ownership when all three
                  properties cross-link cleanly—zero personal emails or private keys needed:
                </p>
                <ol className="space-y-3 text-xs text-slate-600">
                  <li className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="font-semibold text-[#0B1E47] mb-1">
                      01. YouTube Channel (@YashTechAndTricks)
                    </div>
                    <div>
                      Link both your GitHub Repo and GitHub Pages URL in Channel Links and in
                      official v1.0.0 release tutorial descriptions.
                    </div>
                    <a
                      href="https://www.youtube.com/@YashTechAndTricks"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-blue-600 font-medium hover:underline"
                    >
                      <span>youtube.com/@YashTechAndTricks</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                  <li className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="font-semibold text-[#0B1E47] mb-1">
                      02. GitHub Repository &amp; Releases
                    </div>
                    <div>
                      Set About Website to your GitHub Pages URL, attach APK +{' '}
                      <span className="font-mono">.sha256</span> to Releases, and publish VirusTotal
                      scan URLs.
                    </div>
                  </li>
                  <li className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="font-semibold text-[#0B1E47] mb-1">
                      03. GitHub Pages Landing Site (/docs)
                    </div>
                    <div>
                      Declares <span className="font-mono">@graph</span> JSON-LD linking{' '}
                      <span className="font-mono">Organization</span>,{' '}
                      <span className="font-mono">SoftwareApplication</span>, and{' '}
                      <span className="font-mono">FAQPage</span> with{' '}
                      <span className="font-mono">sameAs</span> pointing back to YouTube &amp;
                      GitHub.
                    </div>
                  </li>
                </ol>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-blue-600" />
                  <div>
                    <h2 className="font-display text-sm font-bold text-[#0B1E47]">
                      Embedded Schema.org @graph JSON-LD (docs/index.html)
                    </h2>
                    <p className="text-xs text-slate-600">
                      Validate in Google Rich Results Test after enabling GitHub Pages
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(jsonLdPreview, 'jsonld')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {copiedId === 'jsonld' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Copied JSON-LD</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy JSON-LD</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-[680px] overflow-auto bg-[#0F172A] p-5 font-mono text-xs leading-6 text-slate-100 whitespace-pre-wrap break-words">
                <code>{jsonLdPreview}</code>
              </pre>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 px-6 text-xs text-slate-500">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4">
          <span>
            Yash Tech Studio (v1.0.0) · Yash Tech And Tricks ·{' '}
            <span className="font-mono">com.yashtechandtricks.yashtechstudio</span>
          </span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => {
                setSelectedFileId('playbook');
                setActiveTab('files');
              }}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Open Full Playbook
            </button>
            <a
              href="https://www.youtube.com/@YashTechAndTricks"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              YouTube @YashTechAndTricks
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
