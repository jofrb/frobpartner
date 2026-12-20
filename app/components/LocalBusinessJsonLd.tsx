import { equipment } from "../data/equipment";

const SITE_URL = "https://frobpartner.se";

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Fröb Partner",
  legalName: "Fröb Partner AB",
  taxID: "559570-0799",
  url: SITE_URL,
  description:
    "Uthyrning av grävmaskin, markvibrator, byggställning, släp och bastutält i Norrbotten.",
  telephone: "+46706296294",
  email: "emanuel@frob.se",
  logo: `${SITE_URL}/brand/lockup-dark-ink.svg`,
  image: `${SITE_URL}/images/utrustning/gravmaskin.jpg`,
  currenciesAccepted: "SEK",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Luleå",
    addressRegion: "Norrbotten",
    addressCountry: "SE",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Norrbotten",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+46706296294",
    email: "emanuel@frob.se",
    contactType: "customer service",
    areaServed: "SE",
    availableLanguage: ["sv"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Utrustning att hyra",
    itemListElement: equipment.map((item) => ({
      "@type": "Offer",
      url: `${SITE_URL}/utrustning`,
      itemOffered: {
        "@type": "Service",
        name: item.name,
        description: item.description,
        image: `${SITE_URL}${item.image.src}`,
      },
    })),
  },
};

export default function LocalBusinessJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
