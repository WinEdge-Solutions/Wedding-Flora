"use client";

import React, { useState } from "react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { useCms } from "@/components/cms/CmsProvider";
import {
  RotateCw,
  Lock,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  ExternalLink,
  Film,
  Globe,
  Heart,
} from "lucide-react";

export const InstagramShowcase: React.FC = () => {
  const cms = useCms();
  const [iframeKey, setIframeKey] = useState(1);
  const [isReloading, setIsReloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"realtime" | "reels">("reels");

  const profileUrl =
    cms.site.contact.instagram || "https://www.instagram.com/weddingflora_theweddingplanner/";
  const embedUrl = `${profileUrl.replace(/\/$/, "")}/embed`;

  const handleReload = () => {
    setIsReloading(true);
    setIframeKey((prev) => prev + 1);
    setTimeout(() => {
      setIsReloading(false);
    }, 700);
  };

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full rounded-[20px] border border-[#E0E0E0] bg-[#000000] overflow-hidden shadow-sm">
      {/* Top Studio Bar */}
      <div className="px-4 py-3 bg-[#0D0D0D] border-b border-[#FFFFFF]/10 flex items-center justify-between text-xs select-none">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF3333] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F8E5C1] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]/40 inline-block" />
          </div>

          <div className="hidden min-[400px]:flex items-center gap-2 px-3 py-1 bg-[#181818] border border-[#FFFFFF]/10 rounded-full text-[#FFFFFF] font-sans text-[11px] min-w-0">
            <InstagramIcon className="w-3.5 h-3.5 text-[#FF3333] shrink-0" />
            <span className="truncate max-w-[140px] sm:max-w-[260px] font-medium">
              weddingflora
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF3333] animate-pulse shrink-0" title="Live Connection" />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1.5 text-[11px] font-sans font-medium text-[#FFFFFF]/60">
          <span className="text-[#F8E5C1] uppercase tracking-wider text-[10px]">
            Social Dispatch
          </span>
          <span>•</span>
          <span>Instagram Reels &amp; Feed</span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C1C1C] hover:bg-[#FF3333] text-[#FFFFFF] transition-colors text-[11px] font-medium"
            title="Open in Instagram App"
          >
            <span>Open App</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Navigation & Mode Switcher */}
      <div className="p-3 bg-[#000000] border-b border-[#FFFFFF]/10 flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
        <div className="flex items-center gap-1 shrink-0 text-[#FFFFFF]/50">
          <button
            type="button"
            className="p-1.5 rounded-full hover:bg-[#1C1C1C] hover:text-[#FFFFFF] transition-colors"
            title="Back"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="p-1.5 rounded-full hover:bg-[#1C1C1C] hover:text-[#FFFFFF] transition-colors"
            title="Forward"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReload}
            className={`p-1.5 rounded-full hover:bg-[#1C1C1C] hover:text-[#FFFFFF] transition-colors ${
              isReloading ? "animate-spin text-[#FF3333]" : ""
            }`}
            title="Reload Live Instagram Feed"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 flex items-center justify-between gap-2 px-4 py-1.5 rounded-full bg-[#181818] border border-[#FFFFFF]/10 text-[#FFFFFF]/80 font-mono text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Lock className="w-3.5 h-3.5 text-[#F8E5C1] shrink-0" />
            <span className="truncate select-all text-[#FFFFFF]/90">
              {profileUrl}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="p-1 rounded-full hover:bg-[#2A2A2A] text-[#FFFFFF]/60 hover:text-[#FFFFFF] transition-colors"
              title="Copy Profile URL"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#F8E5C1]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 rounded-full hover:bg-[#2A2A2A] text-[#FFFFFF]/60 hover:text-[#FFFFFF] transition-colors"
              title="Open profile in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1 p-1 rounded-full bg-[#181818] border border-[#FFFFFF]/10 shrink-0 text-xs font-sans">
          <button
            type="button"
            onClick={() => setViewMode("realtime")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all ${
              viewMode === "realtime"
                ? "bg-[#FF3333] text-[#FFFFFF] font-medium"
                : "text-[#FFFFFF]/70 hover:text-[#FFFFFF]"
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Real-Time Feed</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("reels")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all ${
              viewMode === "reels"
                ? "bg-[#FF3333] text-[#FFFFFF] font-medium"
                : "text-[#FFFFFF]/70 hover:text-[#FFFFFF]"
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Video Reels</span>
          </button>
        </div>
      </div>

      {isReloading && (
        <div className="h-0.5 w-full bg-[#181818] overflow-hidden">
          <div className="h-full bg-[#FF3333] animate-pulse w-full" />
        </div>
      )}

      {/* Body Content */}
      <div className="bg-[#FFFFFF] min-h-[600px] relative">
        {viewMode === "realtime" ? (
          <div className="w-full flex flex-col items-center justify-center bg-[#FAFAFA]">
            <iframe
              key={iframeKey}
              src={embedUrl}
              title="Wedding Flora Real-Time Instagram Profile"
              className="w-full h-[780px] sm:h-[860px] border-0 bg-[#FFFFFF]"
              loading="eager"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="p-6 sm:p-10 space-y-8 bg-[#FAFAFA]">
            <div className="text-center max-w-xl mx-auto space-y-1.5">
              <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#FF3333] block">
                Celebration Archives
              </span>
              <h4 className="font-editorial font-bold text-2xl sm:text-3xl text-[#000000]">
                Watch Signature Wedding Reels
              </h4>
              <p className="font-body-lato font-normal text-xs sm:text-sm text-[#262626]">
                Filmed across heritage palaces and desert courtyards in Udaipur, Jaipur, and Jodhpur.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                {
                  id: "r1",
                  title: "Sangeet Night",
                  desc: "Umaid Bhawan Palace, Jodhpur. Sandstone ramparts & live Sufi ensembles.",
                  video: "/videos/reel-1.mp4",
                  poster: "/images/reel-1-poster.jpg",
                  likes: "6,420",
                },
                {
                  id: "r2",
                  title: "Mandap Decor",
                  desc: "Floating Lotus Mandap with 40,000 fragrant Rajnigandhas on Lake Pichola.",
                  video: "/videos/reel-2.mp4",
                  poster: "/images/reel-2-poster.jpg",
                  likes: "8,910",
                },
                {
                  id: "r3",
                  title: "Midnight Sangeet",
                  desc: "Concert-grade acoustics & starlit palace courtyards in Udaipur.",
                  video: "/videos/reel-3.mp4",
                  poster: "/images/reel-3-poster.jpg",
                  likes: "5,830",
                },
              ].map((reel) => (
                <div
                  key={reel.id}
                  className="rounded-[20px] overflow-hidden bg-[#F2F2F2] flex flex-col"
                >
                  <div className="relative aspect-[9/16] w-full bg-[#000000]">
                    <video
                      src={reel.video}
                      poster={reel.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      controlsList="nodownload"
                      disablePictureInPicture
                      onContextMenu={(e) => e.preventDefault()}
                      preload="auto"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#000000]/80 backdrop-blur-md font-engraved font-bold text-[9.5px] text-[#F8E5C1] uppercase tracking-[0.14em]">
                      {reel.title}
                    </div>
                  </div>

                  <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                    <p className="font-body-lato font-normal text-xs text-[#262626] leading-relaxed line-clamp-3">
                      {reel.desc}
                    </p>
                    <div className="pt-2.5 border-t border-[#E0E0E0] flex items-center justify-between text-xs font-body-lato font-bold text-[#000000]">
                      <span className="flex items-center gap-1.5 text-[#FF3333]">
                        <Heart className="w-3.5 h-3.5 fill-current" /> {reel.likes}
                      </span>
                      <a
                        href={profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-engraved font-bold text-[10px] uppercase tracking-[0.12em] text-[#000000] hover:text-[#FF3333] transition-colors flex items-center gap-1"
                      >
                        <span>Watch on App</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Status */}
      <div className="px-4 py-3 bg-[#0D0D0D] border-t border-[#FFFFFF]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFFFFF]/65 font-sans">
        <div className="flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-[#F8E5C1]" />
          <span>
            Official Feed:{" "}
            <strong className="text-[#FFFFFF] font-medium">
              @{cms.site.contact.instagramHandle}
            </strong>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleReload}
            className="text-[#FFFFFF]/65 hover:text-[#FFFFFF] transition-colors text-[11px] flex items-center gap-1"
          >
            <RotateCw className="w-3 h-3" />
            <span>Refresh Feed</span>
          </button>
          <span className="text-[#FFFFFF]/25">•</span>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FF3333] hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#000000] font-engraved font-bold text-[10.5px] uppercase tracking-[0.12em] transition-colors"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
            <span>Follow on Instagram</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
