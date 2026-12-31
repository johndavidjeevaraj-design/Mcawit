import Link from "next/link";

const navigation = [
  { label: "What we do", href: "#what-we-do" },
  { label: "Our work", href: "#our-work" },
  { label: "About", href: "#about" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" aria-label="MCAWIT Technologies home" className="text-xl font-extrabold tracking-[-0.06em]">
          MCAWIT<span className="text-[var(--color-accent)]">.</span>
        </Link>

        <nav className="hidden items-center gap-9 text-sm font-medium text-neutral-600 md:flex">
          {navigation.map((item) => (
            <a key={item.label} href={item.href} className="transition-colors hover:text-black">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="mailto:hello@mcawit.com"
          className="rounded-full bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="mx-auto grid min-h-[76vh] w-full max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
        <div>
          <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">
            <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
            Independent technology company
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.065em] sm:text-6xl lg:text-8xl">
            Building what
            <br />
            comes <span className="text-[var(--color-accent)]">next.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-600">
            We bring ideas, engineering, and emerging technology together to
            create useful digital products and explore new possibilities.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#what-we-do" className="rounded-full bg-[var(--color-accent)] px-7 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-1">
              Explore MCAWIT <span aria-hidden="true">↗</span>
            </a>
            <a href="#about" className="rounded-full border border-neutral-300 px-7 py-4 text-sm font-semibold transition-colors hover:bg-white">
              Discover our approach
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[460px]">
          <div className="absolute inset-[9%] rounded-[2.5rem] border border-neutral-300 bg-white/70 shadow-[0_35px_100px_-55px_rgba(0,0,0,0.3)] rotate-[-8deg]" />
          <div className="absolute inset-[16%] rounded-[2rem] border border-neutral-200 bg-neutral-100 rotate-[7deg]" />
          <div className="absolute inset-[23%] flex items-center justify-center rounded-[1.75rem] bg-neutral-950 text-white shadow-2xl">
            <span className="text-6xl font-extrabold tracking-[-0.09em] sm:text-7xl">M<span className="text-[var(--color-accent)]">.</span></span>
          </div>
          <div className="absolute right-[3%] top-[12%] rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-xs font-semibold shadow-xl">
            Ideas → Engineering
          </div>
          <div className="absolute bottom-[11%] left-[1%] rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-xs font-semibold shadow-xl">
            Research → Possibility
          </div>
        </div>
      </section>

      <section id="what-we-do" className="border-y border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 lg:grid-cols-[0.7fr_1.3fr] lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">01 / What we do</p>
          <div>
            <h2 className="max-w-3xl text-3xl font-semibold tracking-[-0.05em] sm:text-5xl">
              Technology with purpose. Products with possibility.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-600">
              Our work sits at the intersection of software engineering,
              intelligent systems, and emerging technology. This is the
              foundation we are building on.
            </p>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {[
                ["01", "Digital products", "Thoughtful software experiences built around real needs."],
                ["02", "AI & intelligent systems", "Practical applications of automation and machine intelligence."],
                ["03", "Technology research", "Exploring ideas and technical directions beyond the obvious."],
                ["04", "Engineering & platforms", "Reliable foundations for products that can grow."],
              ].map(([number, title, description]) => (
                <article key={number} className="rounded-2xl border border-neutral-200 p-6 transition-colors hover:bg-[var(--color-paper)]">
                  <p className="text-xs font-semibold text-[var(--color-accent)]">{number}</p>
                  <h3 className="mt-8 text-xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-neutral-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="our-work" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">02 / Selected work</p>
        <div className="mt-5 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">Ideas taking shape.</h2>
          <p className="max-w-sm text-sm leading-6 text-neutral-600">A growing collection of experiments, platforms, and product work from the MCAWIT ecosystem.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {[
            ["MCAWIT Labs", "Research & exploration", "A space for technical experiments and early-stage concepts."],
            ["Digital platforms", "Product engineering", "Building connected digital experiences and useful software."],
          ].map(([title, category, description]) => (
            <article key={title} className="group min-h-64 rounded-3xl border border-neutral-200 bg-white p-8 transition-transform hover:-translate-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">{category}</p>
              <div className="mt-16 flex items-end justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-neutral-600">{description}</p>
                </div>
                <span className="text-2xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="bg-neutral-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-20 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">03 / About MCAWIT</p>
          <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.055em] sm:text-6xl">
            We are here to build beyond the expected.
          </h2>
          <p className="max-w-2xl text-base leading-8 text-neutral-300">
            MCAWIT Technologies is an independent technology venture focused
            on building products, solving meaningful problems, and learning
            through research-led engineering.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <a href="mailto:hello@mcawit.com" className="rounded-full bg-white px-7 py-4 text-sm font-semibold text-neutral-950 transition-transform hover:-translate-y-1">
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-8 text-sm text-neutral-500 sm:flex-row sm:items-center lg:px-10">
        <p>© {new Date().getFullYear()} MCAWIT Technologies. All rights reserved.</p>
        <p>Independent by nature. Curious by design.</p>
      </footer>
    </main>
  );
}
