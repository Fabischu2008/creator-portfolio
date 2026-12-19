import Link from "next/link"
import { Linkedin, Mail, MessageCircle } from "lucide-react"
import { services } from "@/lib/services"
import { CONTACT_EMAIL, DEFAULT_WHATSAPP_MESSAGE, whatsappUrl } from "@/lib/contact"
import { LEGAL } from "@/lib/legal"
import { GOOGLE_MAPS_URL } from "@/lib/site"
import { locations } from "@/lib/locations"

const NAV_ITEMS = [
  { id: "about", label: "Über mich" },
  { id: "ergebnisse", label: "Ergebnisse" },
  { id: "fragebogen", label: "60-Sek-Check" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Kontakt" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background/60 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Schuck Digital</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Webdesign, Landingpages & Online-Marketing aus Kaiserslautern — conversion-optimiert und
              persönlich betreut.
            </p>
            <address className="not-italic text-sm text-muted-foreground leading-relaxed">
              {LEGAL.businessName}
              <br />
              {LEGAL.street}
              <br />
              {LEGAL.zip} {LEGAL.city} (bei Kaiserslautern)
              <br />
              <a href={`tel:${LEGAL.phone.replace(/\s/g, "")}`} className="hover:text-foreground transition-colors">
                {LEGAL.phone}
              </a>
            </address>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
            >
              Google-Profil · 5,0 ★
            </a>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Leistungen</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/leistungen/${service.slug}`}
                    className="hover:text-foreground transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/google-ads-audit" className="hover:text-foreground transition-colors">
                  Google Ads Audit · 249 €
                </Link>
              </li>
              {locations.map((location) => (
                <li key={location.slug}>
                  <Link href={`/${location.slug}`} className="hover:text-foreground transition-colors">
                    {location.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link href={`/#${item.id}`} className="hover:text-foreground transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Kontakt</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/#fragebogen" className="hover:text-foreground transition-colors">
                  60-Sek-Check starten
                </Link>
              </li>
              <li>
                <a
                  href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  Per WhatsApp schreiben
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-foreground transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
            <div className="flex gap-3 pt-1">
              <a
                href="https://www.linkedin.com/in/fabian-schuck-20a56122b/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary hover:bg-foreground hover:text-background transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary hover:bg-foreground hover:text-background transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="p-2 rounded-lg bg-secondary hover:bg-foreground hover:text-background transition-colors"
                aria-label="E-Mail"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Schuck Digital. Alle Rechte vorbehalten.
          </p>
          <ul className="flex items-center gap-6 text-sm text-muted-foreground">
            <li>
              <Link href="/impressum" className="hover:text-foreground transition-colors">
                Impressum
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="hover:text-foreground transition-colors">
                Datenschutz
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
