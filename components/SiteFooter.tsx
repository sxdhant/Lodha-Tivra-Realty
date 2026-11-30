import { CookieSettingsButton } from '@/components/CookieSettingsButton';
import { BloomField } from '@/components/BloomField';
import { BrandLogo } from '@/components/BrandLogo';
import { PhoneIcon, WhatsAppIcon } from '@/components/icons';
import { WhatsAppLink } from '@/components/WhatsAppLink';
import { site } from '@/lib/site';

const GREETING = 'Hello, I would like to know more about Lodha residences in Bengaluru.';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <BloomField />
      <div className="wrap grid footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">
            <p className="footer__partner-label">Developer</p>
            <a className="brand brand--large" href="#top" aria-label={`${site.name}, back to top`}>
              <BrandLogo variant="reversed" />
            </a>
          </div>
        </div>
        <div className="footer__col">
          <h2 className="footer__heading">Contact</h2>
          <ul className="footer__chips">
            <li>
              <a className="footer__chip" href={site.phone.href}>
                <PhoneIcon />
                <span className="visually-hidden">Call us: </span>
                {site.phone.display}
              </a>
            </li>
            <li>
              <WhatsAppLink className="footer__chip footer__chip--whatsapp" message={GREETING}>
                <WhatsAppIcon />
                <span className="visually-hidden">WhatsApp: </span>
                {site.phone.display}
                <span className="visually-hidden"> (opens WhatsApp)</span>
              </WhatsAppLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap footer__legal">
        <p>
          Images are artist’s impressions. Plans, areas and prices are indicative; the documents registered with
          Karnataka RERA for each project are final. Karnataka RERA agent registration {site.reraAgent}.
        </p>
        <p>
          © {new Date().getFullYear()} {site.name} ·{' '}
          <a className="footer__legal-link" href={site.parentSite.href}>
            {site.parentSite.label}
          </a>{' '}
          ·{' '}
          <a className="footer__legal-link" href="/privacy">
            Privacy
          </a>{' '}
          ·{' '}
          <CookieSettingsButton />
        </p>
      </div>
    </footer>
  );
}
