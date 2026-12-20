/**
 * ─────────────────────────────────────────────────────────────────────────
 * Cozy Creations by Autumn™ — CATALOG (single source of truth)
 * ─────────────────────────────────────────────────────────────────────────
 * Every collection page, product detail page, homepage card, and nav item is
 * rendered from the data below. No page redesign is needed to grow the brand.
 *
 * ▌HOW TO ADD A FUTURE PRODUCT (the normal case)
 * ▌  1. Open `products` below and append ONE object:
 * ▌       {
 * ▌         id: "my-new-title",                    // unique, stable
 * ▌         slug: "my-new-title",                  // URL segment (lowercase-hyphenated)
 * ▌         collectionId: "coloring-books",        // one of the CollectionIds below
 * ▌         title: "My New Title",                 // no ™ — never on product titles
 * ▌         description: "…",                      // honest; only confirmed facts
 * ▌         status: "coming-soon",                 // or "available" once published
 * ▌         specs: ["…"],                          // optional spec chips
 * ▌         coverAsset: "/covers/<slug>.png",      // optional; official art only
 * ▌         amazonUrl: "https://www.amazon.com/…", // optional; verified URL only
 * ▌       }
 * ▌  2. That's it — collection pages, product detail pages (one dynamic route),
 * ▌     homepage counts, and nav all update automatically. Never invent a
 * ▌     title, link, price, or claim: a missing coverAsset/amazonUrl renders
 * ▌     honest placeholders automatically.
 *
 * ▌HOW TO ADD A FUTURE BOOK COLLECTION
 * ▌  1. Append an object to `collections` (id, slug, title, blurb, icon, accent).
 * ▌  2. Extend the CollectionId union below with the new id.
 * ▌  3. Add ONE thin route file at src/routes/books/<slug>.tsx — copy an
 * ▌     existing collection route and swap the id + SEO strings.
 *
 * NOTE — "artwork-and-gifts" is the separate Artwork & Gifts collection: it
 * keeps its own route (/artwork-and-gifts) and gallery page, so products added
 * with collectionId "artwork-and-gifts" appear in homepage counts but must also
 * be presented on that page's gallery when they become real.
 * ─────────────────────────────────────────────────────────────────────────
 */

/** Per-collection accent. Lavender is reserved for Pip's Cloud Magic-linked collections ONLY. */
export type CollectionAccent = "lavender" | "gold" | "red";

/** Icon keys are mapped to decorative doodles in src/components/CollectionIcon.tsx. */
export type CollectionIconKey = "cloud" | "book" | "wrench" | "sparkle" | "star" | "gift";

export type CollectionId =
  | "coloring-books"
  | "storybooks"
  | "logbooks-journals"
  | "other-books"
  | "artwork-and-gifts";

export type ProductStatus = "coming-soon" | "available";

export interface CatalogCollection {
  /** Stable identifier — products point at collections by this. */
  id: CollectionId;
  /** URL segment for book collections (/books/<slug>); artwork keeps /artwork-and-gifts. */
  slug: string;
  title: string;
  /** One-line blurb used on cards, nav, and collection intros. */
  blurb: string;
  icon: CollectionIconKey;
  accent: CollectionAccent;
}

export type SeriesId = "cloudmeadow-chronicles" | "cloudmeadow-coloring-adventures";

export const bookSeries: { id: SeriesId; collectionId: CollectionId; title: string; description: string }[] = [
  {
    id: "cloudmeadow-chronicles",
    collectionId: "storybooks",
    title: "Cloudmeadow Chronicles™",
    description: "Illustrated stories from Cloudmeadow, where Pip and his friends discover kindness, friendship, and the magic within everyone.",
  },
  {
    id: "cloudmeadow-coloring-adventures",
    collectionId: "coloring-books",
    title: "Cloudmeadow Coloring Adventures™",
    description: "Explore Pip’s world through coloring books filled with Cloudmeadow characters and adventures.",
  },
];

export interface CatalogProduct {
  seriesId?: SeriesId;
  id: string;
  slug: string;
  collectionId: CollectionId;
  /** Product title — NEVER carries the ™ (brand name only). */
  title: string;
  /** Honest description — only confirmed facts, no invented claims. */
  description: string;
  status: ProductStatus;
  /** Optional spec chips shown on the product page and cards. */
  specs?: string[];
  /**
   * Optional official cover, as a PUBLIC-DIRECTORY path from the site root —
   * e.g. "/covers/pips-cloud-magic-coloring-book.png".
   *
   * Owner-supplied art only — never generated, never substituted. Put the file
   * in `public/covers/` with the title's slug as its filename (see
   * ASSET-INTAKE.md at the repo root). `public/` is copied verbatim to the web
   * root on every build, so the path resolves identically in `vite dev` and in
   * the published production build — unlike a `/src/…` path, which needs a
   * bundler import and 404s from a raw string. Leave the field out (or comment
   * it out) and the site shows the honest "Official cover coming soon" frame.
   */
  coverAsset?: string;
  /** Optional verified Amazon listing URL — never a guessed or invented link. Purchase CTA also requires status === 'available'. */
  amazonUrl?: string;
  amazonLabel?: string;
  hardcover?: { asin: string; label: string };
  /** Verified contents for the product detail page. */
  inside?: string[];
  /** Optional owner-approved preview images (only add after files exist). */
  sampleAssets?: { src: string; caption: string; alt: string }[];
  /** Flag for homepage/featured emphasis. */
  featured?: boolean;
}

/** All collections — the four book shelves plus the separate Artwork & Gifts collection. */
export const collections: CatalogCollection[] = [
  {
    id: "coloring-books",
    slug: "coloring-books",
    title: "Coloring Books",
    blurb:
      "Color your way through Pip’s world in Cloudmeadow Coloring Adventures™.",
    icon: "cloud",
    // Lavender: Pip's Cloud Magic collection-linked (Pip's Cloud Magic Coloring Book).
    accent: "lavender",
  },
  {
    id: "storybooks",
    slug: "storybooks",
    title: "Storybooks",
    blurb:
      "Meet Pip and his friends in Cloudmeadow Chronicles™, a series of illustrated read-aloud stories.",
    icon: "book",
    // Lavender: Pip's Cloud Magic collection-linked (The Missing Rainbow).
    accent: "lavender",
  },
  {
    id: "logbooks-journals",
    slug: "logbooks-journals",
    title: "Logbooks & Journals",
    blurb:
      "Keepsake practical books that keep life's details tidy — service records, expenses, and everyday notes worth keeping.",
    icon: "wrench",
    accent: "gold",
  },
  {
    id: "other-books",
    slug: "other-books",
    title: "Other Books",
    blurb:
      "Curious titles that fit no single shelf — surprise publications announced here as they take shape.",
    icon: "sparkle",
    accent: "red",
  },
  {
    id: "artwork-and-gifts",
    slug: "artwork-and-gifts",
    title: "Artwork & Gifts",
    blurb:
      "Stickers, art prints, and coloring downloads to brighten desks, doors, and gift wrap — a cheerful gallery in the making.",
    icon: "gift",
    accent: "red",
  },
];

/** The four book collections browsable under /books/ (Artwork & Gifts keeps its own route). */
export const bookCollections: CatalogCollection[] = collections.filter(
  (collection) => collection.id !== "artwork-and-gifts",
);

/**
 * Confirmed products across all collections.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * ▶ FUTURE PRODUCTS: append new CatalogProduct objects to this array.
 *   Add each future title here (with its true status) and the whole site
 *   updates automatically — see the instructions at the top of this file.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const products: CatalogProduct[] = [
  {
    id: "pips-cloud-magic-coloring-book",
    seriesId: "cloudmeadow-coloring-adventures",
    slug: "pips-cloud-magic-coloring-book",
    collectionId: "coloring-books",
    title: "Pip's Cloud Magic: Coloring Book",
    description:
      "The first book in Cloudmeadow Coloring Adventures™ is now available in paperback. Color your way through Pip's world in Cloudmeadow. $9.99 on Amazon.",
    status: "available",
    specs: ["8.5 × 11 in paperback", "40 coloring scenes", "Blank reverse pages", "Black-and-white interior"],
    featured: true,
    inside: ["40 coloring scenes, from simple to more detailed designs", "Blank reverse pages", "8.5 × 11 inch black-and-white interior"],
    sampleAssets: [
      { src: "/samples/pips-cloud-magic-coloring-book/Pip_02.png", caption: "Coloring page preview 1", alt: "Selected Pip's Cloud Magic coloring page preview" },
      { src: "/samples/pips-cloud-magic-coloring-book/Pip_12.png", caption: "Coloring page preview 2", alt: "Second selected Pip's Cloud Magic coloring page preview" },
      { src: "/samples/pips-cloud-magic-coloring-book/Pip_27.png", caption: "Coloring page preview 3", alt: "Third selected Pip's Cloud Magic coloring page preview" },
      { src: "/samples/pips-cloud-magic-coloring-book/Pip_36.png", caption: "Coloring page preview 4", alt: "Fourth selected Pip's Cloud Magic coloring page preview" },
    ],
    coverAsset: "/covers/pips-cloud-magic-coloring-book.webp",
    amazonUrl: "https://www.amazon.com/dp/B0HWW6XT97",
    amazonLabel: "Buy paperback on Amazon · $9.99",
  },
  {
    id: "pip-and-the-upside-down-rain",
    seriesId: "cloudmeadow-chronicles",
    slug: "pip-and-the-upside-down-rain",
    collectionId: "storybooks",
    title: "Pip’s Cloud Magic: The Missing Rainbow",
    description:
      "Pip and his friends set out to discover why their rainbow has lost its glow. Now available in paperback. $12.99 on Amazon.",
    status: "available",
    specs: ["Paperback"],
    amazonUrl: "https://www.amazon.com/dp/B0HWQMPZ8B",
    amazonLabel: "Buy paperback on Amazon · $12.99",
    coverAsset: "/covers/pips-cloud-magic-the-missing-rainbow.webp",
    // Slug/id stay stable for existing links.
  },
  {
    id: "vehicle-maintenance-logbook",
    slug: "vehicle-maintenance-logbook",
    collectionId: "logbooks-journals",
    title: "Vehicle Maintenance Logbook",
    description:
      "A 120-page vehicle maintenance logbook with 40 two-page records for service quotes and completed work, a two-page service index, and 25 lined notes pages. Organize repairs, parts, costs, and vehicle service history in one place.",
    status: "available",
    specs: ["6 × 9 in", "120 pages", "40 two-page repair records", "2-page service index", "25 lined notes pages", "Black-and-white interior"],
    // A keepsake record of service, repairs, maintenance costs, and completed
    // work with dedicated notes pages. Never describe it as a distance or
    // consumption tracker — that is not what this book records.
    inside: ["40 two-page quote and completed-work repair records", "Fields for parts, deposits, warranties and service notes", "Two-page service index and 25 lined notes pages", "No fuel log"],
    sampleAssets: [
      { src: "/samples/vehicle-maintenance-logbook/quote.webp", caption: "Repair quote record", alt: "Sample repair quote form from Vehicle Maintenance Logbook" },
      { src: "/samples/vehicle-maintenance-logbook/completed-work.webp", caption: "Completed work record", alt: "Sample completed-work form from Vehicle Maintenance Logbook" },
      { src: "/samples/vehicle-maintenance-logbook/service-index.webp", caption: "Service index", alt: "Sample service index from Vehicle Maintenance Logbook" },
      { src: "/samples/vehicle-maintenance-logbook/notes.webp", caption: "Notes page", alt: "Sample lined notes page from Vehicle Maintenance Logbook" },
    ],
    coverAsset: "/covers/vehicle-maintenance-logbook.webp",
    amazonUrl: "https://www.amazon.com/dp/B0HQZHSDP3",
    amazonLabel: "Buy paperback on Amazon · $9.99",
    hardcover: { asin: "B0HS1VXQJZ", label: "Buy hardcover on Amazon · $15.99" },
  },
  {
    id: "business-mileage-logbook-standard",
    slug: "business-mileage-logbook-standard",
    collectionId: "logbooks-journals",
    title: "Business Mileage Logbook",
    description: "Record business trips in a standard layout with larger text and more space to write each entry.",
    status: "available",
    specs: ["6 × 9 in", "120 pages", "Standard trip layout"],
    amazonUrl: "https://www.amazon.com/dp/B0HSN4GN3R",
    amazonLabel: "Shop the standard layout on Amazon",
    sampleAssets: [
      { src: "/samples/business-mileage-logbook-standard/trip-record.webp", caption: "Standard trip mileage record", alt: "Blank standard mileage record with five trips, larger text, and room to write dates, routes, purpose, odometer readings, and miles" },
    ],
  },
  {
    id: "business-mileage-logbook-compact",
    slug: "business-mileage-logbook-compact",
    collectionId: "logbooks-journals",
    title: "Business Mileage Logbook",
    description: "Fit more business trips on each page with smaller text and a compact entry layout.",
    status: "available",
    specs: ["6 × 9 in", "120 pages", "More trips per page"],
    amazonUrl: "https://www.amazon.com/dp/B0HSN5QVLS",
    amazonLabel: "Shop the compact layout on Amazon",
    coverAsset: "/covers/business-mileage-logbook-compact.webp",
    sampleAssets: [
      { src: "/samples/business-mileage-logbook-compact/front-cover.webp", caption: "Front cover", alt: "Business Mileage Logbook front cover with silver lettering over a winding mountain road" },
      { src: "/samples/business-mileage-logbook-compact/title-page.webp", caption: "Interior title page", alt: "Business Mileage Logbook interior title page with blank fields for owner or business and record period" },
      { src: "/samples/business-mileage-logbook-compact/trip-record.webp", caption: "Trip mileage record", alt: "Blank mileage record with eight trip entries and fields for dates, routes, purpose, odometer readings, and miles" },
    ],
  },
  // ── Future titles get added above this line ──────────────────────────────
];

/* ── Official artwork: where the owner's files live ───────────────────────
 *
 * Owner-supplied art ONLY. Drop files into these folders in the repo:
 *   public/covers/<product-slug>.png   → shown on cards + product pages
 *   public/pip-art/<name>.png          → shown in the Pip's Cloud Magic frames
 * `public/` is copied verbatim to the web root by every build, so the same path
 * works in `vite dev` and in the published build. Full instructions, filenames
 * and image guidance: ASSET-INTAKE.md at the repo root.
 * ------------------------------------------------------------------------ */

/** Public-directory folder for official book covers. */
export const COVERS_DIR = "/covers";

/** Public-directory folder for official Pip / Cloudmeadow character art. */
export const PIP_ART_DIR = "/pip-art";

/**
 * Validate an owner-supplied asset path before it reaches an <img src>.
 *
 * Returns the path when it is a root-relative PUBLIC path (e.g.
 * "/covers/pip.png"). Returns undefined — so the honest placeholder stays —
 * for an empty value or for a path that would break in a production build
 * (a "/src/…" or "/public/…" path is not served at the web root; it needs a
 * bundler import instead). Development logs a warning so a wrong path is
 * caught immediately rather than silently showing a placeholder.
 */
export function assetSrc(path?: string): string | undefined {
  if (!path) return undefined;
  const trimmed = path.trim();
  if (!trimmed) return undefined;
  const isPublicRootPath = trimmed.startsWith("/") && !/^\/(src|public)\//.test(trimmed);
  if (isPublicRootPath) return trimmed;
  if (import.meta.env?.DEV) {
    console.warn(
      `[catalog] Ignoring asset path "${trimmed}": official art must live under public/ and be ` +
        `referenced from the site root, e.g. "/covers/my-title.png". See ASSET-INTAKE.md.`,
    );
  }
  return undefined;
}

/** Icon vocabulary for the artwork frames (matches ArtPlaceholder's doodles). */
export type ArtworkIcon = "cloud" | "book" | "sparkle" | "star" | "gift";

/** One framed slot for official artwork on /pips-cloud-magic. */
export interface ArtworkSlot {
  /** Stable key — also the documented reference in ASSET-INTAKE.md. */
  id: string;
  /** Honest caption shown in the frame until the real art arrives. */
  label: string;
  /** Accessible description used once the real art is in place. */
  alt: string;
  icon: ArtworkIcon;
  /**
   * Public path to the official art, e.g. "/pip-art/pip-character.png".
   * Omit it and the honest labelled placeholder stays. Never fill this with
   * generated or substituted art.
   */
  asset?: string;
}

/**
 * Hero character art on /pips-cloud-magic. Also the fallback featured frame on
 * the homepage until the coloring book's own cover is supplied.
 */
export const pipHeroArt: ArtworkSlot = {
  id: "pip-character",
  label: "Official Pip character art coming soon",
  alt: "Official character art of Pip, the lavender cloud-sprite",
  icon: "cloud",
  // asset: "/pip-art/pip-character.png",  ← uncomment once the owner supplies it
};

/** The four official-artwork frames on /pips-cloud-magic, in display order. */
export const pipArtwork: ArtworkSlot[] = [
  {
    id: "pip-book-cover",
    label: "Official book cover coming soon",
    alt: "Official cover of Pip's Cloud Magic Coloring Book",
    icon: "book",
    asset: "/covers/pips-cloud-magic-coloring-book.png",
  },
  {
    id: "pip-character-sheet",
    label: "Official Pip character sheet coming soon",
    alt: "Official Pip character sheet artwork",
    icon: "cloud",
    // asset: "/pip-art/pip-character-sheet.png",
  },
  {
    id: "pip-sample-page",
    label: "Official sample coloring page coming soon",
    alt: "Official sample coloring page from Pip's Cloud Magic",
    icon: "sparkle",
    // asset: "/pip-art/pip-sample-page.png",
  },
  {
    id: "pip-cloudmeadow",
    label: "Official Cloudmeadow artwork coming soon",
    alt: "Official Cloudmeadow artwork",
    icon: "star",
    // asset: "/pip-art/pip-cloudmeadow.png",
  },
];

/* ── Catalog helpers (pure functions — safe on server and client) ── */

export function getCollection(id: CollectionId): CatalogCollection | undefined {
  return collections.find((collection) => collection.id === id);
}

export function getCollectionBySlug(slug: string): CatalogCollection | undefined {
  return collections.find((collection) => collection.slug === slug);
}

export function productsInCollection(collectionId: CollectionId): CatalogProduct[] {
  return products.filter((product) => product.collectionId === collectionId);
}

/** Resolve a collection + product pair from URL slugs (dynamic product route). */
export const mileageListingSlug = "business-mileage-logbook";

export function getMileageLayouts() {
  const standard = products.find((product) => product.id === "business-mileage-logbook-standard");
  const compact = products.find((product) => product.id === "business-mileage-logbook-compact");
  return standard && compact ? { standard, compact } : undefined;
}

/** Group layouts for shoppers without changing the underlying catalog or ASINs. */
export function listingProductsInCollection(collectionId: CollectionId): CatalogProduct[] {
  const items = productsInCollection(collectionId);
  const mileage = collectionId === "logbooks-journals" ? getMileageLayouts() : undefined;
  if (!mileage) return items;
  return items.filter((item) => item.id !== mileage.compact.id).map((item) =>
    item.id === mileage.standard.id ? {
      ...mileage.compact,
      slug: mileageListingSlug,
      description: "Choose Standard for larger text and more writing room, or Compact to fit more trips on each page.",
      status: mileage.standard.status === "available" ? "available" : mileage.compact.status,
    } : item,
  );
}

export function getCatalogEntry(
  collectionSlug: string,
  productSlug: string,
): { collection: CatalogCollection; product: CatalogProduct } | undefined {
  const collection = getCollectionBySlug(collectionSlug);
  if (!collection) return undefined;
  const product = (productSlug === mileageListingSlug
    ? listingProductsInCollection(collection.id)
    : productsInCollection(collection.id)).find(
    (candidate) => candidate.slug === productSlug,
  );
  if (!product) return undefined;
  return { collection, product };
}

/** Book collections live under /books/<slug>; Artwork & Gifts keeps its own route. */
export function collectionHref(collection: CatalogCollection): string {
  return collection.id === "artwork-and-gifts"
    ? "/artwork-and-gifts"
    : `/books/${collection.slug}`;
}

export function productHref(collection: CatalogCollection, product: CatalogProduct): string {
  return `${collectionHref(collection)}/${product.slug}`;
}

/** Honest badge tone for a single product's status. */
export function statusBadgeTone(status: ProductStatus): "comingSoon" | "published" {
  return status === "available" ? "published" : "comingSoon";
}

/** Card badge tone for a collection: live once anything is available, "In the Studio" while empty. */
export function collectionBadgeTone(
  collection: CatalogCollection,
): "comingSoon" | "published" | "studio" {
  const items = productsInCollection(collection.id);
  if (items.length === 0) return "studio";
  return items.some((product) => product.status === "available") ? "published" : "comingSoon";
}

/** Computed count line, e.g. "1 title coming soon" — updates automatically as the catalog grows. */
export function collectionCountLabel(collection: CatalogCollection): string {
  const items = listingProductsInCollection(collection.id);
  if (items.length === 0) {
    return collection.id === "artwork-and-gifts"
      ? "Stickers & prints in the studio"
      : "New titles in the works";
  }
  const available = items.filter((product) => product.status === "available").length;
  const comingSoon = items.length - available;
  const titleWord = items.length === 1 ? "title" : "titles";
  if (available === 0) return `${items.length} ${titleWord} coming soon`;
  if (comingSoon === 0) return `${items.length} ${titleWord} available`;
  return `${items.length} ${titleWord} · ${available} available`;
}

/** Card CTA label per collection. */
export function collectionLinkLabel(collection: CatalogCollection): string {
  return collection.id === "artwork-and-gifts"
    ? "Peek at artwork & gifts"
    : `Browse ${collection.title.toLowerCase()}`;
}
