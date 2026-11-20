
"use client"

import { useEffect, useState } from "react"

type Category = {
  _id: string
  title: string
  slug?: string
  description?: string
}

type MenuItem = {
  _id: string
  name: string
  description?: string
  price?: string | number
  categoryId?: string
}

export default function MenuSelector({
  categories,
  items,
}: {
  categories: Category[]
  items: MenuItem[]
}) {
  const [active, setActive] = useState(
    categories[0]?._id ?? ""
  )

  useEffect(() => {
    const selectFromUrl = () => {
      const hash = decodeURIComponent(
        window.location.hash.slice(1)
      )

      const match = categories.find(
        (category) =>
          category.slug === hash ||
          category._id === hash
      )

      if (match) setActive(match._id)
    }

    selectFromUrl()
    window.addEventListener("hashchange", selectFromUrl)

    return () => {
      window.removeEventListener(
        "hashchange",
        selectFromUrl
      )
    }
  }, [categories])

  const selected = categories.find(
    (category) => category._id === active
  )

  const products = items.filter(
    (item) => item.categoryId === active
  )

  if (categories.length === 0) {
    return (
      <p className="mt-10 text-muted-foreground">
        Menyen kommer snart.
      </p>
    )
  }

  return (
    <div>
      <nav
        aria-label="Menykategorier"
        className="mt-12 flex flex-wrap gap-3"
      >
        {categories.map((category) => (
          <button
            key={category._id}
            type="button"
            onClick={() => {
              setActive(category._id)

              window.history.replaceState(
                null,
                "",
                `#${category.slug || category._id}`
              )
            }}
            aria-pressed={active === category._id}
            className={`border px-5 py-3 text-sm transition-colors ${
              active === category._id
                ? "bg-[#302820] text-white"
                : "border-[#C6B8A5] hover:bg-[#EDE4D6]"
            }`}
          >
            {category.title}
          </button>
        ))}
      </nav>

      {selected && (
        <section className="mt-12 max-w-3xl">
          <h2 className="font-serif text-4xl">
            {selected.title}
          </h2>

          {selected.description && (
            <p className="mt-3 text-muted-foreground">
              {selected.description}
            </p>
          )}

          <div className="mt-8">
            {products.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Ingen produkter i denne kategorien ennå.
              </p>
            ) : (
              products.map((product) => (
                <div
                  key={product._id}
                  className="flex justify-between gap-6 border-b py-5"
                >
                  <div>
                    <h3 className="font-medium">
                      {product.name}
                    </h3>

                    {product.description && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {product.description}
                      </p>
                    )}
                  </div>

                  {product.price != null && (
                    <span className="whitespace-nowrap">
                      {product.price} kr
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      )}
    </div>
  )
}