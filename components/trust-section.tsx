import { Zap, ShieldCheck, Headphones, BadgeDollarSign } from "lucide-react"
import { benefits, paymentMethods } from "@/lib/store-data"

const icons = [Zap, ShieldCheck, Headphones, BadgeDollarSign]

export function TrustSection() {
  return (
    <section className="border-y border-border/60 bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, i) => {
            const Icon = icons[i]
            return (
              <div
                key={benefit.title}
                className="flex items-start gap-4 rounded-xl border border-border/60 bg-card p-5"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{benefit.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {benefit.text}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Métodos de pago aceptados
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-full border border-border/60 bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
