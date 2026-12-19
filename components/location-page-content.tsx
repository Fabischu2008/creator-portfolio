import Link from "next/link"
import { ArrowRight, Check, MapPin } from "lucide-react"
import type { Location } from "@/lib/locations"
import { SITE_URL } from "@/lib/site"
import { SectionLabel } from "@/components/section-label"
import { Reveal } from "@/components/reveal"
import { ServiceCta } from "@/components/service-cta"
import { DeviceMockup, type Screenshot } from "@/components/device-mockup"
import { GOOGLE_RATING, GOOGLE_REVIEWS_URL, Stars } from "@/components/testimonials"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export interface LocationReference {
  desktop: Screenshot
  mobile: Screenshot
  alt: string
  title: string
  text: string
}

interface LocationPageContentProps {
  location: Location
  reference?: LocationReference
}

function buildSchemas(location: Location) {
  const url = `${SITE_URL}/${location.slug}`
  return [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: location.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: location.navLabel, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: location.seoTitle,
      description: location.seoDescription,
      about: { "@id": `${SITE_URL}/#business` },
      inLanguage: "de-DE",
    },
  ]
}

export function LocationPageContent({ location, reference }: LocationPageContentProps) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchemas(location)) }}
      />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <nav aria-label="Brotkrumen" className="text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Startseite
            </Link>{" "}
            / <span className="text-foreground">{location.navLabel}</span>
          </nav>
          <SectionLabel>{location.label}</SectionLabel>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
            {location.h1}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-balance">
            {location.heroSubtitle}
          </p>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Stars className="h-3.5 w-3.5" />
            <span>
              {GOOGLE_RATING.value} bei Google · {GOOGLE_RATING.count} Bewertungen
            </span>
          </a>
          <div className="space-y-4 pt-2">
            {location.intro.map((paragraph) => (
              <p key={paragraph} className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/#fragebogen"
              className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-6 h-11 font-medium hover:opacity-90 transition-opacity"
            >
              Kostenlosen 60-Sek-Check starten
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/#ergebnisse"
              className="inline-flex items-center justify-center rounded-md border border-border px-6 h-11 font-medium hover:bg-secondary transition-colors"
            >
              Ergebnisse ansehen
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 border-y border-border/60">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="space-y-4 mb-12">
              <SectionLabel>Leistungen</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
                {location.servicesTitle}
              </h2>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-4">
            {location.services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 70}>
                <Link
                  href={`/leistungen/${service.slug}`}
                  className="group h-full flex flex-col rounded-xl border border-border bg-background/60 backdrop-blur-sm p-6 transition-all hover:border-foreground"
                >
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed flex-1">{service.text}</p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium">
                    Mehr erfahren
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {reference && (
        <section className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Reveal>
              <div className="space-y-4 mb-10">
                <SectionLabel>Referenz aus der Region</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{reference.title}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{reference.text}</p>
              </div>
            </Reveal>
            <Reveal>
              <DeviceMockup desktop={reference.desktop} mobile={reference.mobile} alt={reference.alt} />
            </Reveal>
          </div>
        </section>
      )}

      <section className="py-24 px-4 sm:px-6 lg:px-8 border-y border-border/60">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="space-y-4 mb-12">
              <SectionLabel>Warum mit mir</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
                {location.whyTitle}
              </h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-4">
            {location.why.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <div className="h-full rounded-xl border border-border bg-background/60 backdrop-blur-sm p-6 space-y-3">
                  <div className="h-8 w-8 rounded-full bg-foreground text-background flex items-center justify-center">
                    <Check className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="space-y-4 mb-8">
              <SectionLabel>Einzugsgebiet</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
                {location.areaTitle}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{location.areaText}</p>
            </div>
          </Reveal>
          <Reveal>
            <ul className="flex flex-wrap gap-2">
              {location.areas.map((area) => (
                <li
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-3.5 py-1.5 text-sm"
                >
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-border/60">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="space-y-4 mb-10">
              <SectionLabel>Häufige Fragen</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Gut zu wissen.</h2>
            </div>
          </Reveal>
          <Reveal>
            <Accordion type="single" collapsible className="space-y-2">
              {location.faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className="border border-border rounded-lg px-4 bg-background/60 backdrop-blur-sm"
                >
                  <AccordionTrigger className="text-left font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <ServiceCta title={location.ctaTitle} text={location.ctaText} serviceTitle={location.navLabel} />
    </>
  )
}
