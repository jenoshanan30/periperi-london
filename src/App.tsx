const embers = [
  { left: "8%", delay: "0s", duration: "11s", size: "3px" },
  { left: "18%", delay: "2.4s", duration: "13s", size: "2px" },
  { left: "29%", delay: "1.1s", duration: "10s", size: "4px" },
  { left: "41%", delay: "3.6s", duration: "14s", size: "2px" },
  { left: "54%", delay: "0.8s", duration: "12s", size: "3px" },
  { left: "66%", delay: "4.2s", duration: "15s", size: "2px" },
  { left: "77%", delay: "1.8s", duration: "11s", size: "3px" },
  { left: "88%", delay: "2.9s", duration: "13s", size: "2px" },
];

function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12.5 43.5c7.8 9.2 27.4 12.2 36.8 2.4 2.4-2.5 1.4-6.6-1.8-7.4-1.4 5.4-8.6 9.4-16.6 8.2-6.4-1-12.4-4.8-18.4-3.2z"
        fill="#d7261e"
      />
      <path
        d="M31.8 7.2c2.4 8.2-6.4 12.4-3.8 20.6 1.4 4.4 6.2 6.6 6.2 6.6s8.4-4.2 7.2-12.4c-.8-5.2-5.2-7.4-3.8-13.6 4.6 4.2 10.6 10.4 9.4 18.8-1.2 10.4-9.4 16.6-15.2 16.6S20.4 37.6 20.4 28c0-8.4 6.2-14.6 11.4-20.8z"
        fill="#f04a22"
      />
      <path
        d="M32.2 21.4c1.2 4.2-3.2 6.2-1.8 10.4.8 2.4 3.4 3.6 3.4 3.6s4.2-2.2 3.4-6.4c-.4-2.8-2.6-4-1.8-7.2 2.4 2.2 5.4 5.4 4.6 9.6-.6 5.2-4.6 8.4-7.6 8.4s-6.4-3.2-6.4-8.2c0-4.2 3.2-7.4 6.2-10.2z"
        fill="#e8b85a"
      />
    </svg>
  );
}

export default function App() {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="ember-field" aria-hidden="true">
        {embers.map((ember) => (
          <span
            key={ember.left}
            className="ember"
            style={{
              left: ember.left,
              width: ember.size,
              height: ember.size,
              animationDelay: ember.delay,
              animationDuration: ember.duration,
            }}
          />
        ))}
      </div>

      <header className="site-header">
        <div className="brand-lockup">
          <BrandMark />
          <p className="brand-name">PERI PERI LONDON</p>
        </div>
        <p className="header-status">COMING SOON</p>
      </header>

      <main id="main" className="site-main">
        <figure className="hero-media">
          <img
            src="/images/hero-grill.webp"
            srcSet="/images/hero-grill-800.webp 800w, /images/hero-grill.webp 1280w"
            sizes="100vw"
            width={1280}
            height={720}
            alt="Flame-grilled peri peri chicken with red and green chillies over an open flame"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="flame-glow" aria-hidden="true" />
        </figure>

        <section className="hero-copy" aria-labelledby="hero-heading">
          <p className="eyebrow">PERI PERI LONDON</p>
          <h1 id="hero-heading">Something Delicious Is Coming.</h1>
          <p className="lede">
            Flame-grilled flavours. Bold spices. An unforgettable experience.
          </p>
          <p className="support">Our new website is coming soon.</p>
          <p className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            COMING SOON
          </p>
        </section>

        <aside className="detail-panel" aria-hidden="true">
          <img
            src="/images/detail-chicken.webp"
            width={900}
            height={900}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </aside>
      </main>

      <footer className="site-footer">
        <img
          className="spice-strip"
          src="/images/spices-chillies.webp"
          width={1280}
          height={720}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <p>periperilondon.com</p>
      </footer>
    </div>
  );
}
