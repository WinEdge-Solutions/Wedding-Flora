"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import { ChevronLeft, ChevronRight } from "lucide-react";

const WHY_PILLARS = [
  {
    eyebrow: "Personal Attention",
    title: "Planned Around Your Family",
    desc: "Every ritual, menu preference, and ceremony schedule is thoughtfully tailored to fit your family traditions and elders' comfort.",
    image: "/images/rituals/pinterest-ritual-varmala.jpg",
    href: "/about",
  },
  {
    eyebrow: "Custom Wedding Decor",
    title: "Fresh Florals & 3D Previews",
    desc: "See realistic 3D design previews and fabric samples for your floral mandap, sangeet stage, and dinner setup before wedding week starts.",
    image: "/images/service-sangeet-dance.jpg",
    href: "/services",
  },
  {
    eyebrow: "24/7 On-Site Team",
    title: "Always Present, Zero Stress",
    desc: "Dedicated wedding coordinators stay alongside the couple and parents through every function so you never chase a vendor.",
    image: "/images/service-crystal-reception.jpg",
    href: "/working-process",
  },
] as const;

export const TestimonialsSection: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const testimonialsList = cms.collections.testimonials;
  const c = section?.content;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (testimonialsList.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsList.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [testimonialsList.length, isPaused]);

  if (testimonialsList.length === 0) return null;
  const safeIdx = activeIndex < testimonialsList.length ? activeIndex : 0;
  const current = testimonialsList[safeIdx];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonialsList.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonialsList.length - 1 ? 0 : prev + 1));
  };

  return (
    <Section variant="ivory" className="!py-8 sm:!py-10 space-y-12 sm:space-y-16">
      {/* ── Band 9: Notes of Gratitude 50/50 Split Carousel (TWF Style) ── */}
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="space-y-6 sm:space-y-7"
        >
          <SectionHeading
            eyebrow={c?.eyebrow || "Real feedback from families across India & abroad"}
            title={c?.title || "What Our Couples & Parents Say"}
            className="mb-2 sm:mb-4"
          />

          {/* TWF Inverted Top Dot Pagination (#222222 40px pill) */}
          <div className="flex items-center justify-center gap-2">
            {testimonialsList.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View quote by ${item.couple}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === safeIdx ? "w-10 bg-[#222222]" : "w-1.5 bg-[#222222]/40 hover:bg-[#222222]/70"
                }`}
              />
            ))}
          </div>

          <div className="relative flex items-center pt-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous note of gratitude"
              className="hidden sm:flex w-12 h-24 items-center justify-center text-[#000000]/40 hover:text-[#000000] transition-colors shrink-0"
            >
              <ChevronLeft size={28} strokeWidth={1.25} />
            </button>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left 50%: Centered Quote */}
              <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-center text-center px-2 sm:px-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0.35, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0.35, y: -6 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="space-y-4 max-w-md mx-auto"
                  >
                    <blockquote className="font-editorial font-bold italic text-[18px] sm:text-[21px] leading-relaxed text-[#000000]">
                      &ldquo;{current.quote}&rdquo;
                    </blockquote>
                    <div className="space-y-0.5">
                      <p className="font-engraved font-bold text-[12px] uppercase tracking-[0.2em] text-[#000000]">
                        {current.couple}
                      </p>
                      <p className="font-body-lato font-bold text-[12px] tracking-[0.06em] text-[#6E6352]">
                        {current.venue} · {current.location}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right 50%: Rounded-20px Couple Portrait */}
              <div className="lg:col-span-6 order-1 lg:order-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0.45 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.45 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="twf-gold-rim-light relative aspect-[4/3] sm:aspect-[5/4] w-full rounded-[20px] overflow-hidden bg-[#F2F2F2]"
                  >
                    <Image
                      src={current.imageUrl}
                      alt={`${current.couple} at ${current.venue}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next note of gratitude"
              className="hidden sm:flex w-12 h-24 items-center justify-center text-[#000000]/40 hover:text-[#000000] transition-colors shrink-0"
            >
              <ChevronRight size={28} strokeWidth={1.25} />
            </button>
          </div>
        </motion.div>
      </Container>

      {/* ── Band 10: Why Wedding Flora? (3 Equal Vertical Portrait Columns) ── */}
      <Container>
        <div className="space-y-10">
          <SectionHeading
            eyebrow="Why Choose Wedding Flora?"
            title="Warm • Clear • Reliable"
            className="mb-4 sm:mb-8"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {WHY_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Link href={pillar.href} className="group space-y-4 text-left block">
                  <div className="twf-gold-rim-light relative aspect-[4/5] w-full rounded-[20px] overflow-hidden bg-[#F2F2F2]">
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-1 px-1">
                    <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#736755]">
                      {pillar.eyebrow}
                    </p>
                    <h3 className="font-editorial font-bold text-xl text-[#000000] group-hover:text-[#FF3333] transition-colors leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="font-body-lato font-normal text-[12.5px] leading-snug text-[#262626]">
                      {pillar.desc}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};
