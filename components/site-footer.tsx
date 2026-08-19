import { Button } from "@/components/ui/button"
import { DISCORD_URL } from "@/lib/store-data"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
            ¿Listo para comprar en <span className="text-primary">BLACK MARKET</span>?
          </h2>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            Únete a nuestro Discord para ver stock en vivo, ofertas y completar
            tu compra con soporte directo.
          </p>
          <Button
            size="lg"
            nativeButton={false}
            render={
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" />
            }
          >
            Ver Discord
          </Button>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>
            <span aria-hidden="true">🖤</span> BLACK MARKET
          </p>
          <p>© {new Date().getFullYear()} Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
