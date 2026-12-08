export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-400/20 bg-[#070b1a]/80 backdrop-blur-md">
      <div className="w-full max-w-[1120px] mx-auto px-5 py-3.5 flex items-center justify-between gap-6 flex-wrap">
        <a
          href="#top"
          aria-label="SmartBuzz Home"
          className="inline-flex items-center gap-2.5 font-bold text-[1.125rem] text-[#f1f5f9] tracking-tight whitespace-nowrap shrink-0 hover:no-underline"
        >
          <span
            aria-hidden="true"
            className="inline-grid place-items-center w-8 h-8 rounded-lg font-extrabold text-[0.95rem] text-[#070b1a] bg-gradient-to-br from-[#38bdf8] to-[#fb923c]"
          >
            SB
          </span>
          <span>SmartBuzz</span>
        </a>

        <nav className="flex items-center gap-4 sm:gap-5 flex-wrap text-[0.9rem]" aria-label="Page Sections">
          <a
            href="#verdict"
            className="text-[#cbd5e1] font-medium hover:text-[#38bdf8] transition-colors whitespace-nowrap shrink-0"
          >
            Quick Verdict
          </a>
          <a
            href="#how-it-works"
            className="text-[#cbd5e1] font-medium hover:text-[#38bdf8] transition-colors whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
          <a
            href="#pros-cons"
            className="text-[#cbd5e1] font-medium hover:text-[#38bdf8] transition-colors whitespace-nowrap shrink-0"
          >
            Pros &amp; Limits
          </a>
          <a
            href="#lead-magnet"
            className="text-[#cbd5e1] font-medium hover:text-[#38bdf8] transition-colors whitespace-nowrap shrink-0"
          >
            Free Checklist
          </a>
          <a
            href="#faq"
            className="text-[#cbd5e1] font-medium hover:text-[#38bdf8] transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
          <a
            href="#sitemap"
            className="text-[#cbd5e1] font-medium hover:text-[#38bdf8] transition-colors whitespace-nowrap shrink-0"
          >
            Sitemap
          </a>
        </nav>
      </div>
    </header>
  );
}
