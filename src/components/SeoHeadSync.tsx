import { useEffect } from 'react';
import { FOCUS_MAP, FocusSlug } from '../data/reviewData';

interface SeoHeadSyncProps {
  currentFocus: FocusSlug;
}

function setMetaTag(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function SeoHeadSync({ currentFocus }: SeoHeadSyncProps) {
  useEffect(() => {
    const focusInfo = FOCUS_MAP[currentFocus];
    const originPath = window.location.origin + window.location.pathname;
    const isDefault = currentFocus === 'side-income';
    const canonicalUrl = isDefault ? originPath : `${originPath}?focus=${currentFocus}`;

    const title = isDefault
      ? '2-Minute AI Income Builder Review & Starter Checklist | SmartBuzz'
      : `2-Minute AI Income Builder Review (${focusInfo.label}) | SmartBuzz`;

    const description = isDefault
      ? 'Honest SmartBuzz review of the 2-Minute AI Income Builder funnel: realistic workflow breakdown, pros, limitations, and free AI Income Starter Checklist.'
      : `SmartBuzz review & ${focusInfo.label} checklist for the 2-Minute AI Income Builder: ${focusInfo.summary}`;

    document.title = title;
    setMetaTag('meta[name="description"]', description);
    setMetaTag('meta[property="og:title"]', title);
    setMetaTag('meta[property="og:description"]', description);
    setMetaTag('meta[property="og:url"]', canonicalUrl);
    setMetaTag(
      'meta[property="og:image"]',
      `${window.location.origin}/src/assets/images/ai_income_dashboard_1796715801937.jpg`,
    );
    setMetaTag('meta[name="twitter:title"]', title);
    setMetaTag('meta[name="twitter:description"]', description);
    setMetaTag(
      'meta[name="twitter:image"]',
      `${window.location.origin}/src/assets/images/ai_income_dashboard_1796715801937.jpg`,
    );

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    const currentParams = new URLSearchParams(window.location.search);
    if (currentParams.get('focus') !== currentFocus) {
      if (isDefault && !currentParams.has('focus')) {
        return;
      }
      currentParams.set('focus', currentFocus);
      const nextUrl = `${window.location.pathname}?${currentParams.toString()}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
    }
  }, [currentFocus]);

  return null;
}
