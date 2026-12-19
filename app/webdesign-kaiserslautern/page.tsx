import { LocationPage, locationMetadata } from "@/components/location-page"
import { getLocationBySlug } from "@/lib/locations"

const location = getLocationBySlug("webdesign-kaiserslautern")!

export const metadata = locationMetadata(location)

export default function Page() {
  return (
    <LocationPage
      location={location}
      reference={{
        desktop: { src: "/projekte/master-defense-desktop.jpg", width: 1024, height: 539 },
        mobile: { src: "/projekte/master-defense-mobile.jpg", width: 572, height: 1024 },
        alt: "Website von Master Defense Kaiserslautern auf Desktop und Smartphone",
        title: "Master Defense Kaiserslautern",
        text: "Website für Selbstverteidigung und Gewaltprävention aus Kaiserslautern — mit getrennten Wegen für Unternehmen und Privatpersonen, die beide direkt zum Erstgespräch führen.",
      }}
    />
  )
}
