import { Star } from "lucide-react"
import { SectionLabel } from "@/components/section-label"
import { Reveal } from "@/components/reveal"

/** Google-Unternehmensprofil von Schuck Digital (alle Bewertungen). */
export const GOOGLE_REVIEWS_URL = "https://maps.google.com/?cid=11998313767660059744"
export const GOOGLE_RATING = { value: "5,0", count: 5 }

interface Testimonial {
  name: string
  text: string
}

// Wörtlich aus den Google-Rezensionen übernommen.
const testimonials: Testimonial[] = [
  {
    name: "Bewusst Glücklich",
    text: "Ich kann die Zusammenarbeit mit Fabian nur empfehlen - er ist sehr engagiert und treibt Projekte stets voran, sodass innerhalb von kürzester Zeit erste Ergebnisse sichtbar sind.",
  },
  {
    name: "Daniel Stenger",
    text: "Fabian betreut Instagram und Facebook sowie Google ads super zuverlässig, mit hoher Qualität und stetig steigender Effizienz und Effektivität. Danke dir. 💪",
  },
  {
    name: "Robin Dill",
    text: "Sehr nette Beratung und wirklich sehr kompetent. Sehr zu empfehlen und für einen effizienten Online Auftritt eine super professionelle und kostengünstige Anlaufstelle.",
  },
  {
    name: "Robert Krahl",
    text: "Starke Designvorschläge bereits in der Planungsphase und die Umsetzung der Projekt ICE-mäßig",
  },
]

export function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-amber-500" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-current`} />
      ))}
    </span>
  )
}

export function Testimonials() {
  return (
    <section id="stimmen" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="space-y-4 max-w-3xl mb-12">
            <SectionLabel>Kundenstimmen</SectionLabel>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-balance">
              Was Kunden sagen.
            </h2>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Stars />
              <span>
                <strong className="text-foreground">{GOOGLE_RATING.value}</strong> bei Google ·{" "}
                {GOOGLE_RATING.count} Bewertungen
              </span>
            </a>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.map((t, index) => (
            <Reveal key={t.name} delay={index * 80}>
              <figure className="h-full rounded-xl border border-border bg-background/70 backdrop-blur-md p-6 shadow-sm flex flex-col gap-4">
                <Stars />
                <blockquote className="text-lg leading-relaxed flex-1">„{t.text}“</blockquote>
                <figcaption className="flex items-center justify-between text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{t.name}</span>
                  <span>Google-Rezension</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block text-sm font-medium underline underline-offset-4 hover:text-muted-foreground"
          >
            Alle Bewertungen auf Google ansehen
          </a>
        </Reveal>
      </div>
    </section>
  )
}
