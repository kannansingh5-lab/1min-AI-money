import { useState } from 'react';
import { buildAffiliateUrl, FocusSlug, STITCH_IMAGES } from '../data/reviewData';
import { ResilientImage } from './ResilientImage';

interface DashboardPreviewSectionProps {
  currentFocus: FocusSlug;
  currentBaseUrl: string;
}

export function DashboardPreviewSection({
  currentFocus,
  currentBaseUrl,
}: DashboardPreviewSectionProps) {
  const [isAiOn, setIsAiOn] = useState(false);
  const affiliateUrl = buildAffiliateUrl(currentBaseUrl, currentFocus);

  return (
    <section className="py-7" id="dashboard-preview">
      <div className="w-full max-w-[1120px] mx-auto px-5">
        <div className="rounded-[20px] p-4.5 sm:p-6 border border-sky-400/38 bg-gradient-to-br from-[#161f42]/94 to-[#111833]/98 shadow-[0_18px_40px_-18px_rgba(2,6,23,0.75)]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-6 items-center">
            <ResilientImage
              src={STITCH_IMAGES.dashboard.src}
              alt={STITCH_IMAGES.dashboard.alt}
              variant={STITCH_IMAGES.dashboard.variant}
            />

            <div className="bg-[#070b1a] border-2 border-sky-400/35 rounded-[26px] px-4.5 pt-4 pb-5 grid gap-3 shadow-[0_20px_44px_-16px_rgba(2,6,23,0.9)] max-w-[390px] w-full mx-auto">
              <div
                aria-hidden="true"
                className="flex items-center justify-between text-[0.72rem] font-semibold text-[#94a3b8] pb-2 border-b border-slate-400/20"
              >
                <span>9:41</span>
                <span className="w-16 h-1.5 rounded-full bg-slate-400/30" />
                <span>5G • AI</span>
              </div>

              <div className="flex items-center justify-between gap-2.5 flex-wrap">
                <h2 className="m-0 text-[1.15rem] font-bold text-[#f1f5f9]">
                  Mobile AI 24/7 Switch
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 text-[0.78rem] font-bold px-2.5 py-1 rounded-full border transition-colors ${
                    isAiOn
                      ? 'bg-emerald-400/16 text-[#34d399] border-emerald-400/45'
                      : 'bg-slate-400/14 text-[#cbd5e1] border-slate-400/20'
                  }`}
                >
                  {isAiOn ? 'Active 24/7' : 'Standby'}
                </span>
              </div>

              <p className="m-0 text-[0.88rem] text-[#cbd5e1]">
                Tap the switch ON in mobile to preview how the 24/7 AI workflow runs—no computer or
                tech setup needed.
              </p>

              <button
                type="button"
                role="switch"
                aria-checked={isAiOn}
                onClick={() => setIsAiOn((prev) => !prev)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-[14px] border font-bold text-[0.98rem] text-[#f1f5f9] cursor-pointer transition-colors duration-150 ${
                  isAiOn
                    ? 'border-[#34d399] bg-emerald-400/12'
                    : 'border-slate-400/20 bg-[#111833] hover:border-[#38bdf8]'
                }`}
              >
                <span>{isAiOn ? 'AI Engine Switched ON' : 'Switch AI Engine ON'}</span>
                <span
                  aria-hidden="true"
                  className={`relative w-[52px] h-[28px] rounded-full border shrink-0 transition-colors duration-150 ${
                    isAiOn
                      ? 'bg-[#34d399] border-[#34d399]'
                      : 'bg-[#1e293b] border-slate-400/20'
                  }`}
                >
                  <span
                    className={`absolute top-[3px] left-[3px] w-5 h-5 rounded-full transition-transform duration-150 ${
                      isAiOn ? 'translate-x-6 bg-[#070b1a]' : 'translate-x-0 bg-[#f8fafc]'
                    }`}
                  />
                </span>
              </button>

              <div className="grid grid-cols-2 gap-2.5" aria-live="polite">
                <div className="bg-[#111833] border border-slate-400/20 rounded-[8px] px-3 py-2.5">
                  <div className="text-[0.74rem] text-[#94a3b8] mb-0.5">Workflow Mode</div>
                  <div className="text-[0.95rem] font-bold text-[#f1f5f9]">
                    {isAiOn ? '24/7 Automated' : 'Ready to Activate'}
                  </div>
                </div>
                <div className="bg-[#111833] border border-slate-400/20 rounded-[8px] px-3 py-2.5">
                  <div className="text-[0.74rem] text-[#94a3b8] mb-0.5">Device Access</div>
                  <div className="text-[0.95rem] font-bold text-[#f1f5f9]">Mobile &amp; Browser</div>
                </div>
              </div>

              <a
                href={affiliateUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] font-bold text-[0.95rem] leading-[1.2] text-[#070b1a] bg-gradient-to-br from-[#fb923c] to-[#facc15] shadow-[0_8px_24px_-6px_rgba(251,146,60,0.4)] transition-transform duration-150 hover:-translate-y-0.5"
              >
                Activate Your 2-Minute Builder →
              </a>

              <p className="m-0 text-[0.82rem] text-[#94a3b8]">
                Interactive UI preview only; actual results require real traffic and consistent
                execution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
