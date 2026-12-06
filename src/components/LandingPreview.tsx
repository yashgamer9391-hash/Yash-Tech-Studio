import {useMemo, useState} from 'react';
import {Monitor, Smartphone} from 'lucide-react';
import {applyRepoConfig, type RepoConfig} from '../data/repoFiles';
import docsIndexRaw from '@/docs/index.html?raw';
import docsPrivacyRaw from '@/docs/privacy.html?raw';

interface LandingPreviewProps {
  config: RepoConfig;
}

export function LandingPreview({config}: LandingPreviewProps) {
  const [page, setPage] = useState<'index' | 'privacy'>('index');
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  const renderedHtml = useMemo(() => {
    const raw = page === 'index' ? docsIndexRaw : docsPrivacyRaw;
    let html = applyRepoConfig(raw, config);
    // Map GitHub Pages relative asset paths to generated applet asset paths inside srcDoc preview
    html = html
      .split('assets/hero-studio.jpg')
      .join('/src/assets/images/hero_studio_showcase_1796529047926.jpg');
    html = html
      .split('assets/security-shield.jpg')
      .join('/src/assets/images/security_vault_graphic_1796529048239.jpg');
    return html;
  }, [page, config]);

  const previewUrl = useMemo(() => {
    const user = config.githubUsername.trim() || '<GITHUB_USERNAME>';
    const repo = config.repoName.trim() || '<REPO_NAME>';
    return `https://${user}.github.io/${repo}/${page === 'privacy' ? 'privacy.html' : ''}`;
  }, [config.githubUsername, config.repoName, page]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 border border-slate-200">
            <button
              type="button"
              onClick={() => setPage('index')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                page === 'index'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              docs/index.html
            </button>
            <button
              type="button"
              onClick={() => setPage('privacy')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                page === 'privacy'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              docs/privacy.html
            </button>
          </div>
          <span className="hidden sm:inline-block font-mono text-xs text-slate-500 truncate max-w-[360px]">
            {previewUrl}
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => setViewport('desktop')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewport === 'desktop'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewport === 'mobile'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile 390px</span>
          </button>
        </div>
      </div>

      <div className="flex justify-center rounded-2xl border border-slate-200 bg-slate-100/80 p-3 sm:p-5 overflow-hidden">
        <div
          className={`transition-all duration-200 rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm ${
            viewport === 'mobile' ? 'w-[390px] max-w-full' : 'w-full'
          }`}
        >
          <iframe
            title="Yash Tech Studio GitHub Pages Live Preview"
            srcDoc={renderedHtml}
            className="w-full h-[760px] border-0 bg-white"
            sandbox="allow-scripts"
          />
        </div>
      </div>
    </div>
  );
}
