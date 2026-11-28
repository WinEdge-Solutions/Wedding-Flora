"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig, PillarCardItem } from "@/lib/cms/types";
import { Award, Compass, Crown, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

const PILLAR_ICONS: Record<PillarCardItem["icon"], React.ReactNode> = {
  crown: <Crown className="w-4 h-4 text-[#6E5F46]" />,
  sparkles: <Sparkles className="w-4 h-4 text-[#6E5F46]" />,
  heart: <HeartHandshake className="w-4 h-4 text-[#6E5F46]" />,
  compass: <Compass className="w-4 h-4 text-[#6E5F46]" />,
  award: <Award className="w-4 h-4 text-[#6E5F46]" />,
  shield: <ShieldCheck className="w-4 h-4 text-[#6E5F46]" />,
};

export function PageHeroBlock({ section }: { section: PageSectionConfig }) {
  const cms = useCms();
  const c = section.content;
  const isLeft = section.layout === "left-aligned";
  const isCharcoal = section.bgVariant === "charcoal";

  return (
    <section
      className={`relative py-16 sm:py-24 overflow-hidden border-b ${
        isCharcoal
          ? "atelier-gradient-charcoal text-[#F5F0E8] border-[#F5F0E8]/10"
          : section.bgVariant === "cream"
            ? "atelier-gradient-linen text-[#1C1C1E] border-[#9B8B6E]/20"
            : "atelier-gradient-stationery text-[#1C1C1E] border-[#9B8B6E]/20"
      }`}
    >
      <Container className={`relative z-10 ${isLeft ? "text-left" : "text-center"}`}>
        <div className={`max-w-3xl space-y-4 sm:space-y-5 ${isLeft ? "" : "mx-auto"}`}>
          {c.showCrest && (
            <div className={`flex -mb-1 ${isLeft ? "justify-start" : "justify-center"}`}>
              <div className="relative w-11 h-11 sm:w-14 sm:h-14 shrink-0">
                <Image
                  src={cms.site.logoEmblemUrl}
                  alt={`${cms.site.name} Crest`}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          )}

          {c.eyebrow && (
            <p
              className={`font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] font-medium ${
                isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"
              }`}
            >
              {c.eyebrow}
            </p>
          )}

          {c.title && (
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-light tracking-[0.015em] leading-[1.12]">
              {c.title}{" "}
              {c.titleHighlight && (
                <>
                  <br className="hidden sm:block" />
                  <span
                    className={`font-serif font-normal italic ${
                      isCharcoal ? "text-[#E8D5CC]" : "text-[#6E5F46]"
                    }`}
                  >
                    {c.titleHighlight}
                  </span>
                </>
              )}
              {c.titleSuffix ? ` ${c.titleSuffix}` : ""}
            </h1>
          )}

          {c.showDivider && (
            <div className={isLeft ? "flex justify-start" : "flex justify-center"}>
              <Divider variant="gold" className="w-16 my-3" />
            </div>
          )}

          {c.subtitle && (
            <p
              className={`font-sans text-sm sm:text-base lg:text-[17px] font-normal leading-[1.75] max-w-2xl ${
                isCharcoal ? "text-[#F5F0E8]/75" : "text-[#686157]"
              } ${isLeft ? "" : "mx-auto"}`}
            >
              {c.subtitle}
            </p>
          )}

          {c.stats && c.stats.length > 0 && (
            <div
              className={`pt-4 flex flex-wrap items-center gap-6 sm:gap-10 text-xs ${
                isLeft ? "justify-start" : "justify-center"
              }`}
            >
              {c.stats.map((stat, idx) => (
                <div key={idx} className="flex items-baseline gap-2">
                  <span
                    className={`font-serif text-xl sm:text-2xl font-normal ${
                      isCharcoal ? "text-[#F5F0E8]" : "text-[#1C1C1E]"
                    }`}
                  >
                    {stat.value}
                  </span>
                  <span
                    className={`text-[10.5px] uppercase tracking-[0.18em] ${
                      isCharcoal ? "text-[#B5A48B]" : "text-[#686157]"
                    }`}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

export function PageCtaBlock({ section }: { section: PageSectionConfig }) {
  const c = section.content;
  const isCharcoal = section.bgVariant === "charcoal";

  return (
    <Section variant={section.bgVariant} className="text-center border-t border-[#9B8B6E]/20">
      <Container size="narrow" className="relative z-10 space-y-5">
        {c.eyebrow && (
          <p
            className={`font-sans text-[10.5px] uppercase tracking-[0.28em] font-medium ${
              isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"
            }`}
          >
            {c.eyebrow}
          </p>
        )}

        {c.title && (
          <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.15]">
            {c.title}{" "}
            {c.titleHighlight && (
              <span className={`italic ${isCharcoal ? "text-[#E8D5CC]" : "text-[#6E5F46]"}`}>
                {c.titleHighlight}
              </span>
            )}
          </h2>
        )}

        {c.subtitle && (
          <p
            className={`font-sans text-sm sm:text-base font-normal max-w-xl mx-auto leading-[1.75] ${
              isCharcoal ? "text-[#F5F0E8]/75" : "text-[#686157]"
            }`}
          >
            {c.subtitle}
          </p>
        )}

        {(c.primaryCtaLabel || c.secondaryCtaLabel) && (
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            {c.primaryCtaLabel && c.primaryCtaHref && (
              <Button
                href={c.primaryCtaHref}
                variant="primary"
                size="lg"
                className={
                  isCharcoal
                    ? "!bg-[#F5F0E8] !text-[#1C1C1E] !border-[#F5F0E8] hover:!bg-[#E8D5CC]"
                    : ""
                }
              >
                {c.primaryCtaLabel}
              </Button>
            )}
            {c.secondaryCtaLabel && c.secondaryCtaHref && (
              <Button
                href={c.secondaryCtaHref}
                variant="outline"
                size="lg"
                className={
                  isCharcoal
                    ? "!border-[#F5F0E8]/35 !text-[#F5F0E8] hover:!bg-[#F5F0E8] hover:!text-[#1C1C1E]"
                    : ""
                }
              >
                {c.secondaryCtaLabel}
              </Button>
            )}
          </div>
        )}
      </Container>
    </Section>
  );
}

export function CustomSectionRenderer({ section }: { section: PageSectionConfig }) {
  const c = section.content;
  const isCharcoal = section.bgVariant === "charcoal";
  const cols = section.columns ?? (section.layout === "grid-4" ? 4 : section.layout === "grid-2" ? 2 : 3);
  const gridColClass =
    cols === 4
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
      : cols === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-3";

  if (section.kind === "custom-banner") {
    return (
      <Section variant={section.bgVariant} className="overflow-hidden">
        <Container size="narrow" className={section.layout === "left-aligned" ? "text-left" : "text-center"}>
          <div className="py-4 sm:py-8 space-y-5">
            {c.eyebrow && (
              <p
                className={`font-sans text-[10.5px] uppercase tracking-[0.28em] font-medium ${
                  isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"
                }`}
              >
                {c.eyebrow}
              </p>
            )}
            {c.title && (
              <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-[0.015em]">
                {c.title}
              </h2>
            )}
            {c.showDivider && (
              <Divider
                variant="gold"
                className={`w-16 my-3 ${section.layout === "left-aligned" ? "" : "mx-auto"}`}
              />
            )}
            {c.subtitle && (
              <p
                className={`font-sans text-sm sm:text-base leading-[1.75] max-w-2xl ${
                  isCharcoal ? "text-[#F5F0E8]/75" : "text-[#686157]"
                } ${section.layout === "left-aligned" ? "" : "mx-auto"}`}
              >
                {c.subtitle}
              </p>
            )}
            {c.paragraphs?.map((p, idx) => (
              <p
                key={idx}
                className={`font-sans text-sm sm:text-base leading-[1.75] max-w-2xl ${
                  isCharcoal ? "text-[#F5F0E8]/75" : "text-[#686157]"
                } ${section.layout === "left-aligned" ? "" : "mx-auto"}`}
              >
                {p}
              </p>
            ))}
            {(c.primaryCtaLabel || c.secondaryCtaLabel) && (
              <div
                className={`pt-3 flex flex-wrap items-center gap-4 ${
                  section.layout === "left-aligned" ? "justify-start" : "justify-center"
                }`}
              >
                {c.primaryCtaLabel && c.primaryCtaHref && (
                  <Button href={c.primaryCtaHref} variant="primary" size="md">
                    {c.primaryCtaLabel}
                  </Button>
                )}
                {c.secondaryCtaLabel && c.secondaryCtaHref && (
                  <Button href={c.secondaryCtaHref} variant="outline" size="md">
                    {c.secondaryCtaLabel}
                  </Button>
                )}
              </div>
            )}
          </div>
        </Container>
      </Section>
    );
  }

  if (section.kind === "custom-split") {
    const mediaRight = section.layout === "split-right";
    return (
      <Section variant={section.bgVariant}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className={`lg:col-span-6 ${mediaRight ? "lg:order-2" : "lg:order-1"}`}>
              <div
                className="relative aspect-[4/3] overflow-hidden bg-[#EDE8DF]"
                style={{ borderRadius: "var(--wf-radius, 2px)" }}
              >
                {c.videoUrl ? (
                  <video
                    src={c.videoUrl}
                    poster={c.imageUrl}
                    controls
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : c.imageUrl ? (
                  <Image
                    src={c.imageUrl}
                    alt={c.imageAlt || c.title || "Wedding Flora Showcase"}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#EDE8DF] flex items-center justify-center text-xs uppercase tracking-widest text-[#686157]">
                    Add Image or Video in Studio
                  </div>
                )}
              </div>
            </div>

            <div className={`lg:col-span-6 space-y-4 ${mediaRight ? "lg:order-1" : "lg:order-2"}`}>
              {c.eyebrow && (
                <p
                  className={`font-sans text-[10.5px] uppercase tracking-[0.26em] font-medium ${
                    isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"
                  }`}
                >
                  {c.eyebrow}
                </p>
              )}
              {c.title && (
                <h2 className="font-display text-3xl sm:text-4xl font-normal leading-tight">
                  {c.title}
                </h2>
              )}
              {c.subtitle && (
                <p className={`font-sans text-sm sm:text-base leading-relaxed ${isCharcoal ? "text-[#F5F0E8]/80" : "text-[#686157]"}`}>
                  {c.subtitle}
                </p>
              )}
              {c.paragraphs?.map((p, idx) => (
                <p key={idx} className={`font-sans text-sm sm:text-base leading-relaxed ${isCharcoal ? "text-[#F5F0E8]/75" : "text-[#686157]"}`}>
                  {p}
                </p>
              ))}
              {c.primaryCtaLabel && c.primaryCtaHref && (
                <div className="pt-2">
                  <Button href={c.primaryCtaHref} variant="primary" size="md">
                    {c.primaryCtaLabel}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>
    );
  }

  if (section.kind === "custom-gallery-strip") {
    const items = c.mediaGallery ?? [];
    return (
      <Section variant={section.bgVariant}>
        <Container>
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              {c.eyebrow && (
                <p className={`font-sans text-[10.5px] uppercase tracking-[0.26em] font-medium ${isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"}`}>
                  {c.eyebrow}
                </p>
              )}
              {c.title && <h2 className="font-display text-3xl sm:text-4xl font-normal">{c.title}</h2>}
              {c.subtitle && (
                <p className={`font-sans text-sm sm:text-base ${isCharcoal ? "text-[#F5F0E8]/75" : "text-[#686157]"}`}>
                  {c.subtitle}
                </p>
              )}
            </div>

            <div className={`grid ${gridColClass} gap-6`}>
              {items.map((item, idx) => (
                <div key={idx} className="space-y-2.5 group">
                  <div
                    className="relative aspect-[4/3] overflow-hidden bg-[#EDE8DF]"
                    style={{ borderRadius: "var(--wf-radius, 2px)" }}
                  >
                    <Image
                      src={item.url}
                      alt={item.caption || `Gallery visual ${idx + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  {item.caption && (
                    <p className={`text-xs ${isCharcoal ? "text-[#F5F0E8]/75" : "text-[#686157]"}`}>
                      {item.caption}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    );
  }

  // custom-cards
  return (
    <Section variant={section.bgVariant}>
      <Container>
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            {c.eyebrow && (
              <p className={`font-sans text-[10.5px] uppercase tracking-[0.26em] font-medium ${isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"}`}>
                {c.eyebrow}
              </p>
            )}
            {c.title && <h2 className="font-display text-3xl sm:text-4xl font-normal">{c.title}</h2>}
            {c.subtitle && (
              <p className={`font-sans text-sm sm:text-base ${isCharcoal ? "text-[#F5F0E8]/75" : "text-[#686157]"}`}>
                {c.subtitle}
              </p>
            )}
          </div>

          <div className={`grid ${gridColClass} gap-8`}>
            {(c.cards ?? []).map((card, idx) => (
              <div
                key={idx}
                className={`border-t pt-6 space-y-3 ${
                  isCharcoal ? "border-[#F5F0E8]/15" : "border-[#9B8B6E]/25"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {PILLAR_ICONS[card.icon] ?? PILLAR_ICONS.sparkles}
                  <h3 className="font-serif text-xl font-normal">{card.title}</h3>
                </div>
                <p className={`font-sans text-sm leading-relaxed ${isCharcoal ? "text-[#F5F0E8]/75" : "text-[#686157]"}`}>
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {c.primaryCtaLabel && c.primaryCtaHref && (
            <div className="text-center pt-2">
              <Link
                href={c.primaryCtaHref}
                className="inline-flex items-center px-7 py-3 bg-[#1C1C1E] text-[#F5F0E8] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#2C2C2C] transition-colors rounded-[2px]"
              >
                {c.primaryCtaLabel}
              </Link>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
