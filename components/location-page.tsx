import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SiteBackground } from "@/components/site-background"
import { ScrollProgress } from "@/components/scroll-progress"
import { LocationPageContent, type LocationReference } from "@/components/location-page-content"
import type { Location } from "@/lib/locations"

export function locationMetadata(location: Location): Metadata {
  // Markenzusatz nur, wenn der Titel dann nicht von Google abgeschnitten wird (~60 Zeichen).
  const withBrand = `${location.seoTitle} | Schuck Digital`
  const title = withBrand.length <= 62 ? withBrand : location.seoTitle
  const url = `/${location.slug}`
  return {
    title,
    description: location.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: location.seoDescription,
      url,
      siteName: "Schuck Digital",
      locale: "de_DE",
      type: "website",
      images: [{ url: "/og-square.png", width: 1024, height: 1024, alt: "Schuck Digital" }],
    },
    twitter: { card: "summary_large_image", title, description: location.seoDescription },
  }
}

export function LocationPage({
  location,
  reference,
}: {
  location: Location
  reference?: LocationReference
}) {
  return (
    <>
      <SiteBackground />
      <ScrollProgress />
      <main className="relative z-0 min-h-screen">
        <Header />
        <LocationPageContent location={location} reference={reference} />
        <Footer />
      </main>
    </>
  )
}
