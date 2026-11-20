import Link from "next/link"

export const metadata = {
  title: "Meny | MACÉ CAFE",
  description: "Utforsk menyen hos MACÉ CAFE i Molde.",
}

export default function MenuPage() {
  return (
    <main>
      <header className="site-header">
        <Link href="/" className="wordmark" aria-label="Macé Café – til forsiden">
          MACÉ<span>CAFE</span>
        </Link>
        <nav className="desktop-nav" aria-label="Hovedmeny">
          <Link href="/meny" aria-current="page">Meny</Link>
          <Link href="/#om-oss">Om oss</Link>
          <Link href="/#besok">Besøk oss</Link>
        </nav>
        <span className="instagram-link">
          Instagram <span className="social-placeholder">LENKE KOMMER</span>
        </span>
      </header>

      <section className="menu-section flex min-h-[62vh] items-center" aria-labelledby="menu-page-title">
        <div className="section-wrap">
          <p className="eyebrow olive">MACÉ CAFE · VEL BEKOMME</p>
          <h1 id="menu-page-title" className="mt-5 font-serif text-[clamp(3rem,8vw,6rem)] leading-[.95] tracking-[-.055em]">
            Meny
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground">
            Her finner du kaffe, mat, bakverk og noe godt i glasset. Ta en titt på utvalget og finn din favoritt.
          </p>
          <Link href="/" className="text-link mt-7">
            Tilbake til forsiden
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/" className="wordmark footer-wordmark" aria-label="Macé Café – til forsiden">
          MACÉ<span>CAFE</span>
        </Link>
        <p>Vel bekomme!</p>
        <span className="footer-credit">Webdesign: Silje Følsvik · Kontaktinfo kommer</span>
      </footer>
    </main>
  )
}
