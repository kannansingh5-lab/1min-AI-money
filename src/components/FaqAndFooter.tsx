import { buildAffiliateUrl, FAQ_ITEMS, FocusSlug } from '../data/reviewData';

interface FaqAndCtaProps {
  currentFocus: FocusSlug;
  currentBaseUrl: string;
}

export function FaqAndCtaSection({ currentFocus, currentBaseUrl }: FaqAndCtaProps) {
  const affiliateUrl = buildAffiliateUrl(currentBaseUrl, currentFocus);

  return (
    <>
      {/* Detailed FAQ Section */}
      <section className="py-7" id="faq">
        <div className="w-full max-w-[1120px] mx-auto px-5">
          <h2 className="m-0 mb-3.5 text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.25] tracking-[-0.01em] font-bold text-[#f1f5f9]">
            Frequently Asked Questions
          </h2>

          <div className="grid gap-3">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group bg-[#111833] border border-slate-400/20 open:border-sky-400/38 rounded-[14px] px-5 py-4"
              >
                <summary className="cursor-pointer font-bold text-[1rem] text-[#f1f5f9] list-none flex justify-between items-center gap-3 [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="text-[1.2rem] font-bold text-[#38bdf8] group-open:text-[#facc15] shrink-0"
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p className="m-0 mt-3 text-[0.94rem] text-[#cbd5e1]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-7">
        <div className="w-full max-w-[1120px] mx-auto px-5">
          <div className="rounded-[20px] p-5 sm:p-7 border border-sky-400/38 bg-gradient-to-br from-sky-400/14 to-orange-400/12 flex items-center justify-between gap-5 flex-wrap">
            <div>
              <h2 className="m-0 mb-1.5 text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.25] tracking-[-0.01em] font-bold text-[#f1f5f9]">
                Ready to See Your Recommended AI Track?
              </h2>
              <p className="m-0 max-w-[58ch] text-[#cbd5e1]">
                Take the free 2-Minute Builder quiz with your selected focus parameter, then pair it
                with our 4-step checklist to stay grounded in real execution.
              </p>
            </div>
            <a
              href={affiliateUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] font-bold text-[0.95rem] leading-[1.2] text-[#070b1a] bg-gradient-to-br from-[#fb923c] to-[#facc15] shadow-[0_8px_24px_-6px_rgba(251,146,60,0.4)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              Start the Free 2-Minute Builder →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-9 border-t border-slate-400/20 bg-[#070b1a]/88 pt-8 pb-10 text-[0.85rem] text-[#94a3b8]">
      <div className="w-full max-w-[1120px] mx-auto px-5">
        <div className="flex justify-between gap-6 flex-wrap mb-5 pb-5 border-b border-slate-400/20">
          <div>
            <strong className="text-[#f1f5f9] text-[1rem]">SmartBuzz (smartbuzz.store)</strong>
            <p className="m-0 mt-1 text-[#94a3b8]">
              Contact:{' '}
              <a href="mailto:support@smartbuzz.store" className="text-[#38bdf8] hover:underline">
                support@smartbuzz.store
              </a>
            </p>
          </div>
          <nav className="flex flex-wrap gap-4" aria-label="Sitemap and Compliance">
            <a href="#sitemap" className="text-[#cbd5e1] hover:text-[#38bdf8]">
              HTML Sitemap
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#cbd5e1] hover:text-[#38bdf8]"
            >
              XML Sitemap
            </a>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#cbd5e1] hover:text-[#38bdf8]"
            >
              Robots.txt
            </a>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#cbd5e1] hover:text-[#38bdf8]"
            >
              LLMs.txt
            </a>
            <a href="#disclosure-policy" className="text-[#cbd5e1] hover:text-[#38bdf8]">
              Affiliate Disclosure
            </a>
            <a href="#privacy-policy" className="text-[#cbd5e1] hover:text-[#38bdf8]">
              Privacy Policy
            </a>
            <a href="#terms-of-use" className="text-[#cbd5e1] hover:text-[#38bdf8]">
              Terms
            </a>
          </nav>
        </div>

        <div className="grid gap-2.5 leading-[1.55]">
          <p id="disclosure-policy" className="m-0 text-[0.82rem] text-[#94a3b8]">
            <strong className="text-[#cbd5e1]">Affiliate Disclosure:</strong> SmartBuzz participates
            in affiliate marketing programs, including JVZoo. Clicking outbound promotional links on
            smartbuzz.store may result in a commission if you purchase an optional product, at no
            additional cost to you.
          </p>
          <p id="privacy-policy" className="m-0 text-[0.82rem] text-[#94a3b8]">
            <strong className="text-[#cbd5e1]">Privacy Policy:</strong> Information entered into the
            SmartBuzz Starter Checklist form is used solely to unlock your checklist and deliver
            requested workflow updates. We do not sell your email address to third parties. Contact
            support@smartbuzz.store for data requests.
          </p>
          <p id="terms-of-use" className="m-0 text-[0.82rem] text-[#94a3b8]">
            <strong className="text-[#cbd5e1]">Terms &amp; Disclaimers:</strong> All content on
            smartbuzz.store is for informational and educational purposes only. JVZoo is the retailer
            of optional products featured via our affiliate links.{' '}
            <strong className="text-[#cbd5e1]">No Income Guarantee:</strong> We make no guarantees
            regarding earnings, revenue, or financial outcomes. Individual results vary based on
            effort, skill, traffic, and market conditions.
          </p>
          <p className="m-0 text-[0.82rem] text-[#94a3b8]">
            © 2026 SmartBuzz (smartbuzz.store). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
