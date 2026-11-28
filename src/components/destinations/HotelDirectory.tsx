"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { HotelVenue } from "@/lib/content/destinations";
import { Search, MessageCircle, ArrowRight } from "lucide-react";

interface HotelDirectoryProps {
  cityName: string;
  hotels: HotelVenue[];
}

export const HotelDirectory: React.FC<HotelDirectoryProps> = ({ cityName, hotels }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const counts = useMemo(() => {
    return {
      all: hotels.length,
      "heritage-palace": hotels.filter((h) => h.category === "heritage-palace").length,
      "luxury-resort": hotels.filter((h) => h.category === "luxury-resort").length,
      "boutique-fort": hotels.filter((h) => h.category === "boutique-fort").length,
    };
  }, [hotels]);

  const filteredHotels = useMemo(() => {
    return hotels.filter((hotel) => {
      const matchesCategory =
        selectedCategory === "all" || hotel.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hotel.shortInfo.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [hotels, selectedCategory, searchQuery]);

  const categories: { id: string; label: string; count: number }[] = [
    { id: "all", label: "All Estates", count: counts.all },
    { id: "heritage-palace", label: "Heritage Palaces", count: counts["heritage-palace"] },
    { id: "luxury-resort", label: "5-Star Resorts", count: counts["luxury-resort"] },
    { id: "boutique-fort", label: "Boutique & Forts", count: counts["boutique-fort"] },
  ];

  return (
    <div className="space-y-10 sm:space-y-14">
      {/* Directory Header & Controls */}
      <div className="border-b border-[#9B8B6E]/25 pb-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#6E5F46] font-medium mb-1">
              Curated Property Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#1C1C1E]">
              {cityName} Venues &amp; Heritage Estates
            </h2>
            <p className="text-sm text-[#686157] mt-1">
              Showing {filteredHotels.length} of {hotels.length} properties available for private celebrations.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#9B8B6E] absolute left-0 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search in ${cityName}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-7 pr-2 py-2.5 bg-transparent border-0 border-b border-[#9B8B6E]/35 text-[#1C1C1E] placeholder-[#686157]/60 text-sm focus:outline-none focus:border-[#1C1C1E] transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-4 sm:gap-7">
          {categories
            .filter((c) => c.id === "all" || c.count > 0)
            .map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`pb-1.5 text-[11px] tracking-[0.18em] uppercase border-b transition-colors ${
                    active
                      ? "border-[#1C1C1E] text-[#1C1C1E] font-medium"
                      : "border-transparent text-[#686157] hover:text-[#1C1C1E]"
                  }`}
                >
                  {cat.label} <span className="text-[#9B8B6E] ml-0.5">({cat.count})</span>
                </button>
              );
            })}
        </div>
      </div>

      {/* Hotels Editorial Grid */}
      {filteredHotels.length === 0 ? (
        <div className="text-center py-16 border border-[#9B8B6E]/20 rounded-[2px] p-8 space-y-4">
          <p className="text-[#686157] font-serif text-xl">
            No venues matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="text-[#6E5F46] text-xs uppercase tracking-widest font-medium underline hover:text-[#1C1C1E]"
          >
            Reset Filters ({hotels.length} Venues)
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredHotels.map((hotel) => {
            const encodedHotelName = encodeURIComponent(hotel.name);
            const enquiryLink = `/contact?destination=${encodeURIComponent(
              cityName
            )}&venue=${encodedHotelName}`;
            const whatsappMsg = encodeURIComponent(
              `Hello Wedding Flora! I am interested in hosting a wedding celebration at ${hotel.name} in ${cityName}. Please share venue details and availability.`
            );
            const whatsappLink = `${siteConfig.contact.whatsapp}?text=${whatsappMsg}`;

            return (
              <div
                key={hotel.slug}
                className="group flex flex-col justify-between space-y-4 border-t border-[#9B8B6E]/25 pt-5"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-[#EDE8DF]">
                    <Image
                      src={hotel.image}
                      alt={`${hotel.name} - Wedding Venue in ${cityName}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#6E5F46] font-medium">
                      <span>{hotel.categoryLabel}</span>
                      {hotel.priceTier && <span className="text-[#686157]">{hotel.priceTier}</span>}
                    </div>

                    <h3 className="font-serif text-2xl font-normal text-[#1C1C1E] group-hover:text-[#6E5F46] transition-colors leading-snug">
                      {hotel.name}
                    </h3>

                    <p className="text-xs text-[#686157]">
                      {hotel.location} ·{" "}
                      {hotel.rooms > 0 ? `${hotel.rooms} Rooms` : "Bespoke Suites"} ·{" "}
                      {hotel.capacity > 0 ? `Up to ${hotel.capacity} Guests` : "Exclusive Scale"}
                    </p>

                    <p className="text-xs sm:text-sm text-[#686157] line-clamp-3 leading-relaxed">
                      {hotel.shortInfo}
                    </p>

                    {hotel.highlights && hotel.highlights.length > 0 && (
                      <p className="text-[11px] text-[#6E5F46] pt-1">
                        {hotel.highlights.join(" · ")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#9B8B6E]/15 flex items-center justify-between gap-4">
                  <Link
                    href={enquiryLink}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-medium text-[#1C1C1E] hover:text-[#6E5F46] transition-colors"
                  >
                    <span>Plan Here</span>
                    <ArrowRight size={13} />
                  </Link>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-medium text-[#6B7C5E] hover:text-[#1C1C1E] transition-colors"
                  >
                    <MessageCircle size={13} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
