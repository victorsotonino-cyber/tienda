"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PurchaseModal } from "@/components/purchase-modal"
import {
  categories,
  products,
  formatPrice,
  type CategoryId,
  type Product,
} from "@/lib/store-data"
import { cn } from "@/lib/utils"

export function StoreShowcase() {
  const [active, setActive] = useState<CategoryId>("robux")
  const [selected, setSelected] = useState<Product | null>(null)

  const activeCategory = categories.find((c) => c.id === active)!
  const visibleProducts = products.filter((p) => p.category === active)

  return (
    <>
      {/* Categorias */}
      <section id="categorias" className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-12 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            Explora
          </p>
          <h2 className="mt-2 text-balance font-serif text-3xl font-semibold sm:text-4xl">
            Categorías de productos
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActive(cat.id)
                document
                  .getElementById("productos")
                  ?.scrollIntoView({ behavior: "smooth" })
              }}
              className={cn(
                "group relative overflow-hidden rounded-xl border border-border/60 bg-card text-left transition-all hover:border-primary/60",
                active === cat.id && "border-primary ring-1 ring-primary/50",
              )}
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={cat.image || "/placeholder.svg"}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg font-semibold">{cat.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {cat.tagline}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Productos */}
      <section id="productos" className="mx-auto max-w-6xl px-4 pb-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-primary">
              {activeCategory.tagline}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              {activeCategory.name}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                size="sm"
                variant={active === cat.id ? "default" : "secondary"}
                onClick={() => setActive(cat.id)}
              >
                {cat.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card transition-colors hover:border-primary/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-lg font-semibold">
                  {product.name}
                </h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-xl font-semibold text-primary">
                    {formatPrice(product.price)}
                  </span>
                  <Button size="sm" onClick={() => setSelected(product)}>
                    Comprar
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PurchaseModal product={selected} onClose={() => setSelected(null)} />
    </>
  )
}
