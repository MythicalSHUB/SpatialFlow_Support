import { useState, useEffect, useCallback } from 'react';
import { ADSTERRA_SMARTLINK } from '../components/ads/AdsterraBanner';
import { trackEvent } from './analytics';

const STORAGE_KEY = 'sf_verified_ad_clicks';
const EVENT_NAME = 'sf_ad_click_verified';

export function getVerifiedAdClicks(): number {
  if (typeof window === 'undefined') return 0;
  try {
    return parseInt(sessionStorage.getItem(STORAGE_KEY) || '0', 10) || 0;
  } catch {
    return 0;
  }
}

export function recordVerifiedAdClick(source = 'ad_banner') {
  if (typeof window === 'undefined') return;
  try {
    const current = getVerifiedAdClicks();
    const next = current + 1;
    sessionStorage.setItem(STORAGE_KEY, String(next));
    trackEvent('ad_click_verified', { source, count: next });
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { count: next, source } }));
  } catch {
    // Ignore storage restriction errors
  }
}

export function triggerAndVerifySponsorAd(source = 'forced_sponsor_gate') {
  recordVerifiedAdClick(source);
  try {
    window.open(ADSTERRA_SMARTLINK, '_blank', 'noopener,noreferrer');
  } catch {
    // Ignore popup block errors
  }
}

export function useAdClickGate() {
  const [clickCount, setClickCount] = useState<number>(() => getVerifiedAdClicks());

  useEffect(() => {
    const handleUpdate = () => {
      setClickCount(getVerifiedAdClicks());
    };

    window.addEventListener(EVENT_NAME, handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener(EVENT_NAME, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const triggerAdClick = useCallback((source = 'sponsor_cta') => {
    triggerAndVerifySponsorAd(source);
    setClickCount(getVerifiedAdClicks());
  }, []);

  return {
    adClicked: clickCount >= 1,
    clickCount,
    triggerAdClick,
  };
}
