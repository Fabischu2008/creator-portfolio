import { LEGAL } from "@/lib/legal"
import { GOOGLE_MAPS_URL, SITE_URL } from "@/lib/site"
import { services } from "@/lib/services"

/**
 * Strukturierte Daten für Google. Tragen das lokale Signal (Sitz bei Kaiserslautern,
 * Einzugsgebiet Pfalz / Rheinland-Pfalz) passend zu den sichtbaren Texten und Standortseiten.
 */
export function buildBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: LEGAL.businessName,
    url: SITE_URL,
    logo: `${SITE_URL}/apple-icon.png`,
    image: `${SITE_URL}/apple-icon.png`,
    description:
      "Webdesign, Landingpages, Google & Meta Ads, Social Media und SEO aus Kaiserslautern für Unternehmen in Rheinland-Pfalz, die online wachsen wollen.",
    email: LEGAL.email,
    telephone: LEGAL.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: LEGAL.street,
      postalCode: LEGAL.zip,
      addressLocality: LEGAL.city,
      addressCountry: "DE",
    },
    founder: {
      "@type": "Person",
      name: LEGAL.name,
      jobTitle: "Digital Marketing & Webentwicklung",
    },
    // Von der Region nach außen: sichert die lokale Sichtbarkeit jetzt,
    // schließt überregionale Anfragen aber nicht aus.
    areaServed: [
      { "@type": "City", name: "Kaiserslautern" },
      { "@type": "AdministrativeArea", name: "Landkreis Kaiserslautern" },
      { "@type": "AdministrativeArea", name: "Donnersbergkreis" },
      { "@type": "AdministrativeArea", name: "Pfalz" },
      { "@type": "AdministrativeArea", name: "Rheinland-Pfalz" },
      { "@type": "Country", name: "Deutschland" },
    ],
    knowsLanguage: ["de", "en"],
    hasMap: GOOGLE_MAPS_URL,
    priceRange: "€€",
    sameAs: ["https://www.linkedin.com/in/fabian-schuck-20a56122b/", GOOGLE_MAPS_URL],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Leistungen",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
          url: `${SITE_URL}/leistungen/${service.slug}`,
        },
      })),
    },
  }
}
