declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __n4tGaLoaded?: boolean;
  }
}

export function getGaMeasurementId(): string {
  return (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
}

export function initDeferredAnalytics(): void {
  if (typeof window === 'undefined') return;
  const measurementId = getGaMeasurementId();
  if (!measurementId || window.__n4tGaLoaded) return;

  const loadGtag = () => {
    if (window.__n4tGaLoaded) return;
    window.__n4tGaLoaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId, { anonymize_ip: true });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  };

  const scheduleAfterPaint = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(loadGtag, { timeout: 2500 });
    } else {
      setTimeout(loadGtag, 1500);
    }
  };

  if (document.readyState === 'complete') {
    scheduleAfterPaint();
  } else {
    window.addEventListener('load', scheduleAfterPaint, { once: true });
  }
}

export function trackEvent(
  eventName: 'quote_form_submit' | 'tel_click' | 'whatsapp_click' | 'get_quote_click',
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
