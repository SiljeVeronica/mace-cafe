"use client"

import Link from "next/link"
import { useCallback, useEffect, useMemo, useState } from "react"
import type { SanityMenuCategory, SanityMenuEntry } from "@/lib/sanity"

type MenuSelectorProps = {
  categories: SanityMenuCategory[]
  items: SanityMenuEntry[]
  maxItems?: number
  showCategoryCards?: boolean
  showProductImages?: boolean
}

type CategoryCard = SanityMenuCategory & {
  number: string
  fallbackImage?: string
  fallbackAlt?: string
}

const categoryImageFallbacks: Record<string, { src: string; alt: string }> = {
  "mat-og-smaretter": {
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1100&q=85",
    alt: "Eksempelbilde av mat og småretter",
  },
  mat: {
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1100&q=85",
    alt: "Eksempelbilde av mat",
  },
  smaretter: {
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1100&q=85",
    alt: "Eksempelbilde av småretter",
  },
  drikke: {
    src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1100&q=85",
    alt: "Eksempelbilde av drikke",
  },
  kaffe: {
    src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1100&q=85",
    alt: "Eksempelbilde av kaffe",
  },
  "bakst-og-sott": {
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=85",
    alt: "Eksempelbilde av bakst",
  },
  bakverk: {
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=85",
    alt: "Eksempelbilde av bakverk",
  },
  bakst: {
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=85",
    alt: "Eksempelbilde av bakst",
  },
}

function slugForCategory(category: SanityMenuCategory) {
  return category.slug || category.title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

function formatPrice(price: string | number | undefined) {
  if (price == null || price === "") return null
  return typeof price === "number" ? `${price} kr` : price
}

export default function MenuSelector({
  categories,
  items,
  maxItems,
  showCategoryCards = false,
  showProductImages = false,
}: MenuSelectorProps) {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?._id ?? "")

  const activeCategory = useMemo(
    () => categories.find((category) => category._id === activeCategoryId) ?? categories[0],
    [activeCategoryId, categories],
  )

  const products = useMemo(() => {
    if (!activeCategory) return []
    const categoryProducts = items.filter((item) => item.categoryId === activeCategory._id)
    return maxItems ? categoryProducts.slice(0, maxItems) : categoryProducts
  }, [activeCategory, items, maxItems])

  const selectCategory = useCallback((category: SanityMenuCategory, updateHash = true) => {
    setActiveCategoryId(category._id)
    if (updateHash) {
      const slug = slugForCategory(category)
      window.history.replaceState(null, "", `${window.location.pathname}#${encodeURIComponent(slug)}`)
    }
  }, [])

  useEffect(() => {
    const selectFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1))
      if (!hash) return
      const matchingCategory = categories.find(
        (category) => slugForCategory(category) === hash || category._id === hash,
      )
      if (matchingCategory) setActiveCategoryId(matchingCategory._id)
    }

    selectFromHash()
    window.addEventListener("hashchange", selectFromHash)
    return () => window.removeEventListener("hashchange", selectFromHash)
  }, [categories])

  useEffect(() => {
    if (!activeCategory) return
    const slug = slugForCategory(activeCategory)
    if (decodeURIComponent(window.location.hash.slice(1)) !== slug) return
    document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [activeCategory])

  const cards: CategoryCard[] = categories.map((category, index) => {
    const fallback = categoryImageFallbacks[slugForCategory(category)]
    return {
      ...category,
      number: String(index + 1).padStart(2, "0"),
      fallbackImage: fallback?.src,
      fallbackAlt: fallback?.alt,
    }
  })

  if (categories.length === 0) {
    return <p className="menu-selector-empty">Ingen menykategorier er publisert ennå.</p>
  }

  return (
    <div className="menu-selector">
      {showCategoryCards && (
        <div className="menu-grid section-wrap">
          {cards.map((category) => {
            const imageUrl = category.imageUrl || category.fallbackImage
            const isPlaceholder = !category.imageUrl
            const slug = slugForCategory(category)

            return (
              <Link
                className="menu-card"
                href={`#${encodeURIComponent(slug)}`}
                key={category._id}
                aria-label={`Vis meny for ${category.title}`}
                onClick={() => selectCategory(category)}
              >
                <div className="menu-image-wrap">
                  {imageUrl && <img src={imageUrl} alt={category.imageAlt || category.fallbackAlt || ""} loading="lazy" />}
                  {isPlaceholder && <span className="menu-image-tag">BILDEEKSEMPEL</span>}
                </div>
                <div className="menu-card-copy">
                  <span className="menu-number">{category.number}</span>
                  <div>
                    <h3>{category.title}</h3>
                    {category.description && <p>{category.description}</p>}
                  </div>
                  <span className="menu-arrow" aria-hidden="true">↗</span>
                </div>
              </Link>
            )
          })}
        </div>
      )}

      <nav className="menu-selector-tabs" aria-label="Menykategorier">
        {categories.map((category) => (
          <button
            aria-pressed={activeCategory?._id === category._id}
            className="menu-selector-tab"
            key={category._id}
            onClick={() => selectCategory(category)}
            type="button"
          >
            {category.title}
          </button>
        ))}
      </nav>

      {activeCategory && (
        <section className="menu-selector-panel" id={slugForCategory(activeCategory)} aria-labelledby="active-menu-category">
          <h3 id="active-menu-category">{activeCategory.title}</h3>
          {activeCategory.description && <p className="menu-selector-description">{activeCategory.description}</p>}
          {products.length > 0 ? (
            <ul className="menu-selector-products">
              {products.map((product) => (
                <li className="menu-selector-product" key={product._id}>
                  <div className="menu-selector-product-copy">
                    {showProductImages && product.imageUrl && <img src={product.imageUrl} alt={product.imageAlt || ""} loading="lazy" />}
                    <div>
                      <h4>{product.name}</h4>
                      {product.description && <p>{product.description}</p>}
                    </div>
                  </div>
                  {formatPrice(product.price) && <span className="menu-selector-price">{formatPrice(product.price)}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="menu-selector-empty">Ingen produkter i denne kategorien ennå.</p>
          )}
        </section>
      )}
    </div>
  )
}
