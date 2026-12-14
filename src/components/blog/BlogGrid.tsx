"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCms } from "@/components/cms/CmsProvider";
import { Search, ArrowRight } from "lucide-react";

export const BlogGrid: React.FC<{ columns?: 2 | 3 }> = ({ columns = 3 }) => {
  const cms = useCms();
  const posts = cms.collections.blogPosts;
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { id: "ALL", label: "All Guides" },
    { id: "Destination Planning", label: "Destination Planning" },
    { id: "Venue Guides", label: "Venue Guides" },
    { id: "NRI Concierge", label: "NRI Concierge" },
    { id: "Decor & Scenography", label: "Decor & Scenography" },
    { id: "Rituals & Traditions", label: "Rituals & Traditions" },
  ];

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "ALL" || post.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  return (
    <div className="space-y-10">
      <div className="rounded-[18px] bg-[#DDE6DA] border border-[#BACAB6] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#4A655D]">
              Helpful Wedding Tips &amp; Cost Guides
            </p>
            <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#12302A]">
              Indian Destination Wedding Blog
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#4A655D] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search guides, venues..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[#FFFFFF] border border-[#BACAB6] font-body-lato text-sm font-normal text-[#12302A] placeholder-[#4A655D] focus:outline-none focus:border-[#FF2E8A]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            const count =
              cat.id === "ALL"
                ? posts.length
                : posts.filter((p) => p.category === cat.id).length;
            if (cat.id !== "ALL" && count === 0) return null;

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
                {cat.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="text-center py-10 rounded-[18px] bg-[#DDE6DA] border border-[#BACAB6] p-6 space-y-3">
          <p className="text-[#12302A] font-editorial font-bold text-xl">
            No articles found matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("ALL");
            }}
            className="px-5 py-2 rounded-full bg-[#12302A] text-[#DDE6DA] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors"
          >
            View All Guides
          </button>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            columns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
          } gap-6`}
        >
          {filteredPosts.map((post) => (
            <article key={post.slug} className="group flex flex-col justify-between space-y-4">
              <div className="space-y-3.5">
                <Link
                  href={`/blog/${post.slug}`}
                  className="twf-gold-rim-light block relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#0E2621]"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </Link>

                <div className="space-y-1.5 px-1">
                  <p className="font-engraved font-bold text-[10px] uppercase tracking-[0.18em] text-[#B8C9B3]">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="font-editorial font-bold text-xl text-[#FFFFFF] group-hover:text-[#FF2E8A] transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="font-body-lato font-normal text-xs text-[#DDE6DA] line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-1 flex items-center justify-between text-xs">
                <span className="font-body-lato font-semibold text-[#B8C9B3]">{post.publishedAt}</span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] text-[#DDE6DA] hover:text-[#FF2E8A] transition-colors"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
