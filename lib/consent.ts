// The visitor's choice about analytics and advertising cookies, remembered in their browser.
export type Consent = 'granted' | 'denied';

const KEY = 'cookie-consent';
const CHANGED = 'cookie-consent-changed';
// Sent by the "Cookie settings" button to show the banner again.
export const OPEN_SETTINGS = 'cookie-settings';

// Used if the browser refuses storage (some private windows), so the choice still holds for this visit.
let inMemory: Consent | null = null;

export function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(KEY);
    if (value === 'granted' || value === 'denied') return value;
  } catch {}
  return inMemory;
}

export function saveConsent(value: Consent) {
  inMemory = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  window.dispatchEvent(new Event(CHANGED));
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener('storage', onChange);
  };
}
