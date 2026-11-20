
import Link from "next/link"
import { getMaceMenu } from "@/lib/sanity"
import MenuSelector from "@/components/menu-selector"

export const metadata = {
  title: "Meny | MACÉ CAFE",
  description: "Utforsk menyen hos MACÉ CAFE i Molde.",
}

export default async function MenuPage() {
  const { categories, items } = await getMaceMenu()

  return (
    <main>
      <header className="site-header">
        <Link href="/" className="wordmark">
          MACÉ<span>CAFE</span>
        </Link>

        <nav className="desktop-nav" aria-label="Hovedmeny">
          <Link href="/meny" aria-current="page">
            Meny
          </Link>
          <Link href="/#om-oss">Om oss</Link>
          <Link href="/#besok">Besøk oss</Link>
        </nav>
      </header>

      <section className="menu-section">
        <div className="section-wrap py-20">
          <p className="eyebrow olive">
            MACÉ CAFE
          </p>

          <h1 className="mt-5 font-serif text-6xl">
            Menyen vår
          </h1>

          <p className="mt-5 text-muted-foreground">
            Mat, drikke og noe søtt.
          </p>

          <nav
            aria-label="Menykategorier"
            className="mt-12 flex flex-wrap gap-6 border-b pb-5"
          >
            {categories.map((category) => (
              <a
                key={category._id}
                href={`#${category.slug || category._id}`}
                className="text-link"
              >
                {category.title}
              </a>
            ))}
          </nav>

          {categories.map((category) => {
            const products = items.filter(
              (item) => item.categoryId === category._id
            )

            return (
              <section
                key={category._id}
                id={category.slug || category._id}
                className="scroll-mt-28 py-12"
              >
                <h2 className="font-serif text-4xl">
                  {category.title}
                </h2>

                {category.description && (
                  <p className="mt-3 text-muted-foreground">
                    {category.description}
                  </p>
                )}

                <div className="mt-8 max-w-2xl">
                  {products.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      Ingen produkter lagt inn ennå.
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
            )
          })}
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/" className="wordmark footer-wordmark">
          MACÉ<span>CAFE</span>
        </Link>
        <p>Vel bekomme!</p>
      </footer>
    </main>
  )
}
