export const SITE = {
  name: 'Kinesitherapie Kim Christiaens',
  /** Korte merknaam, gebruikt als suffix in <title>-tags (binnen het tekenbudget van 50-60 tekens). */
  brandName: 'The Happy Floor',
  /** Volledige merknaam zoals op het logo: alt-tekst van het logo, og:site_name, schema.org. */
  brandFull: 'The Happy Floor by Kim Christiaens',
  /** Descriptor onder het logo. */
  descriptor: 'Pelvic Health · Hormonen · Bewegen',
  /** Juridische naam voor wettelijke vermeldingen, privacybeleid en copyright. */
  legalName: 'The Happy Floor VOF',
  /** Instagram en domeinnaam behouden bewust "and more"; ze hoeven niet gelijk te zijn aan de merknaam. */
  instagram: '@thehappyfloorandmore',
  instagramUrl: 'https://www.instagram.com/thehappyfloorandmore/',
  website: 'kimchristiaens.be',
  /** Prijsbereik voor schema.org priceRange; moet overeenkomen met de tarieven op Praktische info. */
  priceRange: '€46-€100',
  phone: '+32 498 41 14 41',
  phoneHref: 'tel:+32498411441',
  /** Kim wil liefst geschreven contact: "stuur een bericht" opent WhatsApp, ook op een laptop via WhatsApp Web. */
  whatsappHref: 'https://wa.me/32498411441',
  email: 'info@kimchristiaens.be',
  address: {
    street: 'Bovelingenstraat 387',
    postal: '3870 Heers (Rukkelingen-Loon)',
    full: 'Bovelingenstraat 387, 3870 Heers (Rukkelingen-Loon)',
  },
  coords: {
    lat: 50.7260243,
    lon: 5.2554878,
  },
  /**
   * Praktijklocaties. De eerste is de hoofdpraktijk (zelfde gegevens als address/coords hierboven).
   * Gebruikt op de contactpagina (kaart + tegels), in de footer en in schema.org.
   * `city` per taal: Sint-Truiden heet in het Frans Saint-Trond.
   */
  locations: [
    {
      id: 'heers',
      main: true,
      city: { nl: 'Heers', fr: 'Heers' },
      street: 'Bovelingenstraat 387',
      postalCode: '3870',
      locality: 'Heers',
      lat: 50.7260243,
      lon: 5.2554878,
    },
    {
      id: 'sint-truiden',
      main: false,
      city: { nl: 'Sint-Truiden', fr: 'Saint-Trond' },
      street: 'Sint-Agneshof 10',
      postalCode: '3800',
      locality: 'Sint-Truiden',
      // Sint-Agneshof in het Begijnhof (OpenStreetMap, straatniveau)
      lat: 50.8202761,
      lon: 5.1934209,
    },
  ],
  /**
   * Required for the legal-notice page under Belgian law (WER Boek XII, art. XII.6-XII.7)
   * for any professional/commercial website, and for the RIZIV/INAMI disclosure required
   * of a regulated healthcare profession. Fill in with the real registered values before
   * the legal-notice page can be considered accurate — placeholders are intentionally
   * left empty rather than guessed.
   */
  companyNumber: 'BE 0801.798.436', // KBO/BCE ondernemingsnummer
  rizivNumber: '', // RIZIV/INAMI-nummer — not legally required for the WER Book XII notice, add if/when handy
} as const;

export type Locale = 'nl' | 'fr';
export const LOCALES: Locale[] = ['nl', 'fr'];
export const DEFAULT_LOCALE: Locale = 'nl';
