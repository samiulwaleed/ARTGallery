// Artwork, collections, and simple site data used across pages.
// Prices use PKR as primary currency; USD is approximate for display only.

const ARTIST = {
  name: "Your Name",
  currency: "PKR",
  currencySymbol: "₨",
};

const collections = [
  {
    id: "moonlight-memory",
    title: "Moonlight Memory",
    slug: "moonlight-memory",
    description:
      "A series of quiet, cinematic nights—trees, city lights, and reflective streets painted in deep blues and soft neutrals.",
    heroImage:
      "https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=1200",
    isFeatured: true,
  },
  {
    id: "city-after-rain",
    title: "City After Rain",
    slug: "city-after-rain",
    description:
      "Impressionist city scenes after rainfall—wet pavements reflecting neon, blurred headlights, and quiet crowds.",
    heroImage:
      "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=1200",
    isFeatured: true,
  },
  {
    id: "quiet-orbits",
    title: "Quiet Orbits",
    slug: "quiet-orbits",
    description:
      "Minimalist, planet-like forms in muted earth tones, focused on balance, orbit, and negative space.",
    heroImage:
      "https://images.pexels.com/photos/6238030/pexels-photo-6238030.jpeg?auto=compress&cs=tinysrgb&w=1200",
    isFeatured: false,
  },
];

const artworks = [
  {
    id: "moonlit-forest-original",
    title: "Moonlit Forest",
    slug: "moonlit-forest",
    type: "original",
    medium: "Acrylic on canvas",
    year: 2025,
    dimensionsIn: '24 x 30 in',
    dimensionsCm: "61 x 76 cm",
    pricePkr: 180000,
    priceUsdApprox: 650,
    availability: "available",
    description:
      "Moonlit Forest captures the moment when a night walk turns cinematic—branches silhouetted against a deep indigo sky and a single path of light leading you forward. Painted in archival acrylics on gallery-wrapped canvas, sealed with UV-protective varnish and wired, ready to hang.",
    images: [
      {
        src: "https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=1600",
        alt: "Deep blue acrylic painting of a moonlit forest path with silhouetted trees.",
        isPrimary: true,
      },
    ],
    edition: {
      isLimited: true,
      editionSize: 25,
      editionNote: "Limited edition prints also available separately.",
      signed: true,
      coaIncluded: true,
    },
    sku: "ORIG-MOONLIT-FOREST",
    variants: [
      {
        id: "moonlit-forest-original-1",
        type: "original",
        sizeLabel: "Original 24 x 30 in",
        dimensionsIn: "24 x 30 in",
        dimensionsCm: "61 x 76 cm",
        finish: "Varnished canvas",
        frameOption: "Unframed",
        pricePkr: 180000,
        compareAtPricePkr: null,
        inventoryQuantity: 1,
        availability: "available",
      },
    ],
    tags: ["forest", "blue", "night", "painting", "acrylic"],
    collectionSlug: "moonlight-memory",
    shippingClass: "original_framed",
    featured: true,
    metaTitle: "Moonlit Forest – Original Acrylic Painting",
    metaDescription:
      "Moonlit Forest is a 24x30 in acrylic painting capturing a midnight walk through a luminous forest. Original artwork on canvas, ready to hang, ships worldwide.",
  },
  {
    id: "moonlit-forest-print",
    title: "Moonlit Forest – Limited Edition Print",
    slug: "moonlit-forest-print",
    type: "print",
    medium: "Giclée print on archival cotton rag",
    year: 2025,
    dimensionsIn: "16 x 20 in",
    dimensionsCm: "40.6 x 50.8 cm",
    pricePkr: 56000,
    priceUsdApprox: 200,
    availability: "available",
    description:
      "Limited edition giclée print on museum-grade cotton rag paper, faithfully capturing the deep blues and subtle light of the original Moonlit Forest painting.",
    images: [
      {
        src: "https://images.pexels.com/photos/102127/pexels-photo-102127.jpeg?auto=compress&cs=tinysrgb&w=1600",
        alt: "Fine art print of a moonlit forest painting framed on a living room wall.",
        isPrimary: true,
      },
    ],
    edition: {
      isLimited: true,
      editionSize: 25,
      editionNote: "Individually numbered, hand-signed, and accompanied by a certificate of authenticity.",
      signed: true,
      coaIncluded: true,
    },
    sku: "PRINT-MOONLIT-FOREST",
    variants: [
      {
        id: "moonlit-forest-print-16x20-unframed",
        type: "print",
        sizeLabel: "16 x 20 in – Unframed",
        dimensionsIn: "16 x 20 in",
        dimensionsCm: "40.6 x 50.8 cm",
        finish: "Matte cotton rag",
        frameOption: "Unframed",
        pricePkr: 56000,
        compareAtPricePkr: null,
        inventoryQuantity: 18,
        availability: "available",
      },
      {
        id: "moonlit-forest-print-16x20-framed-black",
        type: "print",
        sizeLabel: "16 x 20 in – Black Frame",
        dimensionsIn: "16 x 20 in",
        dimensionsCm: "40.6 x 50.8 cm",
        finish: "Matte cotton rag",
        frameOption: "Black frame",
        pricePkr: 76000,
        compareAtPricePkr: 82000,
        inventoryQuantity: 5,
        availability: "available",
      },
    ],
    tags: ["forest", "print", "limited edition", "blue"],
    collectionSlug: "moonlight-memory",
    shippingClass: "large_print",
    featured: true,
    metaTitle: "Moonlit Forest – Limited Edition Fine Art Print",
    metaDescription:
      "Limited edition Moonlit Forest fine art print on archival cotton rag. Signed, numbered, and shipped worldwide with certificate of authenticity.",
  },
  {
    id: "city-after-rain-print",
    title: "City After Rain",
    slug: "city-after-rain",
    type: "print",
    medium: "Giclée print from original oil painting",
    year: 2024,
    dimensionsIn: "16 x 20 in",
    dimensionsCm: "40.6 x 50.8 cm",
    pricePkr: 56000,
    priceUsdApprox: 200,
    availability: "made_to_order",
    description:
      "Soft impressionist cityscape reflecting neon lights on wet pavement after rain. Made-to-order giclée print produced with archival inks.",
    images: [
      {
        src: "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=1600",
        alt: "Impressionist painting of a rainy city street with reflections of lights on wet pavement.",
        isPrimary: true,
      },
    ],
    edition: {
      isLimited: false,
      editionSize: null,
      editionNote: "Open edition giclée print produced on demand.",
      signed: false,
      coaIncluded: false,
    },
    sku: "PRINT-CITY-AFTER-RAIN",
    variants: [
      {
        id: "city-after-rain-16x20-unframed",
        type: "print",
        sizeLabel: "16 x 20 in – Unframed",
        dimensionsIn: "16 x 20 in",
        dimensionsCm: "40.6 x 50.8 cm",
        finish: "Matte paper",
        frameOption: "Unframed",
        pricePkr: 56000,
        compareAtPricePkr: null,
        inventoryQuantity: null,
        availability: "made_to_order",
      },
    ],
    tags: ["city", "rain", "print", "impressionist"],
    collectionSlug: "city-after-rain",
    shippingClass: "large_print",
    featured: true,
    metaTitle: "City After Rain – Fine Art Print",
    metaDescription:
      "City After Rain is a soft impressionist cityscape print with neon reflections on wet pavement. Made-to-order with archival inks on fine art paper.",
  },
  {
    id: "quiet-orbit-digital",
    title: "Quiet Orbit",
    slug: "quiet-orbit",
    type: "digital",
    medium: "Digital artwork",
    year: 2025,
    dimensionsIn: null,
    dimensionsCm: null,
    pricePkr: 20000,
    priceUsdApprox: 70,
    availability: "available",
    description:
      "Minimalist digital illustration of overlapping circular orbits in muted earth tones on a pale background. Delivered as high-resolution JPEG and PNG files suitable for printing up to 24 x 24 in.",
    images: [
      {
        src: "https://images.pexels.com/photos/6238030/pexels-photo-6238030.jpeg?auto=compress&cs=tinysrgb&w=1600",
        alt: "Minimalist digital illustration with circular shapes in muted earth tones on a pale background.",
        isPrimary: true,
      },
    ],
    edition: {
      isLimited: false,
      editionSize: null,
      editionNote: "Personal-use digital license; unlimited downloads.",
      signed: false,
      coaIncluded: false,
    },
    sku: "DIGI-QUIET-ORBIT",
    variants: [
      {
        id: "quiet-orbit-digital-download",
        type: "digital",
        sizeLabel: "Digital download (JPEG + PNG, 6000 x 6000 px)",
        dimensionsIn: null,
        dimensionsCm: null,
        finish: "Digital file",
        frameOption: null,
        pricePkr: 20000,
        compareAtPricePkr: null,
        inventoryQuantity: null,
        availability: "available",
      },
    ],
    tags: ["digital", "minimalist", "abstract", "earth tones"],
    collectionSlug: "quiet-orbits",
    shippingClass: "digital",
    featured: true,
    metaTitle: "Quiet Orbit – Minimalist Digital Artwork",
    metaDescription:
      "Quiet Orbit is a minimalist digital artwork with orbiting circular forms in muted earth tones. Instant digital download for personal use.",
  },
  {
    id: "midnight-window-original",
    title: "Midnight Window",
    slug: "midnight-window",
    type: "original",
    medium: "Oil on panel",
    year: 2023,
    dimensionsIn: "18 x 24 in",
    dimensionsCm: "45.7 x 61 cm",
    pricePkr: 0,
    priceUsdApprox: 0,
    availability: "sold",
    description:
      "A single lit window glowing against a dark façade, painted in layers of deep blue and charcoal. This original has found its home, but related works are available on request.",
    images: [
      {
        src: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1600",
        alt: "Moody night painting of a building with a single glowing window.",
        isPrimary: true,
      },
    ],
    edition: {
      isLimited: false,
      editionSize: null,
      editionNote: null,
      signed: true,
      coaIncluded: true,
    },
    sku: "ORIG-MIDNIGHT-WINDOW",
    variants: [
      {
        id: "midnight-window-original-1",
        type: "original",
        sizeLabel: "Original 18 x 24 in",
        dimensionsIn: "18 x 24 in",
        dimensionsCm: "45.7 x 61 cm",
        finish: "Varnished panel",
        frameOption: "Framed",
        pricePkr: 0,
        compareAtPricePkr: null,
        inventoryQuantity: 0,
        availability: "sold",
      },
    ],
    tags: ["night", "architecture", "blue", "sold"],
    collectionSlug: "moonlight-memory",
    shippingClass: "original_framed",
    featured: false,
    metaTitle: "Midnight Window – Sold Original Painting",
    metaDescription:
      "Midnight Window is a moody night painting of a glowing window in a dark façade. The original is sold; explore related works and commissions.",
  },
];

function findArtworkBySlug(slug) {
  return artworks.find((a) => a.slug === slug) || null;
}

function getCollectionBySlug(slug) {
  return collections.find((c) => c.slug === slug) || null;
}

