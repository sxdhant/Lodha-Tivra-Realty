'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { GoogleTagManager } from '@next/third-parties/google';
import { OPEN_SETTINGS, readConsent, saveConsent, subscribeConsent, type Consent } from '@/lib/consent';

// Google's cookies are removed when a visitor withdraws consent. They can sit on the domain or the host.
function clearGoogleCookies() {
  const parts = location.hostname.split('.');
  const domains = ['', location.hostname, `.${parts.slice(-2).join('.')}`];
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
    }
  }
}

// The cookie banner, and Google Tag Manager, which loads only once the visitor has accepted.
export function CookieConsent({ gtmId }: { gtmId: string }) {
  // 'unknown' while rendering on the server, so the banner never flashes for someone who has already chosen.
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => 'unknown' as const);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_SETTINGS, open);
    return () => window.removeEventListener(OPEN_SETTINGS, open);
  }, []);

  const choose = (value: Consent) => {
    const withdrawing = consent === 'granted' && value === 'denied';
    saveConsent(value);
    setReopened(false);
    if (withdrawing) {
      clearGoogleCookies();
      // A script that has run cannot be taken back; reloading starts the page without it.
      location.reload();
    }
  };

  return (
    <>
      {consent === 'granted' && <GoogleTagManager gtmId={gtmId} />}
      {(consent === null || reopened) && (
        <section className="cookie" aria-label="Cookie notice">
          <p className="cookie__text">
            We use cookies from Google to measure visits and enquiries, only if you accept.{' '}
            <a href="/privacy">Privacy notice</a>
          </p>
          <div className="cookie__actions">
            <button className="cookie__button" type="button" onClick={() => choose('denied')}>
              Decline
            </button>
            <button className="cookie__button cookie__button--accept" type="button" onClick={() => choose('granted')}>
              Accept
            </button>
          </div>
        </section>
      )}
    </>
  );
}
