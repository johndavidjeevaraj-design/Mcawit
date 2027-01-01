import Link from "next/link";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Works", href: "#works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  return (
    <header className="site-header" aria-label="Main navigation">
      <Link className="brand" href="#home" aria-label="Mcawit home">
        <img
          className="brand-mark"
          src="https://framerusercontent.com/images/9vtxyHf7srKVSmizrOUduGv07xw.svg?width=31&height=21"
          alt=""
        />
        <span>Mcawit</span>
      </Link>

      <nav className="desktop-nav" aria-label="Primary">
        {navigation.map((item) => (
          <Link key={item.label} href={item.href} className="nav-link">
            {item.label}
          </Link>
        ))}
      </nav>

      <Link className="header-cta" href="#contact">
        <span>Let&apos;s Talk</span>
        <span className="button-arrow" aria-hidden="true">↗</span>
      </Link>

      <details className="mobile-menu">
        <summary aria-label="Open navigation"><span /><span /></summary>
        <nav aria-label="Mobile primary">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href}>{item.label}</Link>
          ))}
          <Link href="#contact">Let&apos;s Talk ↗</Link>
        </nav>
      </details>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-background" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            AI-Driven Agency
          </div>

          <h1 id="hero-title">
            Engineering what&apos;s next
            <br />
            on Mcawit<span className="hero-ellipsis">…</span>
          </h1>

          <p className="hero-description">
            From discovery to deployment, we plug into your stack to prototype,
            validate, and launch AI experiences your users actually love.
          </p>

          <div className="hero-actions">
            <Link className="action-button action-primary" href="#services">
              Explore Services <span aria-hidden="true">↗</span>
            </Link>
            <Link className="action-button action-secondary" href="#pricing">
              View Pricing Plans <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <a className="scroll-cue" href="#about">
          <span>Scroll for more</span>
          <span className="scroll-icon">
            <img
              src="https://framerusercontent.com/images/l3DoNTRogehL2x9JiDlhIPdK4fQ.svg?width=7&height=12"
              alt=""
            />
          </span>
        </a>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="page-shell">
      <Header />
      <Hero />
    </main>
  );
}
