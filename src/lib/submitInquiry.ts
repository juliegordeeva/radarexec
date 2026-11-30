import type { Locale } from '@/content/types';

export interface InquiryData {
  name: string;
  company: string;
  role: string;
  contact: string;
  task: string;
  consentNews: boolean;
  direction?: string;
  locale?: Locale;
  page?: string;
}

function collectUtm(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const out: Record<string, string> = {};
  for (const key of keys) {
    const value = params.get(key);
    if (value) out[key] = value;
  }
  return out;
}

/**
 * Отправляет заявку на endpoint из окружения.
 * Поддерживает Web3Forms (VITE_WEB3FORMS_ACCESS_KEY) или произвольный POST URL (VITE_FORM_ENDPOINT).
 */
export async function submitInquiry(data: InquiryData): Promise<void> {
  const page = data.page ?? (typeof window !== 'undefined' ? window.location.href : '');
  const submittedAt = new Date().toISOString();
  const utm = collectUtm();

  const payload: Record<string, string> = {
    name: data.name.trim(),
    company: data.company.trim(),
    role: data.role.trim(),
    contact: data.contact.trim(),
    task: data.task.trim(),
    consent_news: data.consentNews ? 'yes' : 'no',
    direction: data.direction ?? '',
    page,
    locale: data.locale ?? 'ru',
    submitted_at: submittedAt,
    ...utm,
  };

  const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

  if (web3Key) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3Key,
        subject: `Заявка RADAR Bureau — ${payload.direction || 'site'}`,
        from_name: payload.name,
        ...payload,
      }),
    });

    const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
    if (!response.ok || result?.success === false) {
      throw new Error('FORM_SUBMIT_FAILED');
    }
    return;
  }

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('FORM_SUBMIT_FAILED');
    }
    return;
  }

  throw new Error('FORM_ENDPOINT_MISSING');
}
