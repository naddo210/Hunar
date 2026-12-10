/**
 * Lightweight analytics / GTM dataLayer event helper (SSR-safe).
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });
}
