/**
 * Standortseiten für die lokale Suche. Jede Seite hat eigene Texte, damit Google
 * sie nicht als Doppelung wertet — neue Orte nur mit echtem, eigenem Inhalt anlegen.
 */

export interface LocationFaq {
  question: string
  answer: string
}

export interface LocationServiceTeaser {
  slug: string
  title: string
  text: string
}

export interface Location {
  slug: string
  /** Kurzname für Footer und interne Links. */
  navLabel: string
  seoTitle: string
  seoDescription: string
  label: string
  h1: string
  heroSubtitle: string
  intro: string[]
  servicesTitle: string
  services: LocationServiceTeaser[]
  areaTitle: string
  areaText: string
  areas: string[]
  whyTitle: string
  why: { title: string; text: string }[]
  faqs: LocationFaq[]
  ctaTitle: string
  ctaText: string
}

export const locations: Location[] = [
  {
    slug: "webdesign-kaiserslautern",
    navLabel: "Webdesign Kaiserslautern",
    seoTitle: "Webdesign Kaiserslautern – Websites, die verkaufen",
    seoDescription:
      "Webdesigner in Kaiserslautern: Websites, Landingpages, Google Ads & lokales SEO für Unternehmen aus der Region. Persönlich betreut, 5,0 ★ bei Google.",
    label: "Webdesign · Kaiserslautern",
    h1: "Webdesign & Online-Marketing in Kaiserslautern",
    heroSubtitle:
      "Websites und Werbung, die in der Region Kunden bringen — von Fabian Schuck aus Lohnsfeld, direkt bei Kaiserslautern.",
    intro: [
      "Wer in Kaiserslautern einen Handwerker, einen Trainer oder einen Dienstleister sucht, sucht bei Google — und entscheidet sich meist für einen der ersten Treffer. Genau dort muss dein Unternehmen auftauchen: mit einem gepflegten Google-Profil, einer Website, die in Sekunden überzeugt, und einem klaren Weg zur Anfrage.",
      "Ich baue dir genau das. Keine Agentur mit wechselnden Ansprechpartnern, sondern ein persönlicher Ansprechpartner aus der Region, der Website, Werbung und Sichtbarkeit zusammendenkt.",
    ],
    servicesTitle: "Was ich für Unternehmen in Kaiserslautern mache",
    services: [
      {
        slug: "websites-landingpages",
        title: "Webdesign & Landingpages",
        text: "Schnelle, mobile Websites, die zeigen, warum man gerade dich anrufen sollte — und es so einfach wie möglich machen.",
      },
      {
        slug: "meta-google-ads",
        title: "Google Ads für die Region",
        text: "Anzeigen genau für die Menschen im Umkreis, die jetzt nach deiner Leistung suchen. Kein Streuverlust außerhalb deines Einzugsgebiets.",
      },
      {
        slug: "seo",
        title: "Lokales SEO",
        text: "Google-Unternehmensprofil, saubere Technik und Inhalte, damit du bei „… Kaiserslautern“ ohne Klickkosten gefunden wirst.",
      },
      {
        slug: "social-media",
        title: "Social Media",
        text: "Instagram und Facebook, die zeigen, wer hinter deinem Betrieb steckt — regelmäßig, ohne dass du selbst posten musst.",
      },
    ],
    areaTitle: "Für Unternehmen in Kaiserslautern und Umgebung",
    areaText:
      "Mein Sitz ist in Lohnsfeld im Donnersbergkreis, nur wenige Kilometer von Kaiserslautern. Ich arbeite mit Unternehmen aus der Stadt und dem Landkreis Kaiserslautern sowie der ganzen Westpfalz, unter anderem aus:",
    areas: [
      "Kaiserslautern",
      "Landstuhl",
      "Ramstein-Miesenbach",
      "Otterberg",
      "Enkenbach-Alsenborn",
      "Weilerbach",
      "Winnweiler",
      "Rockenhausen",
      "Kusel",
      "Pirmasens",
    ],
    whyTitle: "Warum ein Webdesigner aus der Region?",
    why: [
      {
        title: "Ein Ansprechpartner",
        text: "Du sprichst immer direkt mit mir — per Telefon, WhatsApp oder E-Mail. Kein Projektmanager dazwischen.",
      },
      {
        title: "Ich kenne den Markt",
        text: "Ich weiß, wonach Kunden in Kaiserslautern und der Westpfalz suchen, und richte Website und Anzeigen genau darauf aus.",
      },
      {
        title: "Messbar statt hübsch",
        text: "Jede Website bekommt Tracking. Du siehst, wie viele Anfragen über Google, Website und Anzeigen reinkommen.",
      },
    ],
    faqs: [
      {
        question: "Was kostet eine Website in Kaiserslautern?",
        answer:
          "Das hängt vom Umfang ab. Einfache Landingpages starten bei mir ab ca. 800 €, professionelle Websites ab ca. 1.500 €. Im kostenlosen 60-Sekunden-Check klären wir deinen Bedarf, danach bekommst du einen realistischen Rahmen.",
      },
      {
        question: "Wie werde ich bei Google in Kaiserslautern gefunden?",
        answer:
          "Über drei Hebel: ein vollständiges Google-Unternehmensprofil mit echten Bewertungen, eine schnelle Website mit klaren lokalen Inhalten und — wenn es schneller gehen soll — Google Ads, die nur im Umkreis ausgespielt werden. Ich kümmere mich um alle drei.",
      },
      {
        question: "Wie schnell ist meine Website online?",
        answer:
          "Landingpages sind oft in 1–2 Wochen live, größere Websites in 3–6 Wochen. Google-Ads-Kampagnen können innerhalb weniger Tage starten.",
      },
      {
        question: "Arbeitest du nur mit Unternehmen aus Kaiserslautern?",
        answer:
          "Nein. Der Schwerpunkt liegt auf Kaiserslautern und der Pfalz, ich betreue aber Kunden in ganz Rheinland-Pfalz und darüber hinaus. Die Zusammenarbeit läuft größtenteils online — schnell und unkompliziert.",
      },
    ],
    ctaTitle: "Mehr Anfragen aus Kaiserslautern?",
    ctaText:
      "Im kostenlosen Check schaue ich mir deinen Auftritt an und zeige dir, wo du in der Region am meisten Kunden verlierst.",
  },
  {
    slug: "online-marketing-rheinland-pfalz",
    navLabel: "Online-Marketing Rheinland-Pfalz",
    seoTitle: "Online-Marketing & Webdesign Rheinland-Pfalz",
    seoDescription:
      "Websites, Google Ads, Social Media und SEO für Unternehmen in Rheinland-Pfalz — von Mainz bis Pirmasens. Persönlich betreut aus der Pfalz, 5,0 ★ bei Google.",
    label: "Online-Marketing · Rheinland-Pfalz",
    h1: "Online-Marketing & Webdesign für Rheinland-Pfalz",
    heroSubtitle:
      "Mehr Anfragen für Unternehmen zwischen Mainz, Trier und der Südpfalz — mit Website, Anzeigen und Sichtbarkeit aus einer Hand.",
    intro: [
      "Rheinland-Pfalz lebt vom Mittelstand: Handwerksbetriebe, Fachhändler, Praxen und Dienstleister, die in ihrer Region einen guten Ruf haben — online aber oft kaum stattfinden. Dabei beginnt fast jede Kaufentscheidung heute mit einer Suche bei Google oder einem Blick auf Instagram.",
      "Ich sorge dafür, dass dein Unternehmen dort überzeugt. Mit einer Website, die verkauft, und Kampagnen, die genau in deinem Einzugsgebiet ausgespielt werden — egal, ob du in der Pfalz, in Rheinhessen oder an der Mosel sitzt.",
    ],
    servicesTitle: "Leistungen für Unternehmen in Rheinland-Pfalz",
    services: [
      {
        slug: "websites-landingpages",
        title: "Websites, die Anfragen bringen",
        text: "Conversion-optimiert, schnell und auf Handys ausgelegt — damit aus Besuchern Kunden werden.",
      },
      {
        slug: "meta-google-ads",
        title: "Google & Meta Ads mit Standort-Targeting",
        text: "Kampagnen, die nur dort laufen, wo deine Kunden sind — vom einzelnen Ort bis zu ganz Rheinland-Pfalz.",
      },
      {
        slug: "seo",
        title: "SEO für deine Region",
        text: "Sichtbar bei Suchen wie „Leistung + Stadt“ — nachhaltig und ohne Klickkosten.",
      },
      {
        slug: "kundengewinnung",
        title: "Kundengewinnung als System",
        text: "Website, Anzeigen und Nachfassen greifen ineinander, damit Anfragen planbar statt zufällig kommen.",
      },
    ],
    areaTitle: "Unterwegs in ganz Rheinland-Pfalz",
    areaText:
      "Mein Sitz ist bei Kaiserslautern, die Zusammenarbeit läuft größtenteils online. Ich betreue Unternehmen aus ganz Rheinland-Pfalz, zum Beispiel aus:",
    areas: [
      "Kaiserslautern",
      "Mainz",
      "Ludwigshafen",
      "Koblenz",
      "Trier",
      "Worms",
      "Neustadt an der Weinstraße",
      "Landau",
      "Pirmasens",
      "Zweibrücken",
      "Bad Kreuznach",
      "Speyer",
    ],
    whyTitle: "So läuft die Zusammenarbeit",
    why: [
      {
        title: "Kostenloser Check",
        text: "In 60 Sekunden beschreibst du, was du brauchst. Ich melde mich persönlich mit einer ehrlichen Einschätzung.",
      },
      {
        title: "Klarer Plan",
        text: "Du bekommst einen konkreten Vorschlag mit Umfang, Zeitplan und Preis — ohne Kleingedrucktes.",
      },
      {
        title: "Umsetzung & Zahlen",
        text: "Ich setze um, du gibst Feedback. Nach dem Start siehst du, wie viele Anfragen tatsächlich reinkommen.",
      },
    ],
    faqs: [
      {
        question: "Betreust du Unternehmen in ganz Rheinland-Pfalz?",
        answer:
          "Ja. Mein Sitz ist bei Kaiserslautern, die Zusammenarbeit läuft aber größtenteils per Telefon, Video-Call und WhatsApp — egal, ob du in Mainz, Trier oder Pirmasens bist.",
      },
      {
        question: "Kann ich Google Ads nur in meiner Region schalten?",
        answer:
          "Ja. Google und Meta lassen sich auf einzelne Orte, Postleitzahlen oder einen Umkreis begrenzen. So zahlst du nur für Klicks von Menschen, die du auch tatsächlich bedienen kannst.",
      },
      {
        question: "Was kostet Online-Marketing für ein kleines Unternehmen?",
        answer:
          "Websites starten ab ca. 1.500 €, Landingpages ab ca. 800 €. Für Werbung legst du dein Anzeigenbudget selbst fest; dazu kommt die Betreuung. Im kostenlosen Check bekommst du einen realistischen Rahmen.",
      },
      {
        question: "Lohnt sich SEO oder lieber Google Ads?",
        answer:
          "Google Ads bringen sofort Anfragen, SEO wirkt langfristig ohne Klickkosten. Für die meisten regionalen Unternehmen ist die Kombination am stärksten: Ads für den schnellen Start, SEO für die nächsten Jahre.",
      },
    ],
    ctaTitle: "Dein Unternehmen in Rheinland-Pfalz sichtbar machen?",
    ctaText:
      "Starte mit dem kostenlosen 60-Sekunden-Check — ich melde mich persönlich mit einer ehrlichen Einschätzung.",
  },
]

export function getLocationBySlug(slug: string) {
  return locations.find((location) => location.slug === slug)
}
