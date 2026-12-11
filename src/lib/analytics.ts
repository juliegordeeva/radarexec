type AnalyticsParams = {
  service_id?: string;
  lang?: string;
  placement?: string;
};

declare global {
  interface Window {
    ym?: (id: number, method: string, ...args: unknown[]) => void;
  }
}

const METRIKA_ID = Number(import.meta.env.VITE_YANDEX_METRIKA_ID || 0);

/** События без PII: email_click, email_copy, example_open. */
export function trackEvent(
  name: 'email_click' | 'email_copy' | 'example_open',
  params: AnalyticsParams = {},
) {
  if (typeof window === 'undefined') return;
  const payload = {
    service_id: params.service_id ?? 'general',
    lang: params.lang ?? 'ru',
    placement: params.placement ?? 'unknown',
  };
  if (METRIKA_ID && typeof window.ym === 'function') {
    window.ym(METRIKA_ID, 'reachGoal', name, payload);
  }
}
