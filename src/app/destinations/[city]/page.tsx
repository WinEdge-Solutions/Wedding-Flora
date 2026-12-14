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
    title: `Destination Wedding Venues in ${destination.name} (${destination.hotels.length} Palaces & Resorts) | Wedding Flora`,
    description: `Compare ${destination.hotels.length} best wedding venues, palaces, and 5-star resorts in ${destination.name}, Rajasthan. Check guest capacity, room counts & book wedding planning with Wedding Flora.`,
    keywords: [
      `${destination.name} wedding venues`,
      `destination wedding in ${destination.name}`,
      `${destination.name} wedding planner`,
      `${destination.name} palace wedding cost`,
    ],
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
    <main className="min-h-screen bg-[#12302A] text-[#DDE6DA] relative z-10">
      {/* Breadcrumb */}
      <div className="bg-[#12302A] border-b border-[#DDE6DA]/15 py-3">
        <Container>
          <div className="flex items-center justify-between text-xs">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 text-[#DDE6DA] hover:text-[#FF2E8A] font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors"
            >
              <ArrowLeft size={14} className="text-[#FF2E8A]" />
              <span>All Destinations</span>
            </Link>
            <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.18em] text-[#B8C9B3]">
              {destination.region} · {destination.name}
            </span>
          </div>
        </Container>
      </div>

      {/* City Hero */}
      <section className="relative py-10 sm:py-14 bg-[#12302A] border-b border-[#DDE6DA]/15">
        <Container className="text-center">
          <div className="max-w-3xl mx-auto space-y-3">
            <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#B8C9B3]">
              Destination Profile · {destination.region}
            </p>

            <h1 className="font-editorial font-bold text-4xl sm:text-5xl lg:text-6xl text-[#FFFFFF] leading-tight">
              {destination.name}
            </h1>

            <p className="font-script font-bold text-[#FF2E8A] text-2xl sm:text-3xl">
              {destination.tagline}
            </p>

            <Divider variant="gold" className="w-16 mx-auto my-2" />

            <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#DDE6DA] leading-relaxed max-w-2xl mx-auto">
              {destination.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-body-lato font-bold text-[#DDE6DA]">
              <span>
                <strong className="font-editorial font-bold text-lg text-[#FF2E8A] mr-1.5">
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
      <Section variant="ivory" className="!py-8 sm:!py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-[18px] bg-[#DDE6DA] border border-[#BACAB6] p-5 sm:p-8">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-[16px] overflow-hidden bg-[#0B1E1A] group">
                <Image
                  src={destination.imageUrl}
                  alt={`${destination.name} Wedding Sanctuary`}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  priority
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-1">
                <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#4A655D] block">
                  Wedding Planning in {destination.name}
                </span>
                <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#12302A] leading-tight">
                  Palace Booking, Decor &amp; Full Guest Care
                </h2>
              </div>

              <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#183932] leading-relaxed">
                Our planners, floral designers, and hospitality managers handle every part of multi-day weddings in {destination.name}. Whether you book an entire heritage palace or plan a cozy courtyard celebration, we manage hotel deals, guest airport pickups, and ceremony timings seamlessly.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#12302A]/15">
                <div>
                  <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.18em] text-[#4A655D] block">
                    Considering {destination.name}?
                  </span>
                  <span className="font-editorial font-bold italic text-lg text-[#12302A]">
                    Check Venue Dates &amp; Room Rates
                  </span>
                </div>
                <Button
                  href={`/contact?destination=${destination.id}`}
                  variant="primary"
                  size="sm"
                  className="shrink-0 hover:!bg-[#12302A] hover:!text-[#DDE6DA] hover:!border-[#12302A]"
                >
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
      <Section variant="ivory" className="text-center !py-8 sm:!py-10">
        <Container>
          <div className="twf-gold-rim rounded-[18px] bg-[#0B1E1A] text-[#DDE6DA] border border-[#DDE6DA]/15 px-6 py-8 sm:p-12 space-y-4">
            <h3 className="font-editorial font-bold text-2xl sm:text-4xl text-[#FFFFFF]">
              Plan Your Destination Wedding in {destination.name}
            </h3>
            <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#DDE6DA] max-w-xl mx-auto leading-relaxed">
              Our planning team arranges hotel venue visits, transparent room rate quotes, and custom decor plans for weddings in {destination.name}.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
              <Button
                href={`/contact?destination=${destination.id}`}
                variant="primary"
                size="md"
                className="!bg-[#FF2E8A] !text-[#FFFFFF] !border-[#FF2E8A] hover:!bg-[#DDE6DA] hover:!text-[#12302A] hover:!border-[#DDE6DA]"
              >
                Enquire Now
              </Button>
              <Button
                href="/destinations"
                variant="outline"
                size="md"
                className="!border-[#DDE6DA]/30 !text-[#DDE6DA] hover:!bg-[#DDE6DA] hover:!text-[#12302A]"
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
