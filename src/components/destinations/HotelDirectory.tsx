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
    <div className="space-y-10">
      <div className="rounded-[20px] bg-[#F2F2F2] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[2px] text-[#8B8171]">
              Curated Portfolio
            </p>
            <h2 className="font-display text-2xl sm:text-[32px] font-light uppercase tracking-[3px] text-[#000000]">
              {cityName} Venues ({filteredHotels.length})
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#838383] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search in ${cityName}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#E0E0E0] text-sm text-[#000000] placeholder-[#838383] focus:outline-none focus:border-[#000000]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {categories
            .filter((c) => c.id === "all" || c.count > 0)
            .map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs tracking-[0.5px] border transition-colors ${
                    active
                      ? "bg-[#FF3333] border-[#FF3333] text-[#FAFAFA]"
                      : "bg-white border-[#E0E0E0] text-[#222222] hover:border-[#000000]"
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              );
            })}
        </div>
      </div>

      {filteredHotels.length === 0 ? (
        <div className="text-center py-12 rounded-[20px] bg-[#F2F2F2] p-8 space-y-3">
          <p className="text-[#838383] font-serif text-xl">
            No venues matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="px-5 py-2 rounded-full bg-[#000000] text-white text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredHotels.map((hotel) => {
            const enquiryLink = `/contact?destination=${encodeURIComponent(
              cityName
            )}&venue=${encodeURIComponent(hotel.name)}`;
            const whatsappMsg = encodeURIComponent(
              `Hello Wedding Flora! I am interested in hosting a wedding celebration at ${hotel.name} in ${cityName}.`
            );
            const whatsappLink = `${siteConfig.contact.whatsapp}?text=${whatsappMsg}`;

            return (
              <div
                key={hotel.slug}
                className="group flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3.5">
                  <div className="twf-gold-rim-light relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#F2F2F2]">
                    <Image
                      src={hotel.image}
                      alt={`${hotel.name} - Wedding Venue in ${cityName}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="space-y-1.5 px-1">
                    <p className="text-[10.5px] uppercase tracking-[1.5px] text-[#8B8171]">
                      {hotel.categoryLabel} {hotel.priceTier ? `· ${hotel.priceTier}` : ""}
                    </p>
                    <h3 className="font-serif text-xl uppercase tracking-[1px] text-[#000000] group-hover:text-[#FF3333] transition-colors">
                      {hotel.name}
                    </h3>
                    <p className="text-xs text-[#838383]">
                      {hotel.location} ·{" "}
                      {hotel.rooms > 0 ? `${hotel.rooms} Rooms` : "Bespoke Suites"} ·{" "}
                      {hotel.capacity > 0 ? `Up to ${hotel.capacity} Guests` : "Exclusive Scale"}
                    </p>
                    <p className="text-xs text-[#000000]/65 line-clamp-2 leading-relaxed">
                      {hotel.shortInfo}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 px-1">
                  <Link
                    href={enquiryLink}
                    className="px-5 py-2 rounded-full bg-[#000000] text-[#FAFAFA] hover:bg-[#FF3333] text-xs inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Plan Here</span>
                    <ArrowRight size={12} />
                  </Link>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full border border-[#E0E0E0] hover:border-[#000000] text-xs text-[#000000] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <MessageCircle size={12} className="text-[#FF3333]" />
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
