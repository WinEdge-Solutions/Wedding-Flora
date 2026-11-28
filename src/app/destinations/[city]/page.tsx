import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { HotelDirectory } from "@/components/destinations/HotelDirectory";
import { rajasthanDestinations as defaultDestinations } from "@/lib/content/destinations";
import { getPublishedCmsData } from "@/lib/cms/server";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return defaultDestinations.map((city) => ({
    city: city.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const cms = await getPublishedCmsData();
  const destination = cms.collections.destinations.find((d) => d.id === city);
  if (!destination) return { title: "Destination | Wedding Flora" };

  return {
    title: `Destination Wedding in ${destination.name} (${destination.hotels.length} Heritage Venues) | Wedding Flora`,
    description: `Explore ${destination.hotels.length} curated wedding venues and estates in ${destination.name}, Rajasthan, with full capacity and hospitality orchestration by Wedding Flora.`,
  };
}

export default async function CityDestinationPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const cms = await getPublishedCmsData();
  const destination = cms.collections.destinations.find((d) => d.id === city);

  if (!destination) {
    notFound();
  }

  return (
    <main className="min-h-screen text-[#1C1C1E] relative z-10">
      {/* Breadcrumb */}
      <div className="bg-[#FAF7F2] border-b border-[#9B8B6E]/20 py-3">
        <Container>
          <div className="flex items-center justify-between text-xs">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 text-[#1C1C1E] hover:text-[#6E5F46] font-medium transition-colors"
            >
              <ArrowLeft size={14} className="text-[#9B8B6E]" />
              <span>All Destinations</span>
            </Link>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E5F46] font-medium">
              {destination.region} · {destination.name}
            </span>
          </div>
        </Container>
      </div>

      {/* City Hero */}
      <section className="relative py-16 sm:py-24 atelier-gradient-stationery border-b border-[#9B8B6E]/20">
        <Container className="text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="font-sans text-[10.5px] uppercase tracking-[0.28em] text-[#6E5F46] font-medium">
              Destination Profile · {destination.region}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#1C1C1E] tracking-[0.015em] leading-[1.12]">
              {destination.name}
            </h1>

            <p className="text-sm font-serif italic text-[#6E5F46]">
              {destination.tagline}
            </p>

            <Divider variant="gold" className="w-16 mx-auto my-3" />

            <p className="font-sans text-sm sm:text-base text-[#686157] leading-relaxed max-w-2xl mx-auto">
              {destination.description}
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-[#686157]">
              <span>
                <strong className="font-serif text-lg text-[#1C1C1E] font-normal mr-1.5">
                  {destination.hotels.length}
                </strong>
                Curated Estates
              </span>
              <span>·</span>
              <span>{destination.vibe}</span>
              <span>·</span>
              <span>Season: {destination.bestSeason}</span>
            </div>
          </div>
        </Container>
      </section>

      {/* City Overview */}
      <Section variant="ivory">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-[2px] overflow-hidden bg-[#EDE8DF] group">
                <Image
                  src={destination.imageUrl}
                  alt={`${destination.name} Wedding Sanctuary`}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  priority
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-1.5">
                <span className="text-[10.5px] uppercase tracking-[0.26em] text-[#6E5F46] font-medium block">
                  Hosting in {destination.name}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#1C1C1E]">
                  Architecture, Heritage &amp; Seamless Care
                </h2>
              </div>

              <p className="font-sans text-sm sm:text-base text-[#686157] leading-relaxed">
                Our production, floral, and hospitality directors manage every dimension of multi-day celebrations across {destination.name}. Whether securing a full palace buyout or crafting an intimate courtyard dinner, our direct partnerships ensure calm precision.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#9B8B6E]/20">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#686157] block">
                    Envisioning {destination.name}?
                  </span>
                  <span className="font-serif italic text-lg text-[#1C1C1E]">
                    Check Venue Availability &amp; Custom Proposals
                  </span>
                </div>
                <Button href={`/contact?destination=${destination.id}`} variant="primary" size="sm" className="shrink-0">
                  Plan in {destination.name}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Venues Directory */}
      <Section variant="cream">
        <Container>
          <HotelDirectory cityName={destination.name} hotels={destination.hotels} />
        </Container>
      </Section>

      {/* Bottom CTA */}
      <Section variant="charcoal" className="text-center">
        <Container size="narrow" className="space-y-5">
          <h3 className="font-display text-3xl sm:text-4xl font-normal text-[#F5F0E8]">
            Begin Planning in {destination.name}
          </h3>
          <p className="font-sans text-sm sm:text-base text-[#F5F0E8]/75 max-w-xl mx-auto leading-relaxed">
            Our principal directors arrange private site inspections, estate negotiations, and bespoke design concepts for families hosting in {destination.name}.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
            <Button
              href={`/contact?destination=${destination.id}`}
              variant="primary"
              size="md"
              className="!bg-[#F5F0E8] !text-[#1C1C1E] !border-[#F5F0E8] hover:!bg-[#E8D5CC]"
            >
              Enquire Now
            </Button>
            <Button
              href="/destinations"
              variant="outline"
              size="md"
              className="!border-[#F5F0E8]/35 !text-[#F5F0E8] hover:!bg-[#F5F0E8] hover:!text-[#1C1C1E]"
            >
              All Destinations
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
