import { DEFAULT_CMS_DATA } from "./defaults";
import { resolveVideoUrl } from "@/lib/content/videos";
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

  // Enforce the Forest Green / Soft Sage / Hot Pink palette over legacy persisted theme colors
  if (
    !merged.theme?.colors ||
    merged.theme.colors.paper === "#FAFAFA" ||
    merged.theme.colors.paper === "#FDFAF5" ||
    merged.theme.colors.gold === "#FF3333" ||
    merged.theme.colors.gold === "#D4AF37"
  ) {
    merged.theme = {
      ...merged.theme,
      colors: DEFAULT_CMS_DATA.theme.colors,
    };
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

  // Upgrade legacy service defaults & 8-service lists to the 7 core services order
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
  const legacyServiceTitles = new Set([
    "Wedding Planning & Site Visits",
    "Destination & Palace Venues",
    "Mandap Decor & Wedding Styling",
    "Sangeet Artists & Live Entertainment",
    "Stage Lighting, Sound & SFX",
    "Wedding Hampers & Guest Favors",
    "Wedding Photography & BTS Reels",
  ]);
  if (
    !Array.isArray(merged.collections.services) ||
    merged.collections.services.length === 8 ||
    merged.collections.services.some(
      (s) =>
        legacyServiceImages.has(s.imageUrl) ||
        s.id === "destination-venue" ||
        legacyServiceTitles.has(s.title)
    )
  ) {
    merged.collections.services = DEFAULT_CMS_DATA.collections.services;
    merged.collections.operationalPillars = DEFAULT_CMS_DATA.collections.operationalPillars;
  }

  const servicesHero = merged.pages.services?.sections?.[0];
  if (
    servicesHero?.content?.eyebrow === "Turnkey Palatial Production & Bespoke Curation" ||
    servicesHero?.content?.subtitle?.includes("all eight parts")
  ) {
    merged.pages.services = DEFAULT_CMS_DATA.pages.services;
  }

  // Upgrade legacy Working Process defaults to the 6-step process & updated copy
  if (
    Array.isArray(merged.collections.processSteps) &&
    (merged.collections.processSteps.some((s) => s.image === "/images/rituals/process-1.webp") ||
      merged.collections.processSteps[0]?.title === "First Conversation & Vision Planning")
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
  } else if (Array.isArray(merged.collections.sacredRituals)) {
    merged.collections.sacredRituals = merged.collections.sacredRituals.map((r) => ({
      ...r,
      hindiTitle: undefined,
    }));
  }
  if (
    Array.isArray(merged.collections.ritualFaqs) &&
    (merged.collections.ritualFaqs[0]?.question ===
      "How do you align traditional Vedic rituals with luxury hotel logistics?" ||
      merged.collections.ritualFaqs.some((f) => f.question.includes("7-step planning process")))
  ) {
    merged.collections.ritualFaqs = DEFAULT_CMS_DATA.collections.ritualFaqs;
  }
  const processHero = merged.pages.workingProcess?.sections?.[0];
  if (
    processHero?.content?.eyebrow === "Proven Methodology & Royal Curation" ||
    processHero?.content?.subtitle?.includes("7-step")
  ) {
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

  // Upgrade legacy site/page jargon copy into clear, SEO-friendly plain English
  merged.site.tagline = DEFAULT_CMS_DATA.site.tagline;
  merged.site.description = DEFAULT_CMS_DATA.site.description;
  if (merged.site.navbar?.items) {
    merged.site.navbar.items = DEFAULT_CMS_DATA.site.navbar.items.map((defItem) => {
      const existing = merged.site.navbar.items.find((it) => it.href === defItem.href);
      return {
        ...defItem,
        visible: existing?.visible ?? defItem.visible,
      };
    });
  }

  // Upgrade home hero & legacy copy fields across older persisted Supabase snapshots
  const homeHero = merged.pages.home?.sections?.find((s) => s.id === "home-hero");
  const portraitReelVideos = new Set([
    "/videos/reel-1.mp4",
    "/videos/reel-2.mp4",
    "/videos/reel-3.mp4",
  ]);
  const legacyHeroTitles = new Set(["Crafting Royal Weddings", "Crafting Royal Weddings "]);
  if (
    homeHero &&
    (!homeHero.content.heroSlides ||
      homeHero.content.heroSlides.length === 0 ||
      homeHero.content.heroSlides.some((s) => portraitReelVideos.has(s.videoUrl)) ||
      legacyHeroTitles.has(homeHero.content.title || ""))
  ) {
    homeHero.content = {
      ...homeHero.content,
      ...DEFAULT_CMS_DATA.pages.home.sections[0].content,
    };
  }

  const homeServices = merged.pages.home?.sections?.find((s) => s.id === "home-services");
  const legacyServiceHeadings = new Set([
    "Grandeur in Every Celebration",
    "Designing Celebrations That Make You Feel.",
  ]);
  if (homeServices && legacyServiceHeadings.has(homeServices.content?.title || "")) {
    homeServices.content = DEFAULT_CMS_DATA.pages.home.sections.find(
      (s) => s.id === "home-services"
    )!.content;
  }
  if (homeServices?.content?.primaryCtaLabel === "See All 8 Services") {
    homeServices.content.primaryCtaLabel = "See All 7 Services";
  }
  if (homeServices?.content?.subtitle?.includes("palaces in Udaipur and Jaipur")) {
    homeServices.content.subtitle = homeServices.content.subtitle.replace(
      "palaces in Udaipur and Jaipur",
      "palaces in Jaipur and Udaipur"
    );
  }
  if (homeServices && homeServices.itemLimit === 8) {
    homeServices.itemLimit = 7;
  }

  const homeFeatured = merged.pages.home?.sections?.find((s) => s.id === "home-featured-work");
  const legacyFeaturedTitles = new Set(["Recent Wedding Celebrations", "Watch A Celebration"]);
  if (homeFeatured && legacyFeaturedTitles.has(homeFeatured.content?.title || "")) {
    homeFeatured.content = DEFAULT_CMS_DATA.pages.home.sections.find(
      (s) => s.id === "home-featured-work"
    )!.content;
  }

  const homeFilmstrip = merged.pages.home?.sections?.find(
    (s) => s.id === "home-horizontal-gallery"
  );
  const legacyFilmstripTitles = new Set([
    "A Legacy of Grand Moments",
    "We Curate Living Heirlooms",
  ]);
  if (homeFilmstrip && legacyFilmstripTitles.has(homeFilmstrip.content?.title || "")) {
    homeFilmstrip.content = {
      ...homeFilmstrip.content,
      ...DEFAULT_CMS_DATA.pages.home.sections.find(
        (s) => s.id === "home-horizontal-gallery"
      )!.content,
    };
  }

  const homeTestimonials = merged.pages.home?.sections?.find((s) => s.id === "home-testimonials");
  const legacyTestimonialTitles = new Set([
    "Vows Celebrated in Royal Splendor",
    "Notes of Gratitude",
  ]);
  if (homeTestimonials && legacyTestimonialTitles.has(homeTestimonials.content?.title || "")) {
    homeTestimonials.content = DEFAULT_CMS_DATA.pages.home.sections.find(
      (s) => s.id === "home-testimonials"
    )!.content;
  }

  const homeCta = merged.pages.home?.sections?.find((s) => s.id === "home-cta");
  const legacyCtaTitles = new Set([
    "Let Us Craft Your",
    "Let Us Craft Your Royal Wedding",
    "We'd Love To Hear Your",
  ]);
  if (homeCta && legacyCtaTitles.has(homeCta.content?.title || "")) {
    homeCta.content = DEFAULT_CMS_DATA.pages.home.sections.find(
      (s) => s.id === "home-cta"
    )!.content;
  }

  // Upgrade home SEO metadata if still matching legacy wording
  if (
    !merged.pages.home.seoTitle ||
    merged.pages.home.seoTitle.includes("Timeless Indian Wedding Design & Destination") ||
    merged.pages.home.seoTitle.includes("Luxury Indian Wedding Planning & Royal Floral Artistry")
  ) {
    merged.pages.home.seoTitle = DEFAULT_CMS_DATA.pages.home.seoTitle;
    merged.pages.home.seoDescription = DEFAULT_CMS_DATA.pages.home.seoDescription;
  }

  // Upgrade subpage defaults when matching previous boilerplate copy
  if (
    merged.pages.about?.sections?.[0]?.content?.eyebrow === "The Atelier · Craft & Heritage" ||
    merged.pages.about?.sections?.[0]?.content?.title?.includes("Quietly Considered")
  ) {
    merged.pages.about = DEFAULT_CMS_DATA.pages.about;
  }
  const aboutCta = merged.pages.about?.sections?.find((s) => s.id === "about-cta");
  if (aboutCta?.content?.secondaryCtaLabel === "Explore Our 8 Services") {
    aboutCta.content.secondaryCtaLabel = "Explore Our 7 Services";
  }
  if (
    merged.pages.director?.sections?.[0]?.content?.eyebrow === "The Visionary Behind Wedding Flora" ||
    merged.pages.director?.sections?.[0]?.content?.title?.includes("A Lifelong Devotion")
  ) {
    merged.pages.director = DEFAULT_CMS_DATA.pages.director;
  }
  if (
    merged.pages.destinations?.sections?.[0]?.content?.eyebrow === "Curated Heritage Sanctuaries" ||
    merged.pages.destinations?.sections?.[0]?.content?.title?.includes("Wedding Sanctuaries") ||
    merged.pages.destinations?.sections?.[0]?.content?.title?.includes("Historic Wedding Destinations")
  ) {
    merged.pages.destinations = DEFAULT_CMS_DATA.pages.destinations;
  }
  if (
    merged.pages.gallery?.sections?.[0]?.content?.eyebrow === "Visual Masterpieces & Palace Archives" ||
    merged.pages.gallery?.sections?.[0]?.content?.title?.includes("Royal Wedding Gallery")
  ) {
    merged.pages.gallery = DEFAULT_CMS_DATA.pages.gallery;
  }
  if (
    merged.pages.celebrations?.sections?.[0]?.content?.eyebrow ===
      "Real Royal Wedding Stories & Visual Archives" ||
    merged.pages.celebrations?.sections?.[0]?.content?.title?.includes("Love Celebrated")
  ) {
    merged.pages.celebrations = DEFAULT_CMS_DATA.pages.celebrations;
  }
  if (
    merged.pages.blog?.sections?.[0]?.content?.eyebrow === "The Wedding Flora Journal" ||
    merged.pages.blog?.sections?.[0]?.content?.title?.includes("Royal Wedding Journal")
  ) {
    merged.pages.blog = DEFAULT_CMS_DATA.pages.blog;
  }
  if (
    merged.pages.contact?.sections?.[0]?.content?.eyebrow ===
      "Private Consultations & Bespoke Proposals" ||
    merged.pages.contact?.sections?.[0]?.content?.title?.includes("Begin Planning Your Royal Celebration")
  ) {
    merged.pages.contact = DEFAULT_CMS_DATA.pages.contact;
  }

  // Replace legacy Unsplash URLs / legacy jargon inside collections with updated readable collections
  if (
    Array.isArray(merged.collections.testimonials) &&
    merged.collections.testimonials.some(
      (t) =>
        t.imageUrl?.includes("images.unsplash.com/photo-") ||
        t.quote?.includes("pure royalty")
    )
  ) {
    merged.collections.testimonials = DEFAULT_CMS_DATA.collections.testimonials;
  }

  if (
    Array.isArray(merged.collections.celebrations) &&
    merged.collections.celebrations.some((c) => c.coverImage?.includes("images.unsplash.com"))
  ) {
    merged.collections.celebrations = DEFAULT_CMS_DATA.collections.celebrations;
  }

  if (
    Array.isArray(merged.collections.gallery) &&
    merged.collections.gallery.some((g) => g.title === "The Imperial Rajasthan Royal Wedding Film")
  ) {
    merged.collections.gallery = DEFAULT_CMS_DATA.collections.gallery;
  }

  if (
    Array.isArray(merged.collections.blogPosts) &&
    merged.collections.blogPosts.some((b) =>
      b.title.includes("The Definitive Cost Guide:")
    )
  ) {
    merged.collections.blogPosts = DEFAULT_CMS_DATA.collections.blogPosts;
  }

  if (
    Array.isArray(merged.collections.packages) &&
    merged.collections.packages.some((p) => p.name === "The Royal Mandap & Scenography Suite")
  ) {
    merged.collections.packages = DEFAULT_CMS_DATA.collections.packages;
  }

  if (
    Array.isArray(merged.collections.destinations) &&
    merged.collections.destinations.some(
      (d) =>
        d.id === "jaipur" &&
        d.tagline === "The Pink City • Majestic Palaces & Royal Fortresses"
    )
  ) {
    merged.collections.destinations = DEFAULT_CMS_DATA.collections.destinations;
  }

  const legacyDestinationCityImages = new Set([
    "/images/service-royal-night.jpg",
    "/images/hero/varmala-exchange.jpg",
    "/images/service-crystal-reception.jpg",
    "/images/hero-bg.jpg",
    "/images/services/service-social-gatherings.webp",
    "/images/services/service-luxury-offsites.webp",
    "/images/services/service-destination-wedding-planning.webp",
    "/images/services/service-space-management.webp",
  ]);
  if (Array.isArray(merged.collections.destinations)) {
    merged.collections.destinations = merged.collections.destinations.map((city) => {
      if (!legacyDestinationCityImages.has(city.imageUrl)) return city;
      const updated = DEFAULT_CMS_DATA.collections.destinations.find((d) => d.id === city.id);
      return updated ? { ...city, imageUrl: updated.imageUrl } : city;
    });
  }

  // Resolve any local /videos/*.mp4 paths persisted in CMS snapshots to Cloudinary CDN URLs
  if (homeHero?.content) {
    if (homeHero.content.videoUrl) {
      homeHero.content.videoUrl = resolveVideoUrl(homeHero.content.videoUrl);
    }
    if (Array.isArray(homeHero.content.heroSlides)) {
      homeHero.content.heroSlides = homeHero.content.heroSlides.map((slide) => ({
        ...slide,
        videoUrl: resolveVideoUrl(slide.videoUrl),
      }));
    }
  }
  if (homeFilmstrip?.content && Array.isArray(homeFilmstrip.content.showcaseTabs)) {
    homeFilmstrip.content.showcaseTabs = homeFilmstrip.content.showcaseTabs.map((tab) => ({
      ...tab,
      video: resolveVideoUrl(tab.video),
    }));
  }
  if (Array.isArray(merged.collections.gallery)) {
    merged.collections.gallery = merged.collections.gallery.map((item) => ({
      ...item,
      videoUrl: item.videoUrl ? resolveVideoUrl(item.videoUrl) : item.videoUrl,
    }));
  }

  return merged;
}

