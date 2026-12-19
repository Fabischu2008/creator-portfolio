import { LocationPage, locationMetadata } from "@/components/location-page"
import { getLocationBySlug } from "@/lib/locations"

const location = getLocationBySlug("online-marketing-rheinland-pfalz")!

export const metadata = locationMetadata(location)

export default function Page() {
  return (
    <LocationPage
      location={location}
      reference={{
        desktop: { src: "/projekte/velutis-desktop.jpg", width: 1024, height: 576 },
        mobile: { src: "/projekte/velutis-mobile.jpg", width: 572, height: 1024 },
        alt: "Website von Velutis SHK auf Desktop und Smartphone",
        title: "Velutis SHK",
        text: "Website für einen regionalen SHK-Fachbetrieb mit Fokus auf Wärmepumpen — mit Heizplaner, Förderinfos und direktem Weg zur kostenlosen Beratung.",
      }}
    />
  )
}
