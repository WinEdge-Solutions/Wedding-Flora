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
      <div className="rounded-[18px] bg-[#DDE6DA] border border-[#BACAB6] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#4A655D]">
              Best Wedding Venues &amp; Palaces
            </p>
            <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#12302A]">
              Top Wedding Hotels in {cityName} ({filteredHotels.length})
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#4A655D] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search in ${cityName}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[#FFFFFF] border border-[#BACAB6] font-body-lato text-sm font-normal text-[#12302A] placeholder-[#4A655D] focus:outline-none focus:border-[#FF2E8A]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories
            .filter((c) => c.id === "all" || c.count > 0)
            .map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full font-engraved font-bold text-[10.5px] uppercase tracking-[0.12em] border transition-colors ${
                    active
                      ? "bg-[#FF2E8A] border-[#FF2E8A] text-[#FFFFFF]"
                      : "bg-[#FFFFFF] border-[#BACAB6] text-[#12302A] hover:border-[#12302A]"
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              );
            })}
        </div>
      </div>

      {filteredHotels.length === 0 ? (
        <div className="text-center py-10 rounded-[18px] bg-[#DDE6DA] border border-[#BACAB6] p-6 space-y-3">
          <p className="text-[#12302A] font-editorial font-bold text-xl">
            No venues matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="px-5 py-2 rounded-full bg-[#12302A] text-[#DDE6DA] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  <div className="twf-gold-rim-light relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#0E2621]">
                    <Image
                      src={hotel.image}
                      alt={`${hotel.name} - Wedding Venue in ${cityName}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="space-y-1 px-1">
                    <p className="font-engraved font-bold text-[10px] uppercase tracking-[0.18em] text-[#B8C9B3]">
                      {hotel.categoryLabel} {hotel.priceTier ? `· ${hotel.priceTier}` : ""}
                    </p>
                    <h3 className="font-editorial font-bold text-xl text-[#FFFFFF] group-hover:text-[#FF2E8A] transition-colors leading-snug">
                      {hotel.name}
                    </h3>
                    <p className="font-body-lato font-bold text-xs text-[#DDE6DA]/80">
                      {hotel.location} ·{" "}
                      {hotel.rooms > 0 ? `${hotel.rooms} Rooms` : "Bespoke Suites"} ·{" "}
                      {hotel.capacity > 0 ? `Up to ${hotel.capacity} Guests` : "Exclusive Scale"}
                    </p>
                    <p className="font-body-lato font-normal text-xs text-[#DDE6DA] line-clamp-2 leading-relaxed">
                      {hotel.shortInfo}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 px-1">
                  <Link
                    href={enquiryLink}
                    className="px-5 py-2 rounded-full bg-[#FF2E8A] text-[#FFFFFF] hover:bg-[#DDE6DA] hover:text-[#12302A] font-engraved font-bold text-[10.5px] uppercase tracking-[0.12em] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Plan Here</span>
                    <ArrowRight size={12} />
                  </Link>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full border border-[#DDE6DA]/30 hover:border-[#DDE6DA] hover:bg-[#DDE6DA]/10 font-engraved font-bold text-[10.5px] uppercase tracking-[0.12em] text-[#DDE6DA] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <MessageCircle size={12} className="text-[#FF2E8A]" />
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
