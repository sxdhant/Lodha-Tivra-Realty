'use client';

import { OPEN_SETTINGS } from '@/lib/consent';

// Lets a visitor change their cookie choice at any time.
export function CookieSettingsButton() {
  return (
    <button className="footer__legal-link" type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS))}>
      Cookie settings
    </button>
  );
}
