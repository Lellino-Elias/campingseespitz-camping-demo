import type { CampsiteConfig } from "../types";

const IMG = "/campsites/campingseespitz";

const campingseespitz: CampsiteConfig = {
  name: "Camping Seespitz",
  shortName: "Seespitz",
  slug: "campingseespitz",
  ort: "Walchsee",
  region: "Tirol",
  brandKind: "Camping am Walchsee",
  see: "Walchsee",
  regionLong: "Kaiserwinkl · Tirol · Österreich",

  heroVariant: "center",

  claim: "Sonnencamping mit eigenem Strand am Walchsee",
  claimEmphasis: "eigenem Strand",
  emailDetail: "eure eigene Wasserskischule direkt am Walchsee",
  intro:
    "Direkt am türkisen Walchsee, ruhig gelegen und doch nur fünf Gehminuten vom Dorf: eigener Badestrand mit Steg, eine Zeltwiese am Wasser und ebene Stellplätze mit Strom — Sonnencamping für die ganze Familie.",

  logo: { src: `${IMG}/logo-3d419f3b2b.png`, alt: "Camping Seespitz Logo" },

  statement: {
    text: "Bei uns beginnt der Walchsee mit eigenem Strand gleich hinter deinem Vorzelt.",
    emphasis: "eigenem Strand",
  },

  pillars: [
    {
      title: "Direkt am See baden",
      text: "Der Walchsee erreicht im Sommer bis zu 24 °C — vom eigenen Strand springst du direkt ins klare Wasser.",
      image: { src: `${IMG}/gallery-28bd82f1cf.webp`, alt: "Sprung vom Steg in den Walchsee am Camping Seespitz" },
    },
    {
      title: "Zeltwiese am Ufer",
      text: "Eine eigene Wiese nur für Zelte liegt direkt am Wasser — vom Schlafplatz zum See ist es nur ein Schritt.",
      image: { src: `${IMG}/gallery-bb559f5f2e.webp`, alt: "Zelte auf der Seewiese direkt am Walchsee" },
    },
    {
      title: "Ruhig im Kaiserwinkl",
      text: "Der Platz liegt zurückgezogen am Seeufer statt an der Straße — und doch bist du in fünf Minuten im Dorf.",
      image: { src: `${IMG}/gallery-2b0b391df1.webp`, alt: "Luftbild des Camping Seespitz am Walchsee im Kaiserwinkl" },
    },
  ],

  usps: [
    "Eigener Badestrand mit Steg",
    "Zeltwiese direkt am See",
    "Eigene Wasserskischule",
    "Restaurant am Platz",
    "WLAN gratis",
    "5 Minuten ins Dorf",
  ],

  trust: {
    heading: "Was du am Seespitz nicht überall findest",
    headingEmphasis: "am Seespitz",
    intro:
      "Seit Jahren am ruhigen Seeufer zu Hause: eigener Badestrand mit Steg, eine eigene Wasserskischule und kurze Wege ins Dorf — hier wohnst du direkt am Wasser, nicht an der Durchgangsstraße.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/hero-e18aef7f04.webp`, alt: "Luftaufnahme: Camping Seespitz direkt am sommerlichen Walchsee" },
  },

  camping: {
    heading: "Dein Tag am Seespitz",
    intro:
      "Vom Stellplatz in den See: eigener Badestrand, Zeltwiese am Ufer und kurze Wege — dazu Sanitär mit gratis Warmwasser, WLAN und ein Restaurant direkt am Platz.",
    features: [
      {
        title: "Eigener Badestrand mit Steg",
        text: "Flach angelegtes Ufer mit Steg, Kinderrutsche und Wasserspielen — der Einstieg ist ideal für Familien.",
        image: { src: `${IMG}/kids-634eb572c8.webp`, alt: "Badestrand mit Steg und Wasserrutsche am Walchsee" },
      },
      {
        title: "Stellplätze in Seelage",
        text: "Ebene Plätze mit Stromanschluss, viele in erster Reihe am Wasser — morgens zuerst der Blick auf den See.",
        image: { src: `${IMG}/accommodation-5a8ba6accf.webp`, alt: "Stellplatz mit Zelt direkt am Ufer des Walchsees" },
      },
      {
        title: "Wassertrampolin & Rutsche",
        text: "Im See warten ein großes Wassertrampolin und eine Rutsche — die Kinder kommen den ganzen Tag nicht heraus.",
        image: { src: `${IMG}/kids-b387c084b6.webp`, alt: "Kinder auf dem Wassertrampolin im Walchsee" },
      },
      {
        title: "Kinderspielplatz",
        text: "Direkt am Platz liegt ein Spielplatz mit Rutsche und Klettergerüst — kurze Wege, die Kinder spielen frei.",
        image: { src: `${IMG}/kids-d422e09c52.webp`, alt: "Kinderspielplatz am Camping Seespitz" },
      },
      {
        title: "Spiel & Sport am Platz",
        text: "Tischtennis, eine große Spielwiese und Platz zum Toben — zwischen zwei Sprüngen in den See wird gespielt.",
        image: { src: `${IMG}/gallery-8274fedff3.webp`, alt: "Spielwiese mit Volleyball am Camping Seespitz" },
      },
      {
        title: "Bike & Wanderwege ab Platz",
        text: "Beschilderte Touren starten direkt am Platz — vom gemütlichen Almweg bis zur sportlichen Mountainbike-Runde.",
        image: { src: `${IMG}/activity-6f6821a69c.webp`, alt: "Mountainbiker auf einem Weg über dem Walchsee" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Raus rund um den See",
    intro:
      "Rund um den Walchsee wird es nie langweilig: Wasser, Berge und Greens liegen alle in kurzer Reichweite.",
    items: [
      {
        title: "Fischen am Walchsee",
        text: "Der See ist bekannt für Hecht, Zander und Forelle — mit gültiger Lizenz wird das Ufer zum Angelplatz.",
        image: { src: `${IMG}/gallery-1c8bfc8dc9.webp`, alt: "Angler im Boot auf dem Walchsee" },
      },
      {
        title: "Golf im Kaiserwinkl",
        text: "Ein 9-Loch-Platz liegt in ruhiger Natur, die 18-Loch-Anlage in Kössen ist eine kurze Fahrt entfernt.",
        image: { src: `${IMG}/gallery-5756b2bd90.webp`, alt: "Golfer auf dem Platz im Kaiserwinkl" },
      },
      {
        title: "Almwanderung mit Einkehr",
        text: "Gut markierte Wege führen zu gemütlichen Almhütten — oben warten Brotzeit und ein weiter Blick ins Tal.",
        image: { src: `${IMG}/gallery-b759905de4.webp`, alt: "Einkehr auf einer Alm mit Blick über das Tal am Walchsee" },
      },
    ],
  },

  anreise: {
    heading: "Anfahrt an den Walchsee",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A12 Inntalautobahn bis Kufstein, dann auf der B172 rund 15 Minuten durchs Tal bis Walchsee — der Platz liegt am Seeufer, nicht an der Durchgangsstraße.",
      },
      {
        title: "Mit der Bahn",
        text: "Nächster Bahnhof ist Kufstein mit IC- und Railjet-Halt; von dort bringen dich Bus oder Transfer in rund 20 Minuten an den Walchsee.",
      },
      {
        title: "Mit dem Flugzeug",
        text: "Flughafen Innsbruck in gut einer Stunde, München und Salzburg jeweils rund eineinhalb Stunden entfernt.",
      },
    ],
  },

  galerie: {
    heading: "Sommer wie Winter am Seespitz",
    headingEmphasis: "Winter",
    intro:
      "Langlaufloipen, Rodelhänge und Skitouren liegen rund um den Platz — der Seespitz ist auch im Winter einen Aufenthalt wert.",
    tag: "Sommer & Winter",
    moreCount: 24,
    images: [
      { src: `${IMG}/hero-5478e5a9e7.webp`, alt: "Luftaufnahme des Camping Seespitz im verschneiten Walchsee" },
      { src: `${IMG}/gallery-ce6a7ba7da.webp`, alt: "Langlaufen auf gespurter Loipe vor dem Zahmen Kaiser" },
      { src: `${IMG}/gallery-652729a9df.webp`, alt: "Rodeln im Schnee über dem Walchsee" },
      { src: `${IMG}/gallery-791d1a7fc0.webp`, alt: "Skitour mit Panoramablick im Kaiserwinkl" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz am Walchsee",
    headingEmphasis: "am Walchsee",
    intro:
      "Wähle Zeitraum und Personen — wir melden uns persönlich mit deiner Verfügbarkeit am Walchsee.",
    pricesArePlaceholder: false,
    priceNote: "ab-Preise Nebensaison · 2 Personen inkl. Strom · zzgl. Ortstaxe € 2,60 p. P./Tag",
    highlight: {
      title: "Wenige Schritte zum Wasser",
      text: "Vom Stellplatz zum eigenen Badestrand sind es nur ein paar Meter.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 38, perExtraGuest: 11 },
      { id: "seestellplatz", label: "Seestellplatz", perNight: 58, perExtraGuest: 11 },
      { id: "zelt", label: "Zeltplatz", perNight: 33, perExtraGuest: 11 },
    ],
  },

  kontakt: {
    tel: "+43 5374 5359",
    telHref: "tel:+4353745359",
    mail: "info@campingseespitz.at",
    facebook: "https://www.facebook.com/campingseespitz",
    adresse: "Seespitz 1 · 6344 Walchsee · Tirol",
    coords: { lat: 47.648406, lng: 12.314611 },
  },

  languages: ["DE", "EN", "NL"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Badestrand", href: "#camping" },
    ]},
    { label: "Aktiv", href: "#aktivitaeten" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Anfahrt", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anfahrt", href: "#anreise" },
    ]},
  ],
};

export default campingseespitz;
