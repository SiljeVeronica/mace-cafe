import Image from "next/image"

const menuItems = [
  {
    number: "01",
    title: "Noe godt",
    description: "Småretter, lunsj og noe søtt – laget for gode pauser.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1100&q=85",
    alt: "Et vakkert anrettet måltid ved kafébordet",
    tag: "FRA KJØKKENET",
  },
  {
    number: "02",
    title: "Kaffe, alltid",
    description: "En god kopp, brygget med omtanke. Akkurat slik du liker den.",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1100&q=85",
    alt: "Nybrygget kaffe servert i en keramikkopp",
    tag: "NOE VARMT",
  },
  {
    number: "03",
    title: "Bakt i dag",
    description: "Nybakt, nystekt og aller best sammen med en kopp kaffe.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=85",
    alt: "Nybakt bakst på en trefjøl",
    tag: "NOE SØTT",
  },
]

function ArrowUpRight() {
  return <svg aria-hidden="true" className="arrow-up" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

export function MaceLanding() {
  return (
    <main>
      <header className="site-header">
        <a href="#hjem" className="wordmark" aria-label="Macé Café – til forsiden">MACÉ<span>CAFE</span></a>
        <nav className="desktop-nav" aria-label="Hovedmeny">
          <a href="#meny">Meny</a><a href="#om-oss">Om oss</a><a href="#besok">Besøk oss</a>
        </nav>
        <a className="instagram-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight /></a>
      </header>

      <section className="hero" id="hjem" aria-labelledby="hero-title">
        <Image className="hero-image" src="/mace-cafe-hero.png" alt="Et lunt kaféinteriør badet i morgenlys" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" /> ET LITE PUSTEROM I MOLDE</p>
          <h1 id="hero-title">Gode dager<br />begynner <em>her.</em></h1>
          <div className="hero-bottom">
            <p>Kaffe, noe godt og litt mer tid<br className="desktop-break" /> til å bare være.</p>
            <a href="#om-oss" className="hero-scroll">BLI LITT LENGER <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <span className="hero-index">62°44&apos;N&nbsp; 7°09&apos;Ø</span>
      </section>

      <section className="intro section-wrap" id="om-oss">
        <p className="eyebrow olive">VELKOMMEN TIL MACÉ</p>
        <div className="intro-copy">
          <h2>Et sted å lande.<br /><em>Et sted å møtes.</em></h2>
          <div className="intro-aside">
            <p>Midt i Molde finner du et lite pusterom. Kom innom for dagens første kaffe, en lang lunsj eller bare et øyeblikk som er ditt.</p>
            <a href="#besok" className="text-link">Finn veien til oss <ArrowUpRight /></a>
          </div>
        </div>
        <div className="intro-rule"><span>GODE ØYEBLIKK, SERVERT DAGLIG</span><span>MOLDE · NORGE</span></div>
      </section>

      <section className="menu-section" id="meny">
        <div className="menu-heading section-wrap">
          <p className="eyebrow">LITT AV DET VI LIKER</p>
          <h2>Små ting.<br /><em>Stor glede.</em></h2>
          <p className="menu-disclaimer">Et lite innblikk i det som kan vente deg.<br />Menyen oppdateres – spør oss gjerne om dagens utvalg.</p>
        </div>
        <div className="menu-grid section-wrap">
          {menuItems.map((item) => (
            <article className="menu-card" key={item.number}>
              <div className="menu-image-wrap"><img src={item.image} alt={item.alt} loading="lazy" /><span className="menu-image-tag">{item.tag}</span></div>
              <div className="menu-card-copy"><span className="menu-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="menu-arrow" aria-hidden="true">↗</span></div>
            </article>
          ))}
        </div>
        <p className="image-note section-wrap">BILDEEKSEMPLER · BYTTES UT MED GODKJENTE MACÉ-BILDER</p>
      </section>

      <section className="gallery section-wrap" aria-labelledby="gallery-title">
        <div className="gallery-heading"><p className="eyebrow olive">TA PLASS, TA DEG TID</p><h2 id="gallery-title">Det er rom<br />for <em>en til.</em></h2><p>En stille stund, en god prat, eller bare lukten av nykvernet kaffe.</p></div>
        <div className="gallery-images">
          <figure className="gallery-large"><img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=85" alt="Kaffe tilberedes med omtanke bak disken" loading="lazy" /><figcaption>SMÅ RITUALER, STORE ØYEBLIKK</figcaption></figure>
          <figure className="gallery-small"><img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85" alt="Kaffekopp og bakst på et bord" loading="lazy" /><figcaption>NOE GODT VENTER</figcaption></figure>
          <span className="gallery-note">ET LITE PUSTEROM<br />I HJERTET AV MOLDE</span>
        </div>
      </section>

      <section className="visit-section" id="besok">
        <div className="visit-inner section-wrap">
          <div className="visit-main"><p className="eyebrow">KOM INNOM</p><h2>Vi gleder<br />oss til <em>å se deg.</em></h2>
            <a className="address-link" href="https://www.google.com/maps/search/?api=1&query=Storgata+42%2C+6413+Molde" target="_blank" rel="noreferrer"><span>MACÉ CAFE</span><br />Storgata 42<br />6413 Molde <ArrowUpRight /></a>
            <a className="visit-button" href="https://www.google.com/maps/search/?api=1&query=Storgata+42%2C+6413+Molde" target="_blank" rel="noreferrer">FINN VEIEN <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hours-card"><p className="eyebrow olive">ÅPNINGSTIDER</p><h3>Ta turen<br />når det passer.</h3><div className="hours-placeholder"><span>Mandag–søndag</span><span>Timer kommer</span></div><p className="placeholder-note">ÅPNINGSTIDER AVKLARES MED MACÉ</p><div className="hours-foot">Vi oppdaterer her så snart vi vet mer.</div></div>
        </div>
        <div className="visit-decoration" aria-hidden="true">M</div>
      </section>

      <footer className="site-footer">
        <a href="#hjem" className="wordmark footer-wordmark">MACÉ<span>CAFE</span></a>
        <p>Et lite pusterom i Molde.</p>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">FØLG OSS PÅ INSTAGRAM <ArrowUpRight /></a>
        <span className="footer-credit">UOFFISIELT KONSEPT · 2026</span>
      </footer>
    </main>
  )
}
