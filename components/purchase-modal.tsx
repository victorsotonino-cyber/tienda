"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Check, Copy, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DISCORD_URL, formatPrice, type Product } from "@/lib/store-data"

export function PurchaseModal({
  product,
  onClose,
}: {
  product: Product | null
  onClose: () => void
}) {
  const [copied, setCopied] = useState(false)

  const message = product
    ? `Hola! Quiero comprar en BLACK MARKET:\n- Producto: ${product.name}\n- Precio: ${formatPrice(product.price)}`
    : ""

  useEffect(() => {
    setCopied(false)
  }, [product])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
    }
    if (product) {
      document.addEventListener("keydown", onKey)
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [product, onClose])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  if (!product) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Comprar ${product.name}`}
    >
      <button
        type="button"
        aria-label="Cerrar"
        onClick={onClose}
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
        <button
          type="button"
          aria-label="Cerrar ventana"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 rounded-full bg-background/60 p-1.5 text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="size-4" />
        </button>

        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
              {product.badge}
            </span>
          )}
        </div>

        <div className="p-6">
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            Estás comprando
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold">
            {product.name}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-4 flex items-center justify-between rounded-lg border border-border/60 bg-secondary/40 px-4 py-3">
            <span className="text-sm text-muted-foreground">Precio</span>
            <span className="text-2xl font-semibold text-primary">
              {formatPrice(product.price)}
            </span>
          </div>

          <div className="mt-4 rounded-lg border border-border/60 bg-background/40 p-3">
            <p className="text-xs text-muted-foreground">
              Mensaje para enviar en Discord:
            </p>
            <p className="mt-1 whitespace-pre-line text-sm text-foreground/90">
              {message}
            </p>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={handleCopy}
              className="mt-3 w-full gap-2"
            >
              {copied ? (
                <>
                  <Check className="size-4" /> Copiado
                </>
              ) : (
                <>
                  <Copy className="size-4" /> Copiar mensaje
                </>
              )}
            </Button>
          </div>

          <Button
            size="lg"
            nativeButton={false}
            className="mt-4 w-full"
            render={
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" />
            }
          >
            Continuar en Discord
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Completa tu compra con un admin en nuestro Discord.
          </p>
        </div>
      </div>
    </div>
  )
}
