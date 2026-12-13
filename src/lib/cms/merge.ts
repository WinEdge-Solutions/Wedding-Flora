import { DEFAULT_CMS_DATA } from "./defaults";
import type { PageKey, SiteCmsData } from "./types";

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}

function deepMergeObjects<T extends Record<string, unknown>>(
  base: T,
  override: Record<string, unknown>
): T {
  const result: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override)) {
    const overrideVal = override[key];
    const baseVal = result[key];
    if (overrideVal === undefined) continue;

    if (Array.isArray(overrideVal)) {
      result[key] = overrideVal;
    } else if (isPlainObject(baseVal) && isPlainObject(overrideVal)) {
      result[key] = deepMergeObjects(baseVal, overrideVal);
    } else {
      result[key] = overrideVal;
    }
  }
  return result as T;
}

/**
 * Safely merges partial persisted CMS JSON with DEFAULT_CMS_DATA so missing keys,
 * newly added pages, or schema upgrades never leave undefined sections.
 */
export function mergeCmsData(partial: unknown): SiteCmsData {
  if (!isPlainObject(partial)) {
    return DEFAULT_CMS_DATA;
  }

  const merged = deepMergeObjects(
    DEFAULT_CMS_DATA as unknown as Record<string, unknown>,
    partial
  ) as unknown as SiteCmsData;

  // Ensure every PageKey exists cleanly
  const pageKeys = Object.keys(DEFAULT_CMS_DATA.pages) as PageKey[];
  for (const pageKey of pageKeys) {
    if (!merged.pages[pageKey] || !Array.isArray(merged.pages[pageKey].sections)) {
      merged.pages[pageKey] = DEFAULT_CMS_DATA.pages[pageKey];
    }
  }

  // Enforce the unified transparent Wedding Flora logo across any legacy persisted DB values
  const legacyLogoPaths = new Set([
    "",
    "/images/logo.png",
    "/images/logo-emblem.png",
    "/images/logo-original.jpg",
  ]);
  if (legacyLogoPaths.has(merged.site.logoEmblemUrl)) {
    merged.site.logoEmblemUrl = "/images/logo-transparent.png";
  }
  if (legacyLogoPaths.has(merged.site.logoFullUrl)) {
    merged.site.logoFullUrl = "/images/logo-transparent.png";
  }

  // Upgrade legacy service defaults to curated Pinterest imagery & plain-English copy
  const legacyServiceImages = new Set([
    "/images/hero-royal-stage.jpg",
    "/images/destinations/hotels/rambagh-palace.webp",
    "/images/services/service-space-management.webp",
    "/images/services/service-hotel-bookings.webp",
    "/images/service-sangeet-dance.jpg",
    "/images/destinations/hotels/le-meridien-jaipur-resort-spa.webp",
    "/images/services/service-social-gatherings.webp",
    "/images/service-crystal-reception.jpg",
  ]);
  if (
    Array.isArray(merged.collections.services) &&
    merged.collections.services.some((s) => legacyServiceImages.has(s.imageUrl))
  ) {
    merged.collections.services = DEFAULT_CMS_DATA.collections.services;
    merged.collections.operationalPillars = DEFAULT_CMS_DATA.collections.operationalPillars;
  }

  const servicesHero = merged.pages.services?.sections?.[0];
  if (
    servicesHero?.content?.eyebrow ===
    "Turnkey Palatial Production & Bespoke Curation"
  ) {
    merged.pages.services = DEFAULT_CMS_DATA.pages.services;
  }

  // Upgrade legacy Working Process defaults to curated Pinterest photos & plain-English copy
  if (
    Array.isArray(merged.collections.processSteps) &&
    merged.collections.processSteps.some((s) => s.image === "/images/rituals/process-1.webp")
  ) {
    merged.collections.processSteps = DEFAULT_CMS_DATA.collections.processSteps;
  }
  if (
    Array.isArray(merged.collections.sacredRituals) &&
    merged.collections.sacredRituals.some(
      (r) => r.image === "/images/services/service-space-management.webp"
    )
  ) {
    merged.collections.sacredRituals = DEFAULT_CMS_DATA.collections.sacredRituals;
  }
  if (
    Array.isArray(merged.collections.ritualFaqs) &&
    merged.collections.ritualFaqs[0]?.question ===
      "How do you align traditional Vedic rituals with luxury hotel logistics?"
  ) {
    merged.collections.ritualFaqs = DEFAULT_CMS_DATA.collections.ritualFaqs;
  }
  const processHero = merged.pages.workingProcess?.sections?.[0];
  if (processHero?.content?.eyebrow === "Proven Methodology & Royal Curation") {
    merged.pages.workingProcess = DEFAULT_CMS_DATA.pages.workingProcess;
  }
  const ritualsSection = merged.pages.workingProcess?.sections?.find(
    (s) => s.id === "process-rituals"
  );
  if (
    ritualsSection &&
    ritualsSection.layout === "grid-2" &&
    ritualsSection.columns === 2 &&
    ritualsSection.content?.title === "Sacred Ceremonies We Curate"
  ) {
    ritualsSection.layout = "grid-4";
    ritualsSection.columns = 4;
  }

  // Upgrade home hero slides that reference vertical reel videos into clean landscape showcase imagery
  const homeHero = merged.pages.home?.sections?.find((s) => s.id === "home-hero");
  const portraitReelVideos = new Set([
    "/videos/reel-1.mp4",
    "/videos/reel-2.mp4",
    "/videos/reel-3.mp4",
  ]);
  if (
    homeHero &&
    (!homeHero.content.heroSlides ||
      homeHero.content.heroSlides.length === 0 ||
      homeHero.content.heroSlides.some((s) => portraitReelVideos.has(s.videoUrl)))
  ) {
    homeHero.content.heroSlides = DEFAULT_CMS_DATA.pages.home.sections[0].content.heroSlides;
  }

  // Replace stale legacy UI instruction stored inside horizontal gallery quote field
  const homeFilmstrip = merged.pages.home?.sections?.find(
    (s) => s.id === "home-horizontal-gallery"
  );
  if (
    homeFilmstrip?.content?.subtitle &&
    homeFilmstrip.content.subtitle.toLowerCase().includes("swipe sideways")
  ) {
    homeFilmstrip.content.subtitle = "Nothing is ever lost to us as long as we celebrate it";
  }

  // Replace legacy Western Unsplash wedding images in testimonials with authentic Indian palace imagery
  if (
    Array.isArray(merged.collections.testimonials) &&
    merged.collections.testimonials.some((t) =>
      t.imageUrl?.includes("images.unsplash.com/photo-1519741497674") ||
      t.imageUrl?.includes("images.unsplash.com/photo-1583939003579") ||
      t.imageUrl?.includes("images.unsplash.com/photo-1469371670807")
    )
  ) {
    merged.collections.testimonials = DEFAULT_CMS_DATA.collections.testimonials;
  }

  return merged;
}

