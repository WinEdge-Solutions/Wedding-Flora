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
    <main className="min-h-screen bg-[#FAFAFA] text-[#000000] relative z-10">
      {/* Breadcrumb */}
      <div className="bg-[#FAFAFA] border-b border-[#E0E0E0] py-3">
        <Container>
          <div className="flex items-center justify-between text-xs">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 text-[#000000] hover:text-[#FF3333] font-medium transition-colors"
            >
              <ArrowLeft size={14} className="text-[#FF3333]" />
              <span>All Destinations</span>
            </Link>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#8B8171] font-medium">
              {destination.region} · {destination.name}
            </span>
          </div>
        </Container>
      </div>

      {/* City Hero */}
      <section className="relative py-16 sm:py-24 bg-[#FAFAFA]">
        <Container className="text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#8B8171] font-medium">
              Destination Profile · {destination.region}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light uppercase tracking-[3px] text-[#000000] leading-[1.12]">
              {destination.name}
            </h1>

            <p className="text-base font-script text-[#FF3333] text-2xl sm:text-3xl">
              {destination.tagline}
            </p>

            <Divider variant="gold" className="w-16 mx-auto my-3" />

            <p className="font-sans text-sm sm:text-base text-[#838383] leading-relaxed max-w-2xl mx-auto">
              {destination.description}
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-[#838383]">
              <span>
                <strong className="font-serif text-lg text-[#000000] font-normal mr-1.5">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center rounded-[20px] bg-[#F2F2F2] p-6 sm:p-10">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden bg-[#000000] group">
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
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#8B8171] font-medium block">
                  Hosting in {destination.name}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-light uppercase tracking-[2px] text-[#000000]">
                  Architecture, Heritage &amp; Seamless Care
                </h2>
              </div>

              <p className="font-sans text-sm sm:text-base text-[#838383] leading-relaxed">
                Our production, floral, and hospitality directors manage every dimension of multi-day celebrations across {destination.name}. Whether securing a full palace buyout or crafting an intimate courtyard dinner, our direct partnerships ensure calm precision.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E0E0E0]">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8B8171] block">
                    Envisioning {destination.name}?
                  </span>
                  <span className="font-serif italic text-lg text-[#000000]">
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
      <Section variant="ivory" className="text-center">
        <Container>
          <div className="rounded-[20px] bg-[#000000] text-[#FFFFFF] px-6 py-12 sm:p-16 space-y-5">
            <h3 className="font-serif text-3xl sm:text-4xl font-light uppercase tracking-[3px] text-[#F8E5C1]">
              Begin Planning in {destination.name}
            </h3>
            <p className="font-sans text-sm sm:text-base text-[#FFFFFF]/75 max-w-xl mx-auto leading-relaxed">
              Our principal directors arrange private site inspections, estate negotiations, and bespoke design concepts for families hosting in {destination.name}.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
              <Button
                href={`/contact?destination=${destination.id}`}
                variant="primary"
                size="md"
                className="!bg-[#FF3333] !text-[#FFFFFF] !border-[#FF3333] hover:!bg-[#FFFFFF] hover:!text-[#000000]"
              >
                Enquire Now
              </Button>
              <Button
                href="/destinations"
                variant="outline"
                size="md"
                className="!border-[#FFFFFF]/30 !text-[#FFFFFF] hover:!bg-[#FFFFFF] hover:!text-[#000000]"
              >
                All Destinations
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
