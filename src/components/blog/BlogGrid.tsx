"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCms } from "@/components/cms/CmsProvider";
import { Search, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
    <div className="space-y-10 sm:space-y-14">
      {/* Header & Minimal Search */}
      <div className="border-b border-[#9B8B6E]/25 pb-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#B5A48B] font-medium mb-1">
              The Atelier Compendium
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#F5F0E8]">
              Editorial Notes &amp; Destination Guides
            </h2>
            <p className="text-sm text-[#F5F0E8]/70 mt-1">
              Practical perspectives, venue insights, and planning blueprints from our directors.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#B5A48B] absolute left-0 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search guides, venues..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-7 pr-2 py-2.5 bg-transparent border-0 border-b border-[#F5F0E8]/25 text-[#F5F0E8] placeholder-[#F5F0E8]/45 text-sm focus:outline-none focus:border-[#B5A48B] transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-4 sm:gap-6">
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
                className={`pb-1.5 text-[11px] tracking-[0.18em] uppercase border-b transition-colors ${
                  active
                    ? "border-[#B5A48B] text-[#F5F0E8] font-medium"
                    : "border-transparent text-[#F5F0E8]/60 hover:text-[#F5F0E8]"
                }`}
              >
                {cat.label} <span className="text-[#B5A48B] ml-0.5">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Articles Grid */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-16 border border-[#F5F0E8]/15 rounded-[2px] p-8 space-y-4">
          <p className="text-[#F5F0E8]/70 font-serif text-xl">
            No articles found matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("ALL");
            }}
            className="text-[#B5A48B] text-xs uppercase tracking-widest font-medium underline hover:text-[#F5F0E8]"
          >
            View All Guides
          </button>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            columns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
          } gap-x-8 gap-y-12`}
        >
          <AnimatePresence>
            {filteredPosts.map((post) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col justify-between space-y-4 border-t border-[#F5F0E8]/15 pt-5"
              >
                <div className="space-y-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block relative aspect-[16/10] overflow-hidden rounded-[2px] bg-[#232421]"
                  >
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </Link>

                  <div className="space-y-2">
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[#B5A48B] font-medium flex items-center justify-between">
                      <span>{post.category}</span>
                      <span className="text-[#F5F0E8]/55">{post.readTime}</span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#F5F0E8] group-hover:text-[#B5A48B] transition-colors leading-snug">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-[#F5F0E8]/70 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px]">
                  <span className="text-[#F5F0E8]/55">{post.publishedAt}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 uppercase tracking-[0.18em] font-medium text-[#B5A48B] hover:text-[#F5F0E8] transition-colors"
                  >
                    <span>Read Essay</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
