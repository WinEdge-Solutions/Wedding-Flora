"use client";

import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useCms, usePageConfig } from "@/components/cms/CmsProvider";
import {
  CustomSectionRenderer,
  PageCtaBlock,
  PageHeroBlock,
} from "@/components/cms/CustomSectionRenderer";
import { InstagramShowcase } from "@/components/about/InstagramShowcase";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { FullServiceView } from "@/components/services/FullServiceView";
import { PlanningProcessSection } from "@/components/rituals/PlanningProcessSection";
import { SacredCeremoniesSection } from "@/components/rituals/SacredCeremoniesSection";
import { RitualsFaqSection } from "@/components/rituals/RitualsFaqSection";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { DestinationAtlas } from "@/components/destinations/DestinationAtlas";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import type { PageKey, PageSectionConfig, PillarCardItem } from "@/lib/cms/types";
import {
  ArrowRight,
  Award,
  Clock,
  Compass,
  Crown,
  ExternalLink,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const PILLAR_ICON_MAP: Record<PillarCardItem["icon"], React.ReactNode> = {
  crown: <Crown className="w-5 h-5 text-[#FF2E8A]" />,
  sparkles: <Sparkles className="w-5 h-5 text-[#FF2E8A]" />,
  heart: <HeartHandshake className="w-5 h-5 text-[#FF2E8A]" />,
  compass: <Compass className="w-5 h-5 text-[#FF2E8A]" />,
  award: <Award className="w-5 h-5 text-[#FF2E8A]" />,
  shield: <ShieldCheck className="w-5 h-5 text-[#FF2E8A]" />,
};

export function DynamicSubpageView({
  pageKey,
  galleryMode,
}: {
  pageKey: PageKey;
  galleryMode?: "all" | "photos" | "videos";
}) {
  const cms = useCms();
  const pageConfig = usePageConfig(pageKey);
  const visibleSections = pageConfig.sections.filter((s) => s.visible);

  return (
    <main className="min-h-screen bg-[#12302A] text-[#DDE6DA] relative z-10">
      {visibleSections.map((section) => (
        <React.Fragment key={section.id}>
          {renderSection(section, pageKey, cms, galleryMode)}
        </React.Fragment>
      ))}
    </main>
  );
}

function renderSection(
  section: PageSectionConfig,
  pageKey: PageKey,
  cms: ReturnType<typeof useCms>,
  galleryMode?: "all" | "photos" | "videos"
) {
  const c = section.content;

  switch (section.kind) {
    case "page-hero":
      if (pageKey === "workingProcess") {
        return (
          <section className="relative py-8 sm:py-11 bg-[#12302A] border-b border-[#DDE6DA]/15">
            <Container className="text-center">
              <div className="max-w-3xl mx-auto space-y-2.5">
                {c.eyebrow && (
                  <p className="font-engraved font-bold text-[10.5px] sm:text-xs uppercase tracking-[0.24em] text-[#B8C9B3]">
                    {c.eyebrow}
                  </p>
                )}

                <h1 className="font-editorial font-bold text-3xl sm:text-5xl lg:text-[52px] text-[#FFFFFF] leading-[1.08] tracking-tight">
                  {c.title || "Our Working Process"}{" "}
                  <span className="italic font-bold text-[#FF2E8A]">&amp; Ceremonies</span>
                </h1>

                {c.subtitle && (
                  <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#DDE6DA] leading-relaxed max-w-2xl mx-auto">
                    {c.subtitle}
                  </p>
                )}

                {c.showQuickJump && (
                  <nav
                    aria-label="Working Process Quick Jump"
                    className="pt-2 flex flex-wrap items-center justify-center gap-2"
                  >
                    <a
                      href="#working-process"
                      className="px-3.5 py-1.5 rounded-full bg-[#FF2E8A] text-[#FFFFFF] hover:bg-[#DDE6DA] hover:text-[#12302A] text-[10px] font-engraved font-bold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
                    >
                      6 Planning Steps
                    </a>
                    <a
                      href="#sacred-ceremonies"
                      className="px-3.5 py-1.5 rounded-full bg-[#183C34] border border-[#DDE6DA]/25 hover:bg-[#DDE6DA] hover:text-[#12302A] text-[10px] font-engraved font-bold uppercase tracking-[0.14em] text-[#DDE6DA] transition-colors whitespace-nowrap"
                    >
                      Wedding Ceremonies
                    </a>
                    <a
                      href="#faqs"
                      className="px-3.5 py-1.5 rounded-full bg-[#183C34] border border-[#DDE6DA]/25 hover:bg-[#DDE6DA] hover:text-[#12302A] text-[10px] font-engraved font-bold uppercase tracking-[0.14em] text-[#DDE6DA] transition-colors whitespace-nowrap"
                    >
                      Planning FAQs
                    </a>
                  </nav>
                )}
              </div>
            </Container>
          </section>
        );
      }

      return (
        <>
          <PageHeroBlock section={section} />
          {c.showQuickJump && pageKey === "destinations" && (
            <nav
              aria-label="Rajasthan Cities"
              className="sticky top-[56px] lg:top-0 z-30 bg-[#12302A]/95 backdrop-blur-md border-b border-[#DDE6DA]/15 py-3 overflow-x-auto no-scrollbar"
            >
              <Container>
                <div className="flex items-center justify-start lg:justify-center gap-2 min-w-max px-2">
                  <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#B8C9B3] hidden sm:inline mr-1">
                    Destinations:
                  </span>
                  {cms.collections.destinations.map((city) => (
                    <a
                      key={city.id}
                      href={`#${city.id}`}
                      className="px-3.5 py-1.5 rounded-full bg-[#183C34] border border-[#DDE6DA]/20 hover:bg-[#FF2E8A] hover:border-[#FF2E8A] hover:text-[#FFFFFF] font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] text-[#DDE6DA] transition-colors whitespace-nowrap"
                    >
                      {city.name}
                    </a>
                  ))}
                </div>
              </Container>
            </nav>
          )}
        </>
      );

    case "about-story": {
      const textFirst = section.layout === "split-right";
      return (
        <Section variant={section.bgVariant}>
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className={`lg:col-span-7 relative ${textFirst ? "lg:order-2" : "lg:order-1"}`}>
                <div className="grid grid-cols-12 gap-4 items-end">
                  <div className="col-span-12 sm:col-span-8 relative aspect-[4/5] rounded-[20px] overflow-hidden bg-[#F2F2F2] group">
                    {c.imageUrl && (
                      <Image
                        src={c.imageUrl}
                        alt={c.imageAlt || "Heritage Wedding Architecture"}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        priority
                      />
                    )}
                  </div>

                  <div className="hidden sm:block sm:col-span-4 space-y-4">
                    {c.secondaryImageUrl && (
                      <div className="relative aspect-[3/4] rounded-[20px] overflow-hidden bg-[#F2F2F2] group">
                        <Image
                          src={c.secondaryImageUrl}
                          alt={c.secondaryImageAlt || "Handcrafted Floral Detail"}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    {c.extraNote && (
                      <p className="font-editorial font-semibold italic text-xs text-[#B8C9B3] pl-1">
                        {c.extraNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className={`lg:col-span-5 space-y-5 ${textFirst ? "lg:order-1" : "lg:order-2"}`}>
                {c.eyebrow && (
                  <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#B8C9B3] block">
                    {c.eyebrow}
                  </span>
                )}
                {c.title && (
                  <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-[#FFFFFF] leading-tight">
                    {c.title}
                  </h2>
                )}
                {(c.paragraphs ?? []).map((p, idx) => (
                  <p key={idx} className="font-body-lato font-normal text-[#DDE6DA] text-sm sm:text-[15px] leading-relaxed">
                    {p}
                  </p>
                ))}
                {c.stats && c.stats.length > 0 && (
                  <div className="grid grid-cols-3 gap-3.5 pt-4 border-t border-[#DDE6DA]/20">
                    {c.stats.map((st, idx) => (
                      <div key={idx} className="rounded-[14px] bg-[#DDE6DA] border border-[#BFCDBE] p-3 text-center">
                        <span className="font-editorial font-bold text-2xl sm:text-3xl text-[#12302A] block">
                          {st.value}
                        </span>
                        <span className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.16em] text-[#FF2E8A] block mt-0.5">
                          {st.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Container>
        </Section>
      );
    }

    case "about-pillars":
    case "director-pillars": {
      const cols =
        section.columns ??
        (section.layout === "grid-4" ? 4 : section.layout === "grid-2" ? 2 : 3);
      const gridClass =
        cols === 4
          ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
          : cols === 2
            ? "grid-cols-1 md:grid-cols-2"
            : "grid-cols-1 md:grid-cols-3";
      return (
        <Section variant={section.bgVariant}>
          <Container>
            <SectionHeading
              align="center"
              eyebrow={c.eyebrow}
              title={c.title || ""}
              subtitle={c.subtitle}
            />
            <div className={`grid ${gridClass} gap-6 pt-2`}>
              {(c.cards ?? []).map((card, idx) => (
                <div
                  key={idx}
                  className="rounded-[16px] bg-[#DDE6DA] border border-[#BFCDBE] p-5 sm:p-6 space-y-2.5 transition-colors hover:bg-[#D1DDD0]"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-[#FFFFFF] flex items-center justify-center shrink-0">
                      {PILLAR_ICON_MAP[card.icon] ?? PILLAR_ICON_MAP.crown}
                    </span>
                    <h3 className="font-editorial font-bold text-lg sm:text-xl text-[#12302A]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="font-body-lato font-normal text-xs sm:text-[13.5px] text-[#183932] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      );
    }

    case "about-instagram":
      return (
        <Section variant={section.bgVariant} className="relative">
          <Container>
            <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
              <div className="inline-flex items-center gap-2 font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#FF2E8A]">
                <InstagramIcon className="w-4 h-4 text-[#FF2E8A]" />
                <span>{c.eyebrow || "Editorial Feed"}</span>
              </div>
              <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#FFFFFF]">
                {c.title || `@${cms.site.contact.instagramHandle}`}
              </h2>
              {c.subtitle && (
                <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#DDE6DA]">{c.subtitle}</p>
              )}
            </div>
            <InstagramShowcase />
          </Container>
        </Section>
      );

    case "director-narrative": {
      const portraitRight = section.layout === "split-right";
      return (
        <Section variant={section.bgVariant}>
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className={`lg:col-span-5 relative ${portraitRight ? "lg:order-2" : "lg:order-1"}`}>
                <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden bg-[#F2F2F2]">
                  {c.imageUrl && (
                    <Image
                      src={c.imageUrl}
                      alt={c.imageAlt || "Director of Wedding Flora"}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                {(c.badgeText || c.extraNote) && (
                  <div className="pt-2.5 flex items-baseline justify-between gap-3 px-1">
                    <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#FF2E8A]">
                      {c.badgeText}
                    </span>
                    <span className="font-editorial font-semibold italic text-xs text-[#B8C9B3]">
                      {c.extraNote}
                    </span>
                  </div>
                )}
              </div>

              <div className={`lg:col-span-7 space-y-5 ${portraitRight ? "lg:order-1" : "lg:order-2"}`}>
                {c.eyebrow && (
                  <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#B8C9B3] block">
                    {c.eyebrow}
                  </span>
                )}
                {c.title && (
                  <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-[#FFFFFF] leading-tight">
                    {c.title}
                  </h2>
                )}
                {(c.paragraphs ?? []).map((p, idx) => (
                  <p key={idx} className="font-body-lato font-normal text-[#DDE6DA] text-sm sm:text-[15px] leading-relaxed">
                    {p}
                  </p>
                ))}
                {c.quoteText && (
                  <div className="p-5 rounded-[16px] border-l-4 border-[#FF2E8A] bg-[#DDE6DA]">
                    <p className="font-editorial font-bold text-base sm:text-lg text-[#12302A] italic leading-relaxed">
                      &ldquo;{c.quoteText}&rdquo;
                    </p>
                    {c.quoteAuthor && (
                      <p className="text-[10.5px] font-engraved font-bold uppercase tracking-[0.2em] text-[#1B423A] mt-2">
                        {c.quoteAuthor}
                      </p>
                    )}
                  </div>
                )}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  {c.primaryCtaLabel && c.primaryCtaHref && (
                    <Button href={c.primaryCtaHref} variant="primary" size="md">
                      {c.primaryCtaLabel}
                    </Button>
                  )}
                  {c.secondaryCtaLabel && c.secondaryCtaHref && (
                    <Link
                      href={c.secondaryCtaHref}
                      className="inline-flex items-center text-xs uppercase tracking-[0.18em] text-[#DDE6DA] font-medium hover:text-[#FF2E8A] transition-colors gap-2 px-4 py-2"
                    >
                      <span>{c.secondaryCtaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </Section>
      );
    }

    case "services-showcase":
      return <FullServiceView section={section} />;

    case "home-atlas":
      return <DestinationAtlas section={section} />;

    case "destinations-directory": {
      const isCardGrid = section.layout === "grid-2" || section.layout === "grid-3";
      return (
        <Section variant={section.bgVariant}>
          <Container>
            {isCardGrid ? (
              <div
                className={`grid grid-cols-1 ${
                  section.layout === "grid-3" ? "lg:grid-cols-3" : "lg:grid-cols-2"
                } gap-6 sm:gap-8`}
              >
                {cms.collections.destinations.map((city) => (
                  <div
                    key={city.id}
                    id={city.id}
                    className="group rounded-[20px] bg-[#DDE6DA] border border-[#BFCDBE] p-5 flex flex-col justify-between space-y-5 scroll-mt-32 transition-colors hover:bg-[#D1DDD0]"
                  >
                    <div className="space-y-4">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#0B1E1A]">
                        <Image
                          src={city.imageUrl}
                          alt={city.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-baseline justify-between">
                          <h2 className="font-editorial font-bold text-xl sm:text-2xl text-[#12302A]">
                            {city.name}
                          </h2>
                          <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.16em] text-[#FF2E8A]">
                            {city.hotels.length} Estates
                          </span>
                        </div>
                        <p className="text-xs font-editorial font-semibold italic text-[#1B423A]">{city.tagline}</p>
                        <p className="font-body-lato font-normal text-xs sm:text-sm text-[#183932] leading-relaxed">{city.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <Button href={`/destinations/${city.id}`} variant="primary" size="sm" className="hover:!bg-[#12302A] hover:!text-[#DDE6DA] hover:!border-[#12302A]">
                        Explore {city.hotels.length} {city.hotels.length === 1 ? "Venue" : "Venues"}
                      </Button>
                      <Button href={`/contact?destination=${city.id}`} variant="text" size="sm" className="!text-[#12302A] hover:!text-[#FF2E8A]">
                        Plan in {city.name}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-12 lg:space-y-16">
                {cms.collections.destinations.map((city, index) => {
                  const isEven =
                    section.layout === "split-right" ? index % 2 === 0 : index % 2 === 1;
                  return (
                    <div
                      key={city.id}
                      id={city.id}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-[20px] bg-[#DDE6DA] border border-[#BFCDBE] p-6 sm:p-10 scroll-mt-32"
                    >
                      <div className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                        <div className="relative aspect-[16/10] rounded-[20px] overflow-hidden bg-[#0B1E1A] group">
                          <Image
                            src={city.imageUrl}
                            alt={`${city.name} Destination Wedding by Wedding Flora`}
                            fill
                            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="pt-2.5 flex items-center justify-between font-engraved font-bold text-[10px] uppercase tracking-[0.18em] text-[#1B423A] px-1">
                          <span>{city.vibe}</span>
                          <span>Season: {city.bestSeason}</span>
                        </div>
                      </div>

                      <div className={`lg:col-span-5 space-y-4 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                        <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#FF2E8A] block">
                          0{index + 1} · {city.region}
                        </span>
                        <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-[#12302A] leading-tight">
                          {city.name}
                        </h2>
                        <p className="text-sm font-editorial font-semibold italic text-[#1B423A]">{city.tagline}</p>
                        <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#183932] leading-relaxed">
                          {city.description}
                        </p>
                        <div className="space-y-2 pt-3 border-t border-[#12302A]/15">
                          <p className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#12302A]">
                            Notable Estates ({city.hotels.length} Total):
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-body-lato font-bold text-xs text-[#183932]">
                            {city.venues.map((venue, vIdx) => (
                              <li key={vIdx} className="flex items-start gap-2">
                                <span className="text-[#FF2E8A] font-bold">—</span>
                                <span>{venue}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-2 flex flex-wrap items-center gap-4">
                          <Button href={`/destinations/${city.id}`} variant="primary" size="sm" className="hover:!bg-[#12302A] hover:!text-[#DDE6DA] hover:!border-[#12302A]">
                            View {city.hotels.length} {city.hotels.length === 1 ? "Venue" : "Venues"}
                          </Button>
                          <Button href={`/contact?destination=${city.id}`} variant="text" size="sm" className="!text-[#12302A] hover:!text-[#FF2E8A]">
                            Plan in {city.name}
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Container>
        </Section>
      );
    }

    case "process-steps":
      return (
        <section id="working-process" className="scroll-mt-28">
          <Section variant={section.bgVariant} className="!py-8 sm:!py-10 lg:!py-12">
            <Container>
              <PlanningProcessSection section={section} />
            </Container>
          </Section>
        </section>
      );

    case "process-rituals":
      return (
        <section id="sacred-ceremonies" className="scroll-mt-28">
          <Section variant={section.bgVariant} className="!py-8 sm:!py-10 lg:!py-12">
            <Container>
              <SacredCeremoniesSection section={section} />
            </Container>
          </Section>
        </section>
      );

    case "process-faqs":
      return (
        <section id="faqs" className="scroll-mt-28">
          <Section variant={section.bgVariant} className="!py-8 sm:!py-10 lg:!py-12">
            <Container>
              <RitualsFaqSection section={section} />
            </Container>
          </Section>
        </section>
      );

    case "gallery-grid": {
      const cols =
        section.columns ??
        (section.layout === "grid-4" ? 4 : section.layout === "grid-2" ? 2 : 3);
      return (
        <Section variant={section.bgVariant}>
          <Container>
            <Suspense
              fallback={
                <div className="py-20 text-center flex flex-col items-center justify-center space-y-3">
                  <div className="w-6 h-6 rounded-full border-2 border-[#FF2E8A] border-t-transparent animate-spin" />
                  <p className="text-[11px] uppercase tracking-[0.25em] text-[#B8C9B3]">
                    Loading Visual Archives...
                  </p>
                </div>
              }
            >
              <GalleryGrid mode={galleryMode ?? "all"} columns={cols} />
            </Suspense>
          </Container>
        </Section>
      );
    }

    case "celebrations-stories":
      return (
        <Section variant={section.bgVariant}>
          <Container>
            <SectionHeading
              align="left"
              eyebrow={c.eyebrow || "Real Destination Weddings"}
              title={c.title || "Real Wedding Stories"}
              subtitle={c.subtitle}
            />
            <div className="space-y-16 sm:space-y-24 pt-4">
              {cms.collections.celebrations.map((story) => (
                <article
                  key={story.id}
                  id={story.slug}
                  className="rounded-[20px] bg-[#DDE6DA] border border-[#BFCDBE] p-6 sm:p-10 space-y-10"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-6 space-y-3.5">
                      <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#FF2E8A]">
                        {story.venue} · {story.location} · {story.season} · {story.guestCount}
                      </p>
                      <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#12302A] leading-tight">
                        {story.title}
                      </h2>
                      <p className="font-script font-bold text-2xl sm:text-3xl text-[#1B423A]">
                        {story.couple} — {story.tagline}
                      </p>
                      <div className="space-y-2.5 pt-1 font-body-lato font-normal text-[#183932] text-sm sm:text-[15px] leading-relaxed">
                        {story.narrative.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden bg-[#0B1E1A] group">
                        <Image
                          src={story.coverImage}
                          alt={story.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="py-4 border-y border-[#12302A]/15">
                    <h4 className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#1B423A] mb-2.5">
                      Ceremony Highlights
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {story.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="font-body-lato font-bold text-xs text-[#12302A] flex items-start gap-2">
                          <span className="text-[#FF2E8A] font-bold shrink-0">—</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {story.gallery.length > 0 && (
                    <div>
                      <h4 className="font-editorial font-bold text-xl text-[#12302A] mb-3">
                        Wedding Photo Highlights · {story.couple}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {story.gallery.map((photo, gIdx) => (
                          <div key={gIdx} className="group space-y-1.5">
                            <div className="relative aspect-[4/3] rounded-[16px] overflow-hidden bg-[#0B1E1A]">
                              <Image
                                src={photo.url}
                                alt={photo.caption}
                                fill
                                sizes="(max-width: 640px) 100vw, 25vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            </div>
                            <p className="font-body-lato font-semibold text-xs text-[#183932]">{photo.caption}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-5 rounded-[16px] border-l-4 border-[#FF2E8A] bg-[#FFFFFF]">
                    <blockquote className="font-editorial font-bold text-lg sm:text-xl text-[#12302A] italic leading-relaxed">
                      &ldquo;{story.quote.text}&rdquo;
                    </blockquote>
                    <p className="text-[10.5px] font-engraved font-bold uppercase tracking-[0.2em] text-[#1B423A] mt-2">
                      — {story.quote.author}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </Section>
      );

    case "celebrations-reels": {
      const limit = section.itemLimit ?? 3;
      const cols = section.columns ?? (section.layout === "grid-2" ? 2 : 3);
      return (
        <Section variant={section.bgVariant}>
          <Container>
            <SectionHeading
              align="center"
              eyebrow={c.eyebrow || "Motion Reels"}
              title={c.title || "Living Celebration Films"}
              subtitle={c.subtitle}
            />
            <div className={`grid grid-cols-1 ${cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3"} gap-8 pt-2`}>
              {cms.collections.gallery.slice(0, limit).map((item) => (
                <div key={item.id} className="space-y-3 group">
                  <div className="relative aspect-[9/16] max-h-[460px] w-full overflow-hidden rounded-[20px] bg-[#000000]">
                    {item.videoUrl ? (
                      <video
                        src={item.videoUrl}
                        poster={item.imageUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        controlsList="nodownload"
                        disablePictureInPicture
                        onContextMenu={(e) => e.preventDefault()}
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                    )}
                  </div>
                  <div className="space-y-0.5 px-1">
                    <p className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#FF2E8A]">
                      {item.category} · {item.year}
                    </p>
                    <h4 className="font-editorial font-bold text-lg text-[#FFFFFF]">
                      {item.title}
                    </h4>
                    <p className="font-body-lato font-semibold text-xs text-[#B8C9B3]">{item.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      );
    }

    case "blog-grid":
      return (
        <Section variant={section.bgVariant}>
          <Container>
            <BlogGrid columns={section.layout === "grid-2" ? 2 : 3} />
          </Container>
        </Section>
      );

    case "contact-main": {
      const formRight = section.layout === "split-right";
      return (
        <Section variant={section.bgVariant}>
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className={`lg:col-span-7 ${formRight ? "lg:order-2" : "lg:order-1"}`}>
                <Suspense
                  fallback={
                    <div className="p-12 text-center text-[#838383]">
                      Loading enquiry form...
                    </div>
                  }
                >
                  <EnquiryForm />
                </Suspense>
              </div>

              <div className={`lg:col-span-5 space-y-8 ${formRight ? "lg:order-1" : "lg:order-2"}`}>
                <div className="twf-gold-rim p-7 bg-[#0B1E1A] text-[#FFFFFF] rounded-[20px] border border-[#DDE6DA]/15 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FF2E8A]/20 flex items-center justify-center text-[#FF2E8A]">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#DDE6DA] block">
                        {c.badgeText || "Direct Desk"}
                      </span>
                      <h4 className="font-editorial font-bold text-xl text-[#FFFFFF]">
                        {c.title || "WhatsApp Concierge"}
                      </h4>
                    </div>
                  </div>
                  <p className="font-body-lato font-normal text-xs sm:text-[13px] text-[#DDE6DA] leading-relaxed">{c.subtitle}</p>
                  <a
                    href={cms.site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FF2E8A] hover:bg-[#DDE6DA] text-[#FFFFFF] hover:text-[#12302A] font-engraved font-bold text-[11px] uppercase tracking-[0.14em] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Message on WhatsApp ({cms.site.contact.phone})</span>
                  </a>
                </div>

                <div className="rounded-[18px] bg-[#DDE6DA] border border-[#BFCDBE] p-6 space-y-4">
                  <h4 className="font-editorial font-bold text-2xl text-[#12302A]">
                    Visit or Call Our Jaipur Office
                  </h4>
                  <div className="space-y-3.5 text-sm text-[#183932] font-body-lato">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#FF2E8A] shrink-0 mt-1" />
                      <div>
                        <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#1B423A] block">
                          Jaipur Studio
                        </span>
                        <p className="text-[#12302A] font-normal text-xs sm:text-sm leading-relaxed">
                          {cms.site.contact.address}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#FF2E8A] shrink-0 mt-1" />
                      <div>
                        <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#1B423A] block">
                          Direct Telephone
                        </span>
                        <a
                          href={`tel:${cms.site.contact.phone.replace(/[^0-9+]/g, "")}`}
                          className="hover:text-[#FF2E8A] transition-colors font-bold text-[#12302A] text-xs sm:text-sm"
                        >
                          {cms.site.contact.phone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#FF2E8A] shrink-0 mt-1" />
                      <div>
                        <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#1B423A] block">
                          Enquiries
                        </span>
                        <a
                          href={`mailto:${cms.site.contact.email}`}
                          className="hover:text-[#FF2E8A] transition-colors font-bold text-[#12302A] text-xs sm:text-sm"
                        >
                          {cms.site.contact.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <InstagramIcon className="w-4 h-4 text-[#FF2E8A] shrink-0 mt-1" />
                      <div>
                        <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#1B423A] block">
                          Instagram
                        </span>
                        <a
                          href={cms.site.contact.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#FF2E8A] transition-colors font-bold text-[#12302A] text-xs sm:text-sm"
                        >
                          @{cms.site.contact.instagramHandle}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#FF2E8A] shrink-0 mt-1" />
                      <div>
                        <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#1B423A] block">
                          Appointments
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-[#12302A]">{cms.site.contact.consultationHours}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {cms.site.contact.mapsEmbedUrl && (
                  <div className="space-y-3">
                    <div className="overflow-hidden rounded-[20px] border border-[#DDE6DA]/25">
                      <iframe
                        title="Wedding Flora Office Map"
                        src={cms.site.contact.mapsEmbedUrl}
                        width="100%"
                        height="190"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="w-full h-48"
                      />
                    </div>
                    <a
                      href={cms.site.contact.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-engraved font-bold text-[10.5px] uppercase tracking-[0.16em] text-[#DDE6DA] hover:text-[#FF2E8A] transition-colors"
                    >
                      <span>Open Directions</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                {c.extraNote && (
                  <p className="font-body-lato text-xs text-[#B8C9B3] italic border-t border-[#DDE6DA]/20 pt-4">
                    {c.extraNote}
                  </p>
                )}
              </div>
            </div>
          </Container>
        </Section>
      );
    }

    case "page-cta":
      return <PageCtaBlock section={section} />;

    default:
      return <CustomSectionRenderer section={section} />;
  }
}
