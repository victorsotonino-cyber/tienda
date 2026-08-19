"use client"

import Image from "next/image"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DISCORD_URL } from "@/lib/store-data"

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.png"
          alt=""
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center sm:py-32">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          Tienda abierta - Entrega inmediata
        </span>

        <h1 className="max-w-3xl text-balance font-serif text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">
          <span aria-hidden="true">🖤</span> BLACK <span className="text-primary">MARKET</span>
        </h1>

        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Robux, cuentas, pases y StreetLife de Roblox al mejor precio. Compra
          elegante, rápida y 100% segura directamente por nuestro Discord.
        </p>

        <div className="mt-6 flex items-center gap-2">
          <div className="flex" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-primary text-primary" />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">4.9/5</span> · +1,200 clientes felices
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" className="min-w-44 gap-2" onClick={() => scrollTo("productos")}>
            Ver productos
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="min-w-44"
            nativeButton={false}
            render={
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" />
            }
          >
            Unirme al Discord
          </Button>
        </div>

        <dl className="mt-16 grid grid-cols-3 gap-8 border-t border-border/60 pt-8 text-center">
          <div>
            <dt className="text-2xl font-semibold text-primary sm:text-3xl">24/7</dt>
            <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">Soporte activo</dd>
          </div>
          <div>
            <dt className="text-2xl font-semibold text-primary sm:text-3xl">+5k</dt>
            <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">Entregas hechas</dd>
          </div>
          <div>
            <dt className="text-2xl font-semibold text-primary sm:text-3xl">100%</dt>
            <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">Seguro</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
