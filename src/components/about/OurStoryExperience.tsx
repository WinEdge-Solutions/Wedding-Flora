"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { useCms } from "@/components/cms/CmsProvider";

interface SceneImage {
  src: string;
  alt: string;
  caption?: string;
}

type SceneLayout =
  | "split-layered"
  | "duality-pair"
  | "cinema-triptych"
  | "detail-collage"
  | "personal-quote"
  | "finale-dark";

interface StoryScene {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  closingLine: string;
  layout: SceneLayout;
  images: SceneImage[];
}

const STORY_SCENES: StoryScene[] = [
  {
    id: "scene-01",
    num: "01",
    title: "The Beginning",
    subtitle: "July 2014",
    paragraphs: [
      "It all began in July 2014, with a little more than just an idea. It began with enthusiasm, a vision, and a simple desire — to bring people together in the most beautiful way possible.",
    ],
    closingLine:
      "We didn't start with the thought of creating grand weddings. We started with the thought of creating happy ones.",
    layout: "split-layered",
    images: [
      {
        src: "/images/hero/varmala-exchange.jpg",
        alt: "Bride and groom exchanging floral garlands during a warm Wedding Flora celebration",
        caption: "July 2014 · Where it began",
      },
      {
        src: "/images/rituals/pinterest-ritual-varmala.jpg",
        alt: "Fresh marigold and rose floral garland ceremony detail",
        caption: "Pure emotion",
      },
    ],
  },
  {
    id: "scene-02",
    num: "02",
    title: "The Vision",
    subtitle: "Every Wedding Matters",
    paragraphs: [
      "Big or small, intimate or extravagant, every wedding deserved to feel extraordinary.",
      "For us, it was never about how many guests attended or how grand the celebration looked. It was about the smiles, the emotions, the families coming together and the memories being made.",
    ],
    closingLine: "Because every love story deserves its own beautiful celebration.",
    layout: "duality-pair",
    images: [
      {
        src: "/images/rituals/pinterest-ritual-haldi.jpg",
        alt: "Intimate sunlit Haldi ceremony surrounded by smiling family members",
        caption: "Intimate Gatherings",
      },
      {
        src: "/images/service-crystal-reception.jpg",
        alt: "Grand candlelit reception dining hall arranged with floral centerpieces",
        caption: "Grand Celebrations",
      },
    ],
  },
  {
    id: "scene-03",
    num: "03",
    title: "The Journey",
    subtitle: "From Dreams to Celebrations",
    paragraphs: [
      "One celebration led to another. One family became many. And every wedding taught us something new.",
      "From understanding little details to bringing elaborate visions to life, we slowly turned our passion into a craft.",
    ],
    closingLine:
      "What started as enthusiasm became experience. What started as a vision became Wedding Flora.",
    layout: "cinema-triptych",
    images: [
      {
        src: "/images/services/service-destination-management.webp",
        alt: "Heritage palace courtyard transformed into a celebration venue by Wedding Flora",
        caption: "From Passion to Craft",
      },
      {
        src: "/images/service-varmala-mandap.jpg",
        alt: "Handcrafted floral mandap under open skies",
        caption: "Floral Craft",
      },
      {
        src: "/images/service-sangeet-dance.jpg",
        alt: "Joyful Sangeet evening celebration with stage lighting",
        caption: "Evening Staging",
      },
      {
        src: "/images/rituals/pinterest-ritual-mehendi.jpg",
        alt: "Vibrant daytime Mehendi celebration with marigold accents",
        caption: "Sacred Details",
      },
    ],
  },
  {
    id: "scene-04",
    num: "04",
    title: "The Evolution",
    subtitle: "Growing With Every Story",
    paragraphs: [
      "Over the years, we have grown, evolved and learned to see weddings beyond just celebrations.",
      "We began understanding that behind every event is a story, behind every detail is an emotion, and behind every perfect moment is a thousand little things coming together.",
    ],
    closingLine:
      "And that's where our love for creating experiences truly found its place.",
    layout: "detail-collage",
    images: [
      {
        src: "/images/rituals/pinterest-ritual-ganesh.jpg",
        alt: "Sacred Ganesh Puja morning setup with brass lamps and fresh blooms",
        caption: "Story in Every Ritual",
      },
      {
        src: "/images/services/pinterest-slide-welcome.jpg",
        alt: "Warm traditional guest welcome with fresh floral garlands",
        caption: "A Thousand Little Details",
      },
    ],
  },
  {
    id: "scene-05",
    num: "05",
    title: "The Philosophy",
    subtitle: "It's Always Personal",
    paragraphs: [
      "No two love stories are alike. So why should two weddings be?",
      "We believe every celebration should reflect the people at its heart — their personalities, their traditions, their dreams and everything that makes their story unique.",
    ],
    closingLine:
      "For us, it's not just about creating beautiful spaces. It's about creating moments that stay long after the celebrations are over.",
    layout: "personal-quote",
    images: [
      {
        src: "/images/services/pinterest-slide-couple.jpg",
        alt: "Candid portrait of a couple smiling together on their wedding day",
        caption: "Reflective of You",
      },
      {
        src: "/images/services/pinterest-slide-mandap.jpg",
        alt: "Bespoke floral mandap designed around a couple's personal palette",
        caption: "Spaces That Hold Memories",
      },
    ],
  },
  {
    id: "scene-06",
    num: "06",
    title: "The Story Continues",
    subtitle: "And We're Just Getting Started",
    paragraphs: [
      "Today, as we look back at where it all began, one thing remains unchanged — the excitement of making someone's big day truly special.",
      "The scale may have grown, the experiences may have evolved, but the reason we started remains the same.",
    ],
    closingLine:
      "To celebrate love. To bring people together. And to make memories that last a lifetime.",
    layout: "finale-dark",
    images: [
      {
        src: "/images/hero/hero-slide-5.jpg",
        alt: "Joyful wedding celebration under warm evening lights with Wedding Flora",
        caption: "Memories That Last a Lifetime",
      },
    ],
  },
];

const FADE_UP = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

function SceneCopy({ scene, dark = false }: { scene: StoryScene; dark?: boolean }) {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <p
          className={`font-engraved font-bold text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] ${
            dark ? "text-[#F8E5C1]" : "text-[#FF3333]"
          }`}
        >
          Scene {scene.num} — {scene.title}
        </p>
        <h2
          className={`font-editorial font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-tight ${
            dark ? "text-[#FFFFFF]" : "text-[#000000]"
          }`}
        >
          {scene.subtitle}
        </h2>
      </div>

      <div className="space-y-3 pt-1">
        {scene.paragraphs.map((text, idx) => (
          <p
            key={idx}
            className={`font-body-lato font-normal text-sm sm:text-[15.5px] leading-[1.75] ${
              dark ? "text-[#E5E5E5]" : "text-[#262626]"
            }`}
          >
            {text}
          </p>
        ))}
      </div>

      <blockquote
        className={`border-l-2 pl-4 py-0.5 font-editorial font-semibold italic text-lg sm:text-xl leading-snug ${
          dark
            ? "border-[#FF3333] text-[#F8E5C1]"
            : "border-[#FF3333] text-[#000000]"
        }`}
      >
        {scene.closingLine}
      </blockquote>
    </div>
  );
}

function SceneVisual({ scene }: { scene: StoryScene }) {
  const [primary, secondary, third, fourth] = scene.images;

  switch (scene.layout) {
    case "split-layered":
      return (
        <div className="relative">
          <span
            aria-hidden="true"
            className="hidden sm:block font-editorial font-bold text-[110px] xl:text-[138px] leading-none text-[#000000]/[0.05] select-none absolute -top-12 -right-2 pointer-events-none"
          >
            2014
          </span>
          <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-end relative z-10">
            <div className="col-span-8 relative aspect-[4/5] rounded-[20px] overflow-hidden bg-[#F2F2F2] group">
              <Image
                src={primary.src}
                alt={primary.alt}
                fill
                sizes="(max-width: 1024px) 66vw, 34vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            {secondary && (
              <div className="col-span-4 space-y-2.5">
                <div className="relative aspect-[3/4] rounded-[16px] overflow-hidden bg-[#F2F2F2] group">
                  <Image
                    src={secondary.src}
                    alt={secondary.alt}
                    fill
                    sizes="(max-width: 1024px) 33vw, 18vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                {primary.caption && (
                  <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.16em] text-[#736755] pl-0.5">
                    {primary.caption}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      );

    case "duality-pair":
      return (
        <div className="grid grid-cols-2 gap-4">
          {scene.images.map((img) => (
            <div key={img.src} className="space-y-2 group">
              <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden bg-[#F2F2F2]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 48vw, 26vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              {img.caption && (
                <p className="font-engraved font-bold text-[10px] uppercase tracking-[0.16em] text-[#736755] text-center">
                  {img.caption}
                </p>
              )}
            </div>
          ))}
        </div>
      );

    case "cinema-triptych":
      return (
        <div className="space-y-4">
          <div className="relative aspect-[16/9] w-full rounded-[20px] overflow-hidden bg-[#000000] group">
            <Image
              src={primary.src}
              alt={primary.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 72vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {[secondary, third, fourth].filter(Boolean).map((img) => (
              <div key={img.src} className="space-y-1.5 group">
                <div className="relative aspect-[4/3] rounded-[14px] overflow-hidden bg-[#F2F2F2]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 32vw, 22vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                {img.caption && (
                  <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.14em] text-[#736755] text-center truncate">
                    {img.caption}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      );

    case "detail-collage":
      return (
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-7 relative aspect-[4/5] rounded-[20px] overflow-hidden bg-[#F2F2F2] group">
            <Image
              src={primary.src}
              alt={primary.alt}
              fill
              sizes="(max-width: 1024px) 58vw, 30vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          {secondary && (
            <div className="col-span-5 space-y-3">
              <div className="relative aspect-square rounded-[20px] overflow-hidden bg-[#F2F2F2] group">
                <Image
                  src={secondary.src}
                  alt={secondary.alt}
                  fill
                  sizes="(max-width: 1024px) 40vw, 22vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="rounded-[14px] bg-[#F2F2F2] border border-[#E5E5E5] p-3.5 space-y-1">
                <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.16em] text-[#FF3333]">
                  Every Perfect Moment
                </p>
                <p className="font-editorial font-semibold italic text-xs sm:text-sm text-[#000000]">
                  Story · Emotion · A thousand little things coming together
                </p>
              </div>
            </div>
          )}
        </div>
      );

    case "personal-quote":
      return (
        <div className="grid grid-cols-2 gap-4">
          {scene.images.map((img, i) => (
            <div
              key={img.src}
              className={`space-y-2 group ${i === 1 ? "sm:pt-8" : ""}`}
            >
              <div className="relative aspect-[3/4] rounded-[20px] overflow-hidden bg-[#F2F2F2]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 48vw, 26vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              {img.caption && (
                <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.16em] text-[#736755] text-center">
                  {img.caption}
                </p>
              )}
            </div>
          ))}
        </div>
      );

    case "finale-dark":
      return (
        <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#141414] group">
          <Image
            src={primary.src}
            alt={primary.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 44vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="trailer-content-wrap absolute inset-0 pointer-events-none" />
          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[#FFFFFF]">
            <span className="font-script text-2xl text-[#F8E5C1]">Since July 2014</span>
            <span className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.18em] text-[#FFFFFF]/80">
              Wedding Flora
            </span>
          </div>
        </div>
      );
  }
}

function SceneSection({ scene }: { scene: StoryScene }) {
  if (scene.layout === "cinema-triptych") {
    return (
      <motion.section
        id={scene.id}
        data-scene={scene.id}
        {...FADE_UP}
        className="scroll-mt-32 space-y-7"
      >
        <div className="max-w-3xl">
          <SceneCopy scene={scene} />
        </div>
        <SceneVisual scene={scene} />
      </motion.section>
    );
  }

  if (scene.layout === "personal-quote") {
    return (
      <motion.section
        id={scene.id}
        data-scene={scene.id}
        {...FADE_UP}
        className="scroll-mt-32 rounded-[20px] bg-[#F2F2F2] border border-[#E5E5E5] p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <SceneVisual scene={scene} />
          </div>
          <div className="lg:col-span-6">
            <SceneCopy scene={scene} />
          </div>
        </div>
      </motion.section>
    );
  }

  if (scene.layout === "finale-dark") {
    return (
      <motion.section
        id={scene.id}
        data-scene={scene.id}
        {...FADE_UP}
        className="twf-gold-rim scroll-mt-32 rounded-[20px] bg-[#000000] text-[#FFFFFF] p-6 sm:p-10 lg:p-12 space-y-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <SceneCopy scene={scene} dark />
          </div>
          <div className="lg:col-span-6">
            <SceneVisual scene={scene} />
          </div>
        </div>

        <div className="pt-6 border-t border-[#FFFFFF]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-body-lato text-xs sm:text-sm text-[#D4D4D4]">
            Planning an upcoming celebration? Let&apos;s write your chapter together.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="wf-roll-btn inline-flex items-center justify-center rounded-full bg-[#FF3333] hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#000000] px-6 py-2.5 font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors"
            >
              <span className="wf-roll-inner">
                <span>
                  Start Your Story <ArrowRight size={13} />
                </span>
                <span>
                  Start Your Story <ArrowRight size={13} />
                </span>
              </span>
            </Link>
            <Link
              href="/about/director"
              className="inline-flex items-center justify-center rounded-full border border-[#FFFFFF]/30 hover:border-[#F8E5C1] text-[#FFFFFF] hover:text-[#F8E5C1] px-5 py-2.5 font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors"
            >
              Meet Our Director
            </Link>
          </div>
        </div>
      </motion.section>
    );
  }

  const imageFirst = scene.layout === "duality-pair";

  return (
    <motion.section
      id={scene.id}
      data-scene={scene.id}
      {...FADE_UP}
      className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      <div className={`lg:col-span-6 ${imageFirst ? "lg:order-1" : "lg:order-2"}`}>
        <SceneVisual scene={scene} />
      </div>
      <div className={`lg:col-span-6 ${imageFirst ? "lg:order-2" : "lg:order-1"}`}>
        <SceneCopy scene={scene} />
      </div>
    </motion.section>
  );
}

export function OurStoryExperience() {
  const cms = useCms();
  const [activeSceneId, setActiveSceneId] = useState<string>(STORY_SCENES[0].id);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-scene]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-scene");
            if (id) setActiveSceneId(id);
          }
        });
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const jumpToScene = (id: string) => {
    setActiveSceneId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="bg-[#FAFAFA] text-[#000000] relative">
      {/* Editorial Prologue Header */}
      <section className="pt-8 pb-8 sm:pt-11 sm:pb-10 border-b border-[#E5E5E5] bg-[#FAFAFA]">
        <Container className="text-center">
          <div className="max-w-3xl mx-auto space-y-3">
            <p className="font-engraved font-bold text-[10.5px] sm:text-xs uppercase tracking-[0.24em] text-[#736755]">
              Our Story · Est. July 2014
            </p>
            <h1 className="font-editorial font-bold text-3xl sm:text-5xl lg:text-[52px] text-[#000000] leading-[1.08] tracking-tight">
              Crafting Happy Weddings{" "}
              <span className="italic font-bold text-[#FF3333]">Since July 2014.</span>
            </h1>
            <p className="font-script text-2xl sm:text-[28px] text-[#6E6352] leading-snug">
              &ldquo;What started as enthusiasm became experience. What started as a vision became {cms.site.name}.&rdquo;
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => jumpToScene("scene-01")}
                className="gap-2"
              >
                <span>Begin at Scene 01</span>
                <ArrowDown size={13} />
              </Button>
              <Button href="/about/director" variant="outline" size="sm">
                Meet Our Director
              </Button>
            </div>
          </div>

          <div className="relative mt-7 sm:mt-9 aspect-[16/8] sm:aspect-[21/9] w-full rounded-[20px] overflow-hidden bg-[#000000]">
            <Image
              src="/images/hero/hero-slide-1.jpg"
              alt="Wedding Flora celebration courtyard bathed in warm evening light"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1216px"
              className="object-cover"
            />
            <div className="trailer-content-wrap absolute inset-0 pointer-events-none" />
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-left text-[#FFFFFF]">
              <p className="font-editorial font-semibold italic text-base sm:text-xl text-[#F8E5C1]">
                Six Chapters of {cms.site.name}
              </p>
              <span className="hidden sm:inline font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF]/80">
                July 2014 — Present
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Mobile Compact Scene Jump Bar */}
      <nav
        aria-label="Our Story Scenes"
        className="lg:hidden sticky top-[66px] sm:top-[74px] z-30 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-[#E5E5E5] py-2.5 overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center gap-2 px-4 min-w-max">
          {STORY_SCENES.map((scene) => {
            const active = activeSceneId === scene.id;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => jumpToScene(scene.id)}
                className={`px-3.5 py-1 rounded-full text-[10.5px] font-engraved font-bold whitespace-nowrap transition-colors uppercase tracking-[0.12em] ${
                  active
                    ? "bg-[#000000] text-[#F8E5C1]"
                    : "bg-[#EFEFEF] text-[#333333]"
                }`}
              >
                {scene.num} · {scene.title}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Two-Column Story Canvas */}
      <div className="py-10 sm:py-14">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
            {/* Desktop Sticky Chapter Index */}
            <aside className="twf-gold-rim hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-28 self-start rounded-[18px] bg-[#000000] text-[#FFFFFF] p-5 space-y-5">
              <div className="space-y-3">
                <p className="font-engraved text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#F8E5C1] pb-2.5 border-b border-[#FFFFFF]/15 flex items-center gap-2">
                  <Sparkles size={12} className="text-[#FF3333]" />
                  <span>Our Story · 6 Scenes</span>
                </p>

                <ul className="space-y-1">
                  {STORY_SCENES.map((scene) => {
                    const active = activeSceneId === scene.id;
                    return (
                      <li key={scene.id}>
                        <button
                          type="button"
                          onClick={() => jumpToScene(scene.id)}
                          className={`w-full text-left px-3 py-2.5 rounded-[12px] transition-colors flex items-start gap-2.5 ${
                            active
                              ? "bg-[#FFFFFF]/10 text-[#FFFFFF]"
                              : "text-[#A3A3A3] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/5"
                          }`}
                        >
                          <span
                            className={`font-engraved font-bold text-[10.5px] pt-0.5 shrink-0 ${
                              active ? "text-[#FF3333]" : "text-[#8B8171]"
                            }`}
                          >
                            {scene.num}
                          </span>
                          <span className="min-w-0">
                            <span className="block font-editorial font-bold text-sm leading-tight">
                              {scene.title}
                            </span>
                            <span className="block font-body-lato text-[11px] text-[#A3A3A3] truncate mt-0.5">
                              {scene.subtitle}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#FFFFFF]/15 space-y-2.5">
                <p className="font-body-lato text-xs text-[#D4D4D4] leading-relaxed">
                  Meet the founder who oversees every celebration personally.
                </p>
                <Link
                  href="/about/director"
                  className="inline-flex items-center gap-1.5 font-engraved font-bold text-[10px] uppercase tracking-[0.16em] text-[#F8E5C1] hover:text-[#FF3333] transition-colors"
                >
                  <span>About Director</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </aside>

            {/* Six Editorial Scenes */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-14 sm:space-y-20 min-w-0">
              {STORY_SCENES.map((scene, idx) => (
                <React.Fragment key={scene.id}>
                  <SceneSection scene={scene} />
                  {(idx === 1 || idx === 3) && <Divider variant="ornamental" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </main>
  );
}
