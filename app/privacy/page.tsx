import type { Metadata } from 'next';
import { CookieSettingsButton } from '@/components/CookieSettingsButton';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: `Privacy notice | ${site.legalName}`,
  description: `How ${site.legalName} handles the details you send through this website.`,
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <main className="privacy">
      <article className="privacy__card">
        <p>
          <a href="/">← Back to the website</a>
        </p>
        <h1>Privacy notice</h1>
        <p>Last updated: 30 November 2026</p>

        <h2>Who we are</h2>
        <p>
          This website is run by {site.legalName}, a {site.name} (a channel partner, not the developer), at{' '}
          {site.office.street}, {site.office.area}, {site.office.city}, {site.office.state} {site.office.pin}.
        </p>

        <h2>What we collect</h2>
        <p>
          When you send an enquiry: your name and phone number, and, if you give them, your email address and note,
          along with the project and the kind of request (site visit or brochure).
        </p>

        <h2>Why we use it</h2>
        <p>
          To answer your enquiry, arrange site visits and send the information you asked for, by phone, email or
          WhatsApp. We do not sell your details.
        </p>

        <h2>Services that handle it for us</h2>
        <ul>
          <li>Vercel, which hosts this website</li>
          <li>Neon, whose database stores enquiries (in Singapore)</li>
          <li>Resend, which emails each enquiry to our team, and our email provider</li>
          <li>WhatsApp or your phone and email apps, if you choose to contact us through them</li>
        </ul>
        <p>These services may process information outside India.</p>

        <h2>Cookies</h2>
        <p>
          We remember your cookie choice in your browser. If you accept, Google Tag Manager loads and may set Google
          analytics and advertising cookies, so that we can measure visits and enquiries. We do not send your name,
          phone number or email address in those measurements. If you decline, Google Tag Manager is not loaded.
        </p>
        <p>
          <CookieSettingsButton />
        </p>

        <h2>How long we keep it, and your choices</h2>
        <p>
          We keep enquiry details for as long as we need them to deal with your enquiry and meet our legal duties. You
          can ask to see, correct or delete your details, or withdraw your consent to be contacted, by writing to{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a> or calling{' '}
          <a href={site.phone.href}>{site.phone.display}</a>.
        </p>
      </article>
    </main>
  );
}
