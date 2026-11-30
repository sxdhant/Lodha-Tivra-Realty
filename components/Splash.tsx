import Image from 'next/image';

// The opening screen: the page colour with the logo, shown on every load or refresh and then faded away by
// CSS alone (see .splash in globals.css).
export function Splash() {
  return (
    <div className="splash" aria-hidden="true">
      <span className="splash__curtain splash__curtain--left" />
      <span className="splash__curtain splash__curtain--right" />
      <div className="splash__inner">
        <span className="splash__mark">
          {/* The splash has its own logo; the header and footer keep theirs (site.logo). */}
          <Image className="splash__logo" src="/brand/lodha-wordmark.png" alt="Lodha, building a better life" width={1859} height={444} loading="eager" unoptimized />
        </span>
      </div>
    </div>
  );
}
