import { useEffect, useState } from 'react';
import {
  buildAffiliateUrl,
  DEFAULT_BASE_URL,
  FOCUS_MAP,
  FOCUS_OPTIONS,
  FocusSlug,
} from '../data/reviewData';
import { copyToClipboard } from '../utils/clipboard';

interface HeroSectionProps {
  currentFocus: FocusSlug;
  onSelectFocus: (slug: FocusSlug) => void;
  currentBaseUrl: string;
  onApplyBaseUrl: (url: string) => void;
  onResetBaseUrl: () => void;
}

export function HeroSection({
  currentFocus,
  onSelectFocus,
  currentBaseUrl,
  onApplyBaseUrl,
  onResetBaseUrl,
}: HeroSectionProps) {
  const [urlInput, setUrlInput] = useState(currentBaseUrl);
  const [configStatus, setConfigStatus] = useState<{
    message: string;
    isError: boolean;
  }>({ message: '', isError: false });

  useEffect(() => {
    setUrlInput(currentBaseUrl);
  }, [currentBaseUrl]);

  const activeData = FOCUS_MAP[currentFocus];
  const affiliateUrl = buildAffiliateUrl(currentBaseUrl, currentFocus);
  const sep = currentBaseUrl.includes('?') ? '&' : '?';

  const handleApply = () => {
    const trimmed = urlInput.trim();
    if (!/^https?:\/\//i.test(trimmed)) {
      setConfigStatus({
        message: 'Please enter a valid http:// or https:// URL.',
        isError: true,
      });
      return;
    }
    onApplyBaseUrl(trimmed);
    setConfigStatus({
      message: `Applied to all affiliate CTAs: ${buildAffiliateUrl(trimmed, currentFocus)}`,
      isError: false,
    });
  };

  const handleReset = () => {
    onResetBaseUrl();
    setUrlInput(DEFAULT_BASE_URL);
    setConfigStatus({
      message: 'Reset to default JVZoo link.',
      isError: false,
    });
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(affiliateUrl);
    if (ok) {
      setConfigStatus({
        message: `Copied URL: ${affiliateUrl}`,
        isError: false,
      });
    } else {
      setConfigStatus({
        message: 'Copy unavailable in this browser; please copy manually.',
        isError: true,
      });
    }
  };

  return (
    <section className="pt-11 pb-8">
      <div className="w-full max-w-[1120px] mx-auto px-5">
        <nav aria-label="Breadcrumb" className="mb-4 text-[0.82rem] text-[#94a3b8]">
          <ol className="flex flex-wrap items-center gap-2 list-none m-0 p-0">
            <li>
              <a href="#top" className="text-[#cbd5e1] hover:text-[#38bdf8] transition-colors">
                SmartBuzz
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href="#verdict" className="text-[#cbd5e1] hover:text-[#38bdf8] transition-colors">
                AI Workflow Reviews
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[#38bdf8] font-medium">
              2-Minute AI Income Builder Review
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.95fr] gap-7 items-start">
          {/* Left Hero Column */}
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-400/12 border border-sky-400/30 text-[#38bdf8] text-[0.8rem] font-semibold mb-3.5">
              Independent Editorial Review • Updated Dec 8, 2026
            </span>

            <h1 className="m-0 mb-4 text-[clamp(1.85rem,3.2vw,2.65rem)] leading-[1.18] tracking-[-0.02em] font-bold text-[#f1f5f9] [text-wrap:balance]">
              2-Minute AI Income Builder Review: Realistic Workflow Guide &amp; Free Starter Checklist
            </h1>

            <p className="m-0 mb-5 text-[1.05rem] text-[#cbd5e1] max-w-[62ch]">
              Built for everyone—even with no spare time, computer, or tech knowledge—the{' '}
              <strong className="text-[#f1f5f9]">
                Build Your AI Income Machine — Free 2-Minute Builder
              </strong>{' '}
              is positioned as a 24/7 automated AI workflow you can start on any device, preview on
              day one, and explore with a money-back guarantee on optional JVZoo upgrades. Below is
              our honest breakdown and free 4-step starter checklist.
            </p>

            <div className="flex flex-wrap gap-3.5 text-[0.85rem] text-[#94a3b8] mb-6">
              <span>
                Published by <strong className="text-[#f1f5f9]">SmartBuzz</strong>
              </span>
              <span>
                Platform: <strong className="text-[#f1f5f9]">JVZoo Funnel</strong>
              </span>
              <span>
                Access: <strong className="text-[#f1f5f9]">Works 24/7 • No Tech Skills</strong>
              </span>
              <span>
                Quiz Cost: <strong className="text-[#f1f5f9] tabular-nums">Free ($0)</strong>
              </span>
            </div>

            <div className="flex flex-wrap gap-3 mb-4">
              <a
                href={affiliateUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] font-bold text-[0.95rem] leading-[1.2] text-[#070b1a] bg-gradient-to-br from-[#38bdf8] to-[#60a5fa] hover:from-[#67e8f9] hover:to-[#38bdf8] shadow-[0_8px_24px_-6px_rgba(56,189,248,0.45)] transition-transform duration-150 hover:-translate-y-0.5"
              >
                Try the Free 2-Minute Builder Quiz →
              </a>
              <a
                href="#lead-magnet"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] font-bold text-[0.95rem] leading-[1.2] text-[#f1f5f9] bg-[#161f42] border border-slate-400/20 hover:border-[#38bdf8] transition-all duration-150 hover:-translate-y-0.5"
              >
                Get Free Starter Checklist
              </a>
            </div>

            <p className="m-0 text-[0.82rem] text-[#94a3b8]">
              External JVZoo link opens in a new tab. No guaranteed earnings—results require
              consistent traffic and execution.
            </p>
          </div>

          {/* Right Column: Interactive Focus Selector */}
          <aside
            aria-label="Interactive Focus Selector"
            className="rounded-[14px] p-6 border border-sky-400/40 bg-gradient-to-b from-[#161f42]/95 to-[#111833]/98 shadow-[0_18px_40px_-18px_rgba(2,6,23,0.75)]"
          >
            <h2 className="m-0 mb-1.5 text-[1.05rem] font-bold text-[#facc15]">
              Tailor Your Workflow Focus
            </h2>
            <p className="m-0 mb-3.5 text-[0.88rem] text-[#cbd5e1]">
              Pick your primary goal below to customize the checklist preview and append your focus
              parameter to all builder links.
            </p>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4"
              role="group"
              aria-label="Select workflow focus"
            >
              {FOCUS_OPTIONS.map((option) => {
                const isSelected = option.slug === currentFocus;
                return (
                  <button
                    key={option.slug}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectFocus(option.slug)}
                    className={`px-3 py-2.5 rounded-[8px] border text-[0.86rem] font-semibold text-left cursor-pointer transition-colors duration-150 ${
                      isSelected
                        ? 'bg-sky-400/16 border-[#38bdf8] text-[#f1f5f9]'
                        : 'bg-[#070b1a]/55 border-slate-400/20 text-[#cbd5e1] hover:border-[#38bdf8] hover:text-[#f1f5f9]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div
              aria-live="polite"
              className="bg-[#070b1a]/60 border border-slate-400/20 rounded-[8px] p-3.5 mb-3.5"
            >
              <div className="text-[0.76rem] uppercase tracking-[0.06em] text-[#38bdf8] font-bold mb-1">
                Active Focus: {activeData.label}
              </div>
              <p className="m-0 text-[0.9rem] text-[#cbd5e1]">{activeData.summary}</p>
              <span className="inline-block mt-2 font-mono text-[0.78rem] px-2 py-0.5 rounded-[6px] bg-yellow-400/12 text-[#facc15] border border-yellow-400/30">
                {sep}focus={currentFocus}
              </span>
            </div>

            <a
              href={affiliateUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] font-bold text-[0.95rem] leading-[1.2] text-[#070b1a] bg-gradient-to-br from-[#fb923c] to-[#facc15] shadow-[0_8px_24px_-6px_rgba(251,146,60,0.4)] transition-transform duration-150 hover:-translate-y-0.5"
            >
              Launch Builder With Selected Focus →
            </a>
          </aside>
        </div>

        {/* Compact Affiliate Link Configurator */}
        <div className="mt-4.5">
          <details className="group bg-[#111833] border border-slate-400/20 rounded-[14px] px-4.5 py-3.5">
            <summary className="cursor-pointer font-semibold text-[0.92rem] text-[#f1f5f9] flex items-center justify-between gap-3 list-none [&::-webkit-details-marker]:hidden">
              <span>Affiliate Link Configurator (Site Owner &amp; Tracking Tool)</span>
              <span className="text-[0.76rem] text-[#fb923c] bg-orange-400/12 border border-orange-400/30 px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">
                Live URL Sync
              </span>
            </summary>

            <div className="mt-3.5 pt-3.5 border-t border-slate-400/20 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] gap-2.5 items-end">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="base-affiliate-url"
                  className="text-[0.84rem] font-semibold text-[#cbd5e1]"
                >
                  Base JVZoo Affiliate URL
                </label>
                <input
                  id="base-affiliate-url"
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder={DEFAULT_BASE_URL}
                  className="w-full px-3 py-2.5 rounded-[8px] border border-slate-400/20 bg-[#070b1a] text-[#f1f5f9] text-[0.92rem] focus:border-[#38bdf8] focus:outline-none"
                />
              </div>

              <div className="flex gap-2 flex-wrap shrink-0">
                <button
                  type="button"
                  onClick={handleApply}
                  className="inline-flex items-center justify-center px-3.5 py-2 rounded-[8px] font-bold text-[0.85rem] text-[#070b1a] bg-gradient-to-br from-[#38bdf8] to-[#60a5fa] cursor-pointer transition-transform duration-150 hover:-translate-y-0.5"
                >
                  Apply
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-3.5 py-2 rounded-[8px] font-bold text-[0.85rem] text-[#f1f5f9] bg-[#161f42] border border-slate-400/20 hover:border-[#38bdf8] cursor-pointer transition-all duration-150 hover:-translate-y-0.5"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center px-3.5 py-2 rounded-[8px] font-bold text-[0.85rem] text-[#f1f5f9] bg-[#161f42] border border-slate-400/20 hover:border-[#38bdf8] cursor-pointer transition-all duration-150 hover:-translate-y-0.5"
                >
                  Copy URL
                </button>
              </div>

              {configStatus.message && (
                <div
                  aria-live="polite"
                  className={`md:col-span-2 text-[0.82rem] min-h-[1.2em] break-all ${
                    configStatus.isError ? 'text-[#fca5a5]' : 'text-[#34d399]'
                  }`}
                >
                  {configStatus.message}
                </div>
              )}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
