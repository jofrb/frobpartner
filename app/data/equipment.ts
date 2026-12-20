export interface EquipmentItem {
  name: string;
  description: string;
  useCases: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  tentative?: boolean;
}

export const equipment: EquipmentItem[] = [
  {
    name: "Kubota grävmaskin (2 ton)",
    description:
      "Kompakt 2-tonsgrävare som levereras på eget boggisläp (80 km/h) — smidig att få in på trånga tomter och villafastigheter. Passar utmärkt för mindre mark- och schaktarbeten. Maskinen levereras med tre skoptyper: grävskopa, planeringsskopa och smalkopa.",
    useCases: [
      "Schaktning & markarbeten",
      "Dränering",
      "Trädgårdsarbete",
      "Grundläggning",
    ],
    image: {
      src: "/images/utrustning/gravmaskin.jpg",
      alt: "Kubota 2-tons grävmaskin lastad på boggisläp med skopor",
      width: 960,
      height: 900,
    },
  },
  {
    name: "Padda (markvibrator)",
    description:
      "Kompaktvibrator för att packa grus, sand och asfalt. Perfekt inför plattsättning, uppfartsvägar och markarbeten.",
    useCases: [
      "Packning av grus & sand",
      "Inför plattsättning",
      "Uppfartsvägar",
      "Asfaltarbeten",
    ],
    image: {
      src: "/images/utrustning/padda.jpg",
      alt: "Dynapac markvibrator (padda)",
      width: 547,
      height: 365,
    },
  },
  {
    name: "Byggställning",
    description:
      "Modulär rullställning i aluminium som passar för fasadarbete, målning, takarbete och liknande jobb. Upp till 8 meters arbetshöjd. På den 135 cm djupa ställningen rymmer du dubbla platformar på varje nivå",
    useCases: [
      "Fasadrenovering",
      "Målning & puts",
      "Takarbeten",
      "Fönsterbyte",
    ],
    image: {
      src: "/images/utrustning/byggstallning.jpg",
      alt: "Modulär rullställning i aluminium med dubbla plattformar, räcken och stödben",
      width: 960,
      height: 960,
    },
  },
  {
    name: "Släp",
    description:
      "Stort släp med kåpa — fungerar bra för skotertransport och flyttningar. Kåpan skyddar lasten från väder och vind. Flakmått: 220 x 400 cm. Lastvikt 800 kg, Totalvikt: 1250 kg, Dras på B-kort med de flesta bilar",
    useCases: ["Maskintransport", "Tung utrustning", "Verktyg & material"],
    image: {
      src: "/images/utrustning/slap.jpg",
      alt: "Stort släp med kåpa",
      width: 512,
      height: 384,
    },
    tentative: true,
  },
  {
    name: "Bast bastutält",
    description:
      "Vedeldat bastutält som du enkelt tar med till sjön, stugan eller fjället — snabbt att sätta upp och håller värmen riktigt bra även under kalla vinterdagar i Norrbotten. Perfekt för kompisgänget, familjehelgen eller ett skönt vinterbad. Levereras med totalt 4 bänkar (2 singel och 1 kombinerad) så att hela sällskapet får gott om plats.",
    useCases: [
      "Svensexa & möhippa",
      "Vinterbad & isvak",
      "Stughelg",
      "Fiske- & skoterturer",
    ],
    image: {
      src: "/images/utrustning/bastutalt.jpg",
      alt: "Bast vedeldat bastutält med skorsten",
      width: 960,
      height: 720,
    },
    tentative: true,
  },
];
