import { useEffect, useState } from 'react';
import { DashboardPreviewSection } from './components/DashboardPreviewSection';
import { EditorialSections } from './components/EditorialSections';
import { FaqAndCtaSection, SiteFooter } from './components/FaqAndFooter';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LeadMagnetSection } from './components/LeadMagnetSection';
import { SeoHeadSync } from './components/SeoHeadSync';
import { SitemapSection } from './components/SitemapSection';
import { DEFAULT_BASE_URL, FOCUS_MAP, FocusSlug } from './data/reviewData';

function getInitialFocus(): FocusSlug {
  if (typeof window === 'undefined') return 'side-income';
  const param = new URLSearchParams(window.location.search).get('focus');
  if (param && param in FOCUS_MAP) {
    return param as FocusSlug;
  }
  return 'side-income';
}

export default function App() {
  const [currentFocus, setCurrentFocus] = useState<FocusSlug>(getInitialFocus);
  const [currentBaseUrl, setCurrentBaseUrl] = useState<string>(DEFAULT_BASE_URL);

  useEffect(() => {
    if (window.location.pathname === '/sitemap') {
      const el = document.getElementById('sitemap');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <div className="min-h-screen text-[#f1f5f9]">
      <SeoHeadSync currentFocus={currentFocus} />
      <Header />
      <main id="top">
        <HeroSection
          currentFocus={currentFocus}
          onSelectFocus={setCurrentFocus}
          currentBaseUrl={currentBaseUrl}
          onApplyBaseUrl={setCurrentBaseUrl}
          onResetBaseUrl={() => setCurrentBaseUrl(DEFAULT_BASE_URL)}
        />
        <DashboardPreviewSection
          currentFocus={currentFocus}
          currentBaseUrl={currentBaseUrl}
        />
        <EditorialSections />
        <LeadMagnetSection
          currentFocus={currentFocus}
          currentBaseUrl={currentBaseUrl}
        />
        <FaqAndCtaSection
          currentFocus={currentFocus}
          currentBaseUrl={currentBaseUrl}
        />
        <SitemapSection
          currentFocus={currentFocus}
          onSelectFocus={setCurrentFocus}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
