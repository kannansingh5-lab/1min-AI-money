import { FOCUS_OPTIONS, FocusSlug } from '../data/reviewData';

interface SitemapSectionProps {
  currentFocus: FocusSlug;
  onSelectFocus: (slug: FocusSlug) => void;
}

const EDITORIAL_SECTIONS = [
  {
    href: '#top',
    title: 'Editorial Overview & Focus Selector',
    description: 'Review summary, primary JVZoo links, and goal-based focus customization.',
  },
  {
    href: '#dashboard-preview',
    title: 'Dashboard & Mobile 24/7 Switch Preview',
    description: 'Interactive mobile workflow switch and analytics preview.',
  },
  {
    href: '#verdict',
    title: 'Quick Verdict & Criteria Table',
    description: 'Setup time, skill requirements, cost, retail platform, and best-fit summary.',
  },
  {
    href: '#how-it-works',
    title: 'How the 2-Minute Quiz Works',
    description: 'Four-step breakdown from goal intake to optional JVZoo training upgrades.',
  },
  {
    href: '#pros-cons',
    title: 'Realistic Expectations, Pros & Limits',
    description: 'Balanced evaluation of automation benefits versus traffic and execution needs.',
  },
  {
    href: '#lead-magnet',
    title: 'Free AI Income Starter Checklist',
    description: 'Interactive 4-step action plan tailored to your active workflow track.',
  },
  {
    href: '#faq',
    title: 'Frequently Asked Questions',
    description: 'Pricing, income expectations, device access, and JVZoo refund policy details.',
  },
];

const CRAWLER_RESOURCES = [
  {
    href: '/sitemap.xml',
    label: 'XML Sitemap (/sitemap.xml)',
    note: 'Structured URL index and image sitemap metadata for search engines.',
  },
  {
    href: '/robots.txt',
    label: 'Robots.txt (/robots.txt)',
    note: 'Crawler permissions and canonical sitemap pointer.',
  },
  {
    href: '/llms.txt',
    label: 'LLMs.txt (/llms.txt)',
    note: 'Plain-text editorial overview structured for AI search indexing.',
  },
  {
    href: '/site.webmanifest',
    label: 'Web App Manifest (/site.webmanifest)',
    note: 'Application metadata, theme colors, and entry point configuration.',
  },
];

export function SitemapSection({ currentFocus, onSelectFocus }: SitemapSectionProps) {
  const handleSelectTrack = (slug: FocusSlug) => {
    onSelectFocus(slug);
    const el = document.getElementById('top');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-7" id="sitemap" aria-labelledby="sitemap-heading">
      <div className="w-full max-w-[1120px] mx-auto px-5">
        <div className="mb-5">
          <h2
            id="sitemap-heading"
            className="m-0 mb-2 text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.25] tracking-[-0.01em] font-bold text-[#f1f5f9]"
          >
            Site Directory &amp; HTML Sitemap
          </h2>
          <p className="m-0 text-[#cbd5e1] max-w-[68ch]">
            Browse every editorial section, jump directly to a tailored AI workflow track, or inspect
            our machine-readable search engine sitemaps and structured data resources.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Column 1: Review Sections */}
          <div className="bg-[#111833] border border-slate-400/20 rounded-[14px] p-5 shadow-[0_18px_40px_-18px_rgba(2,6,23,0.75)]">
            <h3 className="m-0 mb-3 text-[1.05rem] font-bold text-[#38bdf8]">Review Sections</h3>
            <ul className="list-none m-0 p-0 grid gap-3">
              {EDITORIAL_SECTIONS.map((item) => (
                <li key={item.href} className="border-b border-slate-400/15 pb-2.5 last:border-b-0 last:pb-0">
                  <a
                    href={item.href}
                    className="font-semibold text-[0.92rem] text-[#f1f5f9] hover:text-[#38bdf8] transition-colors block"
                  >
                    {item.title}
                  </a>
                  <span className="text-[0.82rem] text-[#94a3b8] block mt-0.5">
                    {item.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Workflow Focus Tracks */}
          <div className="bg-[#111833] border border-slate-400/20 rounded-[14px] p-5 shadow-[0_18px_40px_-18px_rgba(2,6,23,0.75)]">
            <h3 className="m-0 mb-3 text-[1.05rem] font-bold text-[#facc15]">
              Workflow Focus Tracks
            </h3>
            <ul className="list-none m-0 p-0 grid gap-3">
              {FOCUS_OPTIONS.map((option) => {
                const isActive = option.slug === currentFocus;
                return (
                  <li
                    key={option.slug}
                    className="border-b border-slate-400/15 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectTrack(option.slug)}
                      className="text-left w-full cursor-pointer group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-semibold text-[0.92rem] transition-colors ${
                            isActive
                              ? 'text-[#34d399]'
                              : 'text-[#f1f5f9] group-hover:text-[#38bdf8]'
                          }`}
                        >
                          {option.label}
                        </span>
                        <span className="font-mono text-[0.76rem] text-[#94a3b8]">
                          ?focus={option.slug}
                        </span>
                      </div>
                      <span className="text-[0.82rem] text-[#94a3b8] block mt-0.5">
                        {option.summary}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Technical SEO & Crawlers */}
          <div className="bg-[#111833] border border-slate-400/20 rounded-[14px] p-5 shadow-[0_18px_40px_-18px_rgba(2,6,23,0.75)] flex flex-col justify-between gap-4">
            <div>
              <h3 className="m-0 mb-3 text-[1.05rem] font-bold text-[#34d399]">
                Search Engine &amp; Crawler Files
              </h3>
              <ul className="list-none m-0 p-0 grid gap-3">
                {CRAWLER_RESOURCES.map((res) => (
                  <li
                    key={res.href}
                    className="border-b border-slate-400/15 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <a
                      href={res.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[0.92rem] text-[#f1f5f9] hover:text-[#38bdf8] transition-colors block"
                    >
                      {res.label} ↗
                    </a>
                    <span className="text-[0.82rem] text-[#94a3b8] block mt-0.5">{res.note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-400/20 text-[0.8rem] text-[#94a3b8]">
              <strong className="text-[#cbd5e1] block mb-1">Schema.org Coverage</strong>
              WebSite · Organization · BreadcrumbList · Review · HowTo · FAQPage
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
