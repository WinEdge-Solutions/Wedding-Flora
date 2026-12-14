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
  crown: <Crown className="w-4 h-4 text-[#FF2E8A]" />,
  sparkles: <Sparkles className="w-4 h-4 text-[#FF2E8A]" />,
  heart: <HeartHandshake className="w-4 h-4 text-[#FF2E8A]" />,
  compass: <Compass className="w-4 h-4 text-[#FF2E8A]" />,
  award: <Award className="w-4 h-4 text-[#FF2E8A]" />,
  shield: <ShieldCheck className="w-4 h-4 text-[#FF2E8A]" />,
};

export function PageHeroBlock({ section }: { section: PageSectionConfig }) {
  const cms = useCms();
  const c = section.content;
  const isLeft = section.layout === "left-aligned";

  return (
    <section className="relative pt-8 pb-10 sm:pt-12 sm:pb-14 bg-[#12302A] border-b border-[#DDE6DA]/15">
      <Container className={isLeft ? "text-left" : "text-center"}>
        <div className={`max-w-3xl space-y-3 ${isLeft ? "" : "mx-auto"}`}>
          {c.showCrest && (
            <div className={`flex pb-1 ${isLeft ? "justify-start" : "justify-center"}`}>
              <div className="relative w-12 h-12 shrink-0 rounded-full bg-[#DDE6DA]/95 p-1.5">
                <Image
                  src={cms.site.logoEmblemUrl}
                  alt={`${cms.site.name} Crest`}
                  fill
                  className="object-contain p-1"
                  priority
                />
              </div>
            </div>
          )}

          {c.eyebrow && (
            <p className="font-engraved font-bold text-[10.5px] sm:text-xs uppercase tracking-[0.22em] text-[#B8C9B3]">
              {c.eyebrow}
            </p>
          )}

          {c.title && (
            <h1 className="font-editorial font-bold text-3xl sm:text-5xl leading-[1.1] tracking-tight text-[#FFFFFF]">
              {c.title}{" "}
              {c.titleHighlight && (
                <>
                  <br className="hidden sm:block" />
                  <span className="italic font-bold text-[#FF2E8A]">{c.titleHighlight}</span>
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
              className={`font-body-lato font-normal text-sm sm:text-[15px] text-[#DDE6DA] leading-relaxed max-w-2xl ${
                isLeft ? "" : "mx-auto"
              }`}
            >
              {c.subtitle}
            </p>
          )}

          {c.stats && c.stats.length > 0 && (
            <div
              className={`pt-3 flex flex-wrap items-center gap-2.5 text-xs ${
                isLeft ? "justify-start" : "justify-center"
              }`}
            >
              {c.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-1.5 rounded-full bg-[#0E2621] border border-[#DDE6DA]/25 text-[#DDE6DA] flex items-center gap-2"
                >
                  <span className="font-engraved font-bold text-[#FF2E8A]">{stat.value}</span>
                  <span className="font-body-lato font-bold text-[#FFFFFF]">{stat.label}</span>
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

  return (
    <Section variant="ivory" className="!py-6 sm:!py-8 lg:!py-9">
      <Container>
        <div className="twf-gold-rim-light rounded-[18px] bg-[#DDE6DA] border border-[#BFCDBE] px-5 py-7 sm:p-9 text-center space-y-3">
          {c.eyebrow && (
            <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#1B423A]">
              {c.eyebrow}
            </p>
          )}

          {c.title && (
            <h2 className="font-editorial font-bold text-2xl sm:text-[34px] text-[#12302A] leading-tight">
              {c.title}{" "}
              {c.titleHighlight && <span className="italic text-[#FF2E8A]">{c.titleHighlight}</span>}
            </h2>
          )}

          {c.subtitle && (
            <p className="font-body-lato font-normal text-xs sm:text-sm text-[#183932] max-w-xl mx-auto leading-relaxed">
              {c.subtitle}
            </p>
          )}

          {(c.primaryCtaLabel || c.secondaryCtaLabel) && (
            <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
              {c.primaryCtaLabel && c.primaryCtaHref && (
                <Button href={c.primaryCtaHref} variant="primary" size="md" className="hover:!bg-[#12302A] hover:!text-[#DDE6DA] hover:!border-[#12302A]">
                  {c.primaryCtaLabel}
                </Button>
              )}
              {c.secondaryCtaLabel && c.secondaryCtaHref && (
                <Button href={c.secondaryCtaHref} variant="outline" size="md" className="!border-[#12302A]/35 !text-[#12302A] hover:!bg-[#12302A] hover:!text-[#DDE6DA]">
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

export function CustomSectionRenderer({ section }: { section: PageSectionConfig }) {
  const c = section.content;
  const cols = section.columns ?? (section.layout === "grid-4" ? 4 : section.layout === "grid-2" ? 2 : 3);
  const gridColClass =
    cols === 4
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
      : cols === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-3";

  if (section.kind === "custom-banner") {
    return (
      <Section variant="ivory">
        <Container size="narrow" className={section.layout === "left-aligned" ? "text-left" : "text-center"}>
          <div className="rounded-[18px] bg-[#DDE6DA] border border-[#BFCDBE] p-6 sm:p-10 space-y-3.5">
            {c.eyebrow && (
              <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#1B423A]">
                {c.eyebrow}
              </p>
            )}
            {c.title && (
              <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#12302A] leading-tight">
                {c.title}
              </h2>
            )}
            {c.subtitle && (
              <p className="font-body-lato font-normal text-xs sm:text-sm text-[#183932] leading-relaxed max-w-2xl mx-auto">
                {c.subtitle}
              </p>
            )}
            {c.paragraphs?.map((p, idx) => (
              <p key={idx} className="font-body-lato font-normal text-xs sm:text-sm text-[#183932] leading-relaxed max-w-2xl mx-auto">
                {p}
              </p>
            ))}
            {(c.primaryCtaLabel || c.secondaryCtaLabel) && (
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                {c.primaryCtaLabel && c.primaryCtaHref && (
                  <Button href={c.primaryCtaHref} variant="primary" size="md" className="hover:!bg-[#12302A] hover:!text-[#DDE6DA] hover:!border-[#12302A]">
                    {c.primaryCtaLabel}
                  </Button>
                )}
                {c.secondaryCtaLabel && c.secondaryCtaHref && (
                  <Button href={c.secondaryCtaHref} variant="outline" size="md" className="!border-[#12302A]/35 !text-[#12302A] hover:!bg-[#12302A] hover:!text-[#DDE6DA]">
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
      <Section variant="ivory">
        <Container>
          <div className="rounded-[18px] bg-[#DDE6DA] border border-[#BFCDBE] p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className={`lg:col-span-6 ${mediaRight ? "lg:order-2" : "lg:order-1"}`}>
              <div className="relative aspect-[16/10] rounded-[16px] overflow-hidden bg-[#0B1E1A]">
                {c.videoUrl ? (
                  <video
                    src={c.videoUrl}
                    poster={c.imageUrl}
                    controls
                    controlsList="nodownload"
                    disablePictureInPicture
                    onContextMenu={(e) => e.preventDefault()}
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
                ) : null}
              </div>
            </div>

            <div className={`lg:col-span-6 space-y-3 ${mediaRight ? "lg:order-1" : "lg:order-2"}`}>
              {c.eyebrow && (
                <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#1B423A]">
                  {c.eyebrow}
                </p>
              )}
              {c.title && (
                <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#12302A] leading-tight">
                  {c.title}
                </h2>
              )}
              {c.subtitle && <p className="font-body-lato font-normal text-xs sm:text-sm text-[#183932]">{c.subtitle}</p>}
              {c.paragraphs?.map((p, idx) => (
                <p key={idx} className="font-body-lato font-normal text-xs sm:text-sm text-[#183932]">
                  {p}
                </p>
              ))}
              {c.primaryCtaLabel && c.primaryCtaHref && (
                <div className="pt-2">
                  <Button href={c.primaryCtaHref} variant="primary" size="md" className="hover:!bg-[#12302A] hover:!text-[#DDE6DA] hover:!border-[#12302A]">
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
      <Section variant="ivory">
        <Container>
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-1.5">
              {c.eyebrow && (
                <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#B8C9B3]">
                  {c.eyebrow}
                </p>
              )}
              {c.title && (
                <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#FFFFFF]">
                  {c.title}
                </h2>
              )}
            </div>

            <div className={`grid ${gridColClass} gap-5`}>
              {items.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="relative aspect-[16/10] rounded-[16px] overflow-hidden bg-[#0E2621]">
                    <Image
                      src={item.url}
                      alt={item.caption || `Gallery visual ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {item.caption && <p className="font-body-lato font-semibold text-xs text-[#DDE6DA]">{item.caption}</p>}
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
    <Section variant="ivory">
      <Container>
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-1.5">
            {c.eyebrow && (
              <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#B8C9B3]">
                {c.eyebrow}
              </p>
            )}
            {c.title && (
              <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#FFFFFF]">
                {c.title}
              </h2>
            )}
          </div>

          <div className={`grid ${gridColClass} gap-5`}>
            {(c.cards ?? []).map((card, idx) => (
              <div key={idx} className="p-5 rounded-[16px] bg-[#DDE6DA] border border-[#BFCDBE] space-y-2.5">
                <div className="flex items-center gap-2.5">
                  {PILLAR_ICONS[card.icon] ?? PILLAR_ICONS.sparkles}
                  <h3 className="font-editorial font-bold text-lg text-[#12302A]">
                    {card.title}
                  </h3>
                </div>
                <p className="font-body-lato font-normal text-xs sm:text-[13px] text-[#183932] leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {c.primaryCtaLabel && c.primaryCtaHref && (
            <div className="text-center pt-1">
              <Link
                href={c.primaryCtaHref}
                className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#FF2E8A] text-[#FFFFFF] hover:bg-[#DDE6DA] hover:text-[#12302A] font-engraved font-bold text-[11px] uppercase tracking-[0.14em] transition-colors"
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
