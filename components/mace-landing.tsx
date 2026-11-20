import Link from "next/link"
import MenuSelector from "@/components/menu-selector"
import { SANITY_STUDIO_URL } from "@/lib/sanity"
import type { SanityAnnouncement, SanityGalleryImage, SanityMenuCategory, SanityMenuEntry, SiteSettings } from "@/lib/sanity"
const defaultMapsUrl = "https://www.google.com/maps/search/?api=1&query=Storgata+42%2C+6413+Molde"
const imageExamples = [
  {
    title: "Mat & småretter",
    description: "Eksempelkategori · innhold tilpasses av Macé.",
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Et vakkert anrettet måltid ved kafébordet",
  },
  {
    title: "Kaffe",
    description: "Eksempelkategori · innhold tilpasses av Macé.",
    imageUrl: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Nybrygget kaffe servert i en keramikkopp",
  },
  {
    title: "Bakst & søtt",
    description: "Eksempelkategori · innhold tilpasses av Macé.",
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Nybakt bakst på en trefjøl",
  },
]
const galleryExamples: SanityGalleryImage[] = [
  {
    _id: "cafe-cup-example",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-rPynazX6vdQ88B4p8QQQ2pYp9E9byr.png",
    altText: "Macé-kopp på et lite bord ved den grønne sittebenken",
    caption: "EN GOD KOPP, I GODE OMGIVELSER",
  },
  {
    _id: "cafe-team-example",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-1r7DmEkai7np4o4icKNrcm56Od4hAH.png",
    altText: "En ansatt serverer ved Macé Cafe",
    caption: "VELKOMMEN INNOM",
  },
]

function ArrowUpRight() {
  return <svg aria-hidden="true" className="arrow-up" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function safeHttpUrl(value?: string | null, fallback?: string) {
  if (!value) return fallback
  try {
    const url = new URL(value)
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : fallback
  } catch {
    return fallback
  }
}

function getContactLink(value?: string) {
  if (!value) return undefined
  const contact = value.trim()
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) return `mailto:${contact}`
  return safeHttpUrl(contact)
}

function splitHeadline(value: string) {
  const words = value.trim().split(/\s+/).filter(Boolean)
  const breakAt = Math.max(1, Math.ceil(words.length / 2))
  return [words.slice(0, breakAt).join(" "), words.slice(breakAt).join(" ")].filter(Boolean)
}

export function MaceLanding({
  settings,
  menuCategories,
  menuEntries,
  galleryImages,
  announcements,
}: {
  settings: SiteSettings | null
  menuCategories: SanityMenuCategory[]
  menuEntries: SanityMenuEntry[]
  galleryImages: SanityGalleryImage[]
  announcements: SanityAnnouncement[]
}) {
  const highlights = menuCategories.length
    ? menuCategories.map((category, index) => ({
        id: category._id,
        slug: category.slug?.current,
        number: String(index + 1).padStart(2, "0"),
        title: category.title,
        description: category.description ?? "",
        imageUrl: category.imageUrl ?? imageExamples[index % imageExamples.length].imageUrl,
        imageAlt: category.imageAlt ?? category.title,
        imageIsPlaceholder: !category.imageUrl,
      }))
    : imageExamples.map((item, index) => ({
        ...item,
        id: `example-${index}`,
        number: String(index + 1).padStart(2, "0"),
        imageIsPlaceholder: true,
      }))
  const visibleGallery = galleryImages.length ? galleryImages : galleryExamples
  const menuGroups = Array.from(
    menuEntries.reduce((groups, item) => {
      const category = item.category || "Annet"
      const items = groups.get(category) ?? []
      items.push(item)
      groups.set(category, items)
      return groups
    }, new Map<string, SanityMenuEntry[]>()),
  )
  const heroTitle = settings?.heroTitle || "Gode dager begynner her."
  const heroLines = splitHeadline(heroTitle)
  const mapsUrl = safeHttpUrl(settings?.mapsUrl, defaultMapsUrl) ?? defaultMapsUrl
  const instagramUrl = safeHttpUrl(settings?.instagramUrl)
  const designerContactLink = getContactLink(settings?.webDesignerContact)

  return (
    <main>
      <header className="site-header">
        <a href="#hjem" className="wordmark" aria-label="Macé Café – til forsiden">MACÉ<span>CAFE</span></a>
        <nav className="desktop-nav" aria-label="Hovedmeny">
          <a href="#meny">Meny</a><a href="#om-oss">Om oss</a><a href="#besok">Besøk oss</a>
        </nav>
        {instagramUrl ? (
          <a className="instagram-link" href={instagramUrl} target="_blank" rel="noreferrer">Instagram <ArrowUpRight /></a>
        ) : (
          <span className="instagram-link">Instagram <span className="social-placeholder">LENKE KOMMER</span></span>
        )}
      </header>

      <section className="hero" id="hjem" aria-labelledby="hero-title">
        <img className="hero-image" src={settings?.heroImageUrl || "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-SOCbGpTzDYz1NiGu3vaEN7rTMTTvIM.webp"} alt={settings?.heroImageAlt || "Macé Cafe-interiøret med disk, kaffemaskin og lune pendellamper"} />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" /> {settings?.heroEyebrow || "ET LITE PUSTEROM I MOLDE"}</p>
          <h1 id="hero-title">{heroLines.map((line, index) => <span className="hero-line" key={`${line}-${index}`}>{index === heroLines.length - 1 ? <em>{line}</em> : line}</span>)}</h1>
          <div className="hero-bottom">
            <p>{settings?.heroSubtitle || "Kaffe, noe godt og litt mer tid til å bare være."}</p>
            <a href="#meny" className="hero-scroll">BLI LITT LENGER <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <span className="hero-index">62°44&apos;N&nbsp; 7°09&apos;Ø</span>
      </section>

      <section className="menu-section" id="meny">
        <div className="menu-heading section-wrap">
          <p className="eyebrow">{settings?.menuEyebrow || "LITT AV DET VI LIKER"}</p>
          <h2>{splitHeadline(settings?.menuTitle || "Små ting. Stor glede.").map((line, index, lines) => <span className="menu-title-line" key={`${line}-${index}`}>{index === lines.length - 1 ? <em>{line}</em> : line}</span>)}</h2>
          <p className="menu-disclaimer">{settings?.menuIntro || "Eksempelbilder for uttrykket. Menypunktene legges inn av de ansatte."}</p>
        </div>
        <div className="menu-grid section-wrap">
          {highlights.map((item) => (
            <article className="menu-card" key={item.id}>
              <div className="menu-image-wrap"><img src={item.imageUrl} alt={item.imageAlt} loading="lazy" /><span className="menu-image-tag">{item.imageIsPlaceholder ? "BILDEEKSEMPEL" : "FRA MENYEN"}</span></div>
              <div className="menu-card-copy"><span className="menu-number">{item.number}</span><div><h3>{item.title}</h3>{item.description && <p>{item.description}</p>}</div><span className="menu-arrow" aria-hidden="true">↗</span></div>
            </article>
          ))}
        </div>
        <div className="live-menu section-wrap">
          <div className="live-menu-heading"><div><p className="eyebrow olive">{settings?.liveMenuEyebrow || "MENYEN VÅR"}</p><h3>{settings?.liveMenuTitle || "Fra dagens utvalg."}</h3></div><a href={SANITY_STUDIO_URL} target="_blank" rel="noreferrer" className="staff-menu-link">FOR ANSATTE <ArrowUpRight /></a></div>
          {menuGroups.length > 0 ? (
            <div className="live-menu-grid">
              {menuGroups.map(([category, items]) => (
                <section className="live-menu-category" key={category} aria-label={`Kategori ${category}`}>
                  <h4>{category}</h4>
                  <ul>
                    {items.map((item) => (
                      <li key={item._id}>
                        <div className="live-menu-item-content">
                          {item.imageUrl && <img className="live-menu-thumbnail" src={item.imageUrl} alt={item.imageAlt || ""} loading="lazy" />}
                          <div><span className="live-menu-name">{item.name}</span>{item.description && <p>{item.description}</p>}</div>
                        </div>
                        {item.price && <span className="live-menu-price">{item.price}</span>}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            <p className="live-menu-empty">{settings?.emptyMenuText || "Menyinnhold kommer her. Ta gjerne kontakt med kaféen for dagens utvalg."}</p>
          )}
          {announcements.length > 0 && (
            <div className="announcements" aria-label="Aktuelt fra Macé">
              {announcements.map((announcement) => (
                <article className="announcement" key={announcement._id}>
                  <p className="eyebrow olive">NYTT FRA MACÉ</p>
                  <h4>{announcement.title}</h4>
                  {announcement.body && <p>{announcement.body}</p>}
                </article>
              ))}
            </div>
          )}
        </div>
        <p className="image-note section-wrap">BILDEEKSEMPLER · BYTTES UT MED KLIENTGODKJENTE FOTOGRAFIER</p>
      </section>

      <section className="gallery section-wrap" id="om-oss" aria-labelledby="gallery-title">
        <div className="gallery-heading"><p className="eyebrow olive">{settings?.galleryEyebrow || "ET STED Å LANDE · ET STED Å MØTES"}</p><h2 id="gallery-title">{settings?.galleryTitle || "Det er rom for en til."}</h2><p>{settings?.galleryIntro || "En stille stund, en god prat, eller bare lukten av nykvernet kaffe."}</p></div>
        <div className="gallery-images">
          {visibleGallery.map((image, index) => (
            <figure className={index === 0 ? "gallery-large" : index === 1 ? "gallery-small" : "gallery-extra"} key={image._id}>
              {image.imageUrl && <img src={image.imageUrl} alt={image.altText || image.caption || ""} loading="lazy" />}
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </section>

      <section className="visit-section" id="besok">
        <div className="visit-inner section-wrap">
          <div className="visit-main"><p className="eyebrow">{settings?.visitEyebrow || "KOM INNOM"}</p><h2>{settings?.visitTitle || "Vi gleder oss til å se deg."}</h2>
            <a className="address-link" href={mapsUrl} target="_blank" rel="noreferrer"><span>MACÉ CAFE</span><br />{settings?.address || "Storgata 42, 6413 Molde"} <ArrowUpRight /></a>
            {settings?.phone && <a className="visit-contact" href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}>{settings.phone}</a>}
            {settings?.email && <a className="visit-contact" href={`mailto:${settings.email}`}>{settings.email}</a>}
            <a className="visit-button" href={mapsUrl} target="_blank" rel="noreferrer">FINN VEIEN <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hours-card"><p className="eyebrow olive">ÅPNINGSTIDER</p><h3>{settings?.hoursTitle || "Ta turen når det passer."}</h3>
            {settings?.openingHours?.length ? (
              <div className="hours-list">{settings.openingHours.map((entry) => <div className="hours-placeholder" key={entry._key || entry.day}><span>{entry.day}</span><span>{entry.hours}</span></div>)}</div>
            ) : (
              <div className="hours-placeholder"><span>Mandag–søndag</span><span>Timer kommer</span></div>
            )}
            {settings?.specialHours?.map((entry) => <div className="special-hours" key={entry._key || entry.date}><strong>{entry.label || entry.date}</strong><span>{entry.hours}</span></div>)}
            {!settings?.openingHours?.length && <p className="placeholder-note">ÅPNINGSTIDER AVKLARES MED MACÉ</p>}
            <div className="hours-foot">{settings?.openingHours?.length ? "Velkommen innom." : "Vi oppdaterer her så snart vi vet mer."}</div>
          </div>
        </div>
        <div className="visit-decoration" aria-hidden="true">M</div>
      </section>

      <footer className="site-footer">
        <a href="#hjem" className="wordmark footer-wordmark">MACÉ<span>CAFE</span></a>
        <p>{settings?.footerTagline || "Et lite pusterom i Molde."}</p>
        {instagramUrl ? (
          <a className="footer-social-placeholder" href={instagramUrl} target="_blank" rel="noreferrer">FØLG OSS PÅ INSTAGRAM <ArrowUpRight /></a>
        ) : (
          <span className="footer-social-placeholder">INSTAGRAM · LENKE KOMMER</span>
        )}
        <span className="footer-designer">Webdesign: {settings?.webDesignerName || "Silje Følsvik"} · {settings?.webDesignerContact && designerContactLink ? <a href={designerContactLink} target={designerContactLink.startsWith("http") ? "_blank" : undefined} rel={designerContactLink.startsWith("http") ? "noreferrer" : undefined}>Kontakt</a> : "Kontaktinfo kommer"}</span>
        <span className="footer-credit"><a href={SANITY_STUDIO_URL} target="_blank" rel="noreferrer">FOR ANSATTE</a></span>
      </footer>
    </main>
  )
}
