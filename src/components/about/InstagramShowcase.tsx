"use client";

import React, { useState } from "react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { useCms } from "@/components/cms/CmsProvider";
import { VIDEO_URLS } from "@/lib/content/videos";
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
    <div className="w-full rounded-[20px] border border-[#DDE6DA]/20 bg-[#0B1E1A] overflow-hidden shadow-sm">
      {/* Top Studio Bar */}
      <div className="px-4 py-3 bg-[#0B1E1A] border-b border-[#DDE6DA]/15 flex items-center justify-between text-xs select-none">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF2E8A] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#DDE6DA] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#DDE6DA]/35 inline-block" />
          </div>

          <div className="hidden min-[400px]:flex items-center gap-2 px-3 py-1 bg-[#12302A] border border-[#DDE6DA]/15 rounded-full text-[#FFFFFF] font-sans text-[11px] min-w-0">
            <InstagramIcon className="w-3.5 h-3.5 text-[#FF2E8A] shrink-0" />
            <span className="truncate max-w-[140px] sm:max-w-[260px] font-medium">
              weddingflora
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E8A] animate-pulse shrink-0" title="Live Connection" />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1.5 text-[11px] font-sans font-medium text-[#DDE6DA]/70">
          <span className="text-[#DDE6DA] uppercase tracking-wider text-[10px]">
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
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#12302A] hover:bg-[#FF2E8A] text-[#DDE6DA] hover:text-[#FFFFFF] transition-colors text-[11px] font-medium border border-[#DDE6DA]/15"
            title="Open in Instagram App"
          >
            <span>Open App</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Navigation & Mode Switcher */}
      <div className="p-3 bg-[#0E2621] border-b border-[#DDE6DA]/10 flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
        <div className="flex items-center gap-1 shrink-0 text-[#DDE6DA]/60">
          <button
            type="button"
            className="p-1.5 rounded-full hover:bg-[#163B33] hover:text-[#FFFFFF] transition-colors"
            title="Back"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="p-1.5 rounded-full hover:bg-[#163B33] hover:text-[#FFFFFF] transition-colors"
            title="Forward"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReload}
            className={`p-1.5 rounded-full hover:bg-[#163B33] hover:text-[#FFFFFF] transition-colors ${
              isReloading ? "animate-spin text-[#FF2E8A]" : ""
            }`}
            title="Reload Live Instagram Feed"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 flex items-center justify-between gap-2 px-4 py-1.5 rounded-full bg-[#12302A] border border-[#DDE6DA]/15 text-[#DDE6DA]/85 font-mono text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Lock className="w-3.5 h-3.5 text-[#FF2E8A] shrink-0" />
            <span className="truncate select-all text-[#DDE6DA]">
              {profileUrl}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="p-1 rounded-full hover:bg-[#1B423A] text-[#DDE6DA]/70 hover:text-[#FFFFFF] transition-colors"
              title="Copy Profile URL"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#FF2E8A]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 rounded-full hover:bg-[#1B423A] text-[#DDE6DA]/70 hover:text-[#FFFFFF] transition-colors"
              title="Open profile in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1 p-1 rounded-full bg-[#12302A] border border-[#DDE6DA]/15 shrink-0 text-xs font-sans">
          <button
            type="button"
            onClick={() => setViewMode("realtime")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all ${
              viewMode === "realtime"
                ? "bg-[#FF2E8A] text-[#FFFFFF] font-medium"
                : "text-[#DDE6DA]/75 hover:text-[#FFFFFF]"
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
                ? "bg-[#FF2E8A] text-[#FFFFFF] font-medium"
                : "text-[#DDE6DA]/75 hover:text-[#FFFFFF]"
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Video Reels</span>
          </button>
        </div>
      </div>

      {isReloading && (
        <div className="h-0.5 w-full bg-[#12302A] overflow-hidden">
          <div className="h-full bg-[#FF2E8A] animate-pulse w-full" />
        </div>
      )}

      {/* Body Content */}
      <div className="bg-[#DDE6DA] min-h-[600px] relative">
        {viewMode === "realtime" ? (
          <div className="w-full flex flex-col items-center justify-center bg-[#DDE6DA]">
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
          <div className="p-6 sm:p-10 space-y-8 bg-[#DDE6DA]">
            <div className="text-center max-w-xl mx-auto space-y-1.5">
              <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#FF2E8A] block">
                Celebration Archives
              </span>
              <h4 className="font-editorial font-bold text-2xl sm:text-3xl text-[#12302A]">
                Watch Signature Wedding Reels
              </h4>
              <p className="font-body-lato font-normal text-xs sm:text-sm text-[#183932]">
                Filmed across heritage palaces and desert courtyards in Udaipur, Jaipur, and Jodhpur.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                {
                  id: "r1",
                  title: "Sangeet Night",
                  desc: "Umaid Bhawan Palace, Jodhpur. Sandstone ramparts & live Sufi ensembles.",
                  video: VIDEO_URLS.reel1,
                  poster: "/images/reel-1-poster.jpg",
                  likes: "6,420",
                },
                {
                  id: "r2",
                  title: "Mandap Decor",
                  desc: "Floating Lotus Mandap with 40,000 fragrant Rajnigandhas on Lake Pichola.",
                  video: VIDEO_URLS.reel2,
                  poster: "/images/reel-2-poster.jpg",
                  likes: "8,910",
                },
                {
                  id: "r3",
                  title: "Midnight Sangeet",
                  desc: "Concert-grade acoustics & starlit palace courtyards in Udaipur.",
                  video: VIDEO_URLS.reel3,
                  poster: "/images/reel-3-poster.jpg",
                  likes: "5,830",
                },
              ].map((reel) => (
                <div
                  key={reel.id}
                  className="rounded-[20px] overflow-hidden bg-[#12302A] text-[#DDE6DA] border border-[#12302A]/15 flex flex-col"
                >
                  <div className="relative aspect-[9/16] w-full bg-[#0B1E1A]">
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
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0B1E1A]/85 backdrop-blur-md font-engraved font-bold text-[9.5px] text-[#DDE6DA] uppercase tracking-[0.14em]">
                      {reel.title}
                    </div>
                  </div>

                  <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                    <p className="font-body-lato font-normal text-xs text-[#DDE6DA] leading-relaxed line-clamp-3">
                      {reel.desc}
                    </p>
                    <div className="pt-2.5 border-t border-[#DDE6DA]/15 flex items-center justify-between text-xs font-body-lato font-bold text-[#FFFFFF]">
                      <span className="flex items-center gap-1.5 text-[#FF2E8A]">
                        <Heart className="w-3.5 h-3.5 fill-current" /> {reel.likes}
                      </span>
                      <a
                        href={profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-engraved font-bold text-[10px] uppercase tracking-[0.12em] text-[#FFFFFF] hover:text-[#FF2E8A] transition-colors flex items-center gap-1"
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
      <div className="px-4 py-3 bg-[#0B1E1A] border-t border-[#DDE6DA]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#DDE6DA]/75 font-sans">
        <div className="flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-[#FF2E8A]" />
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
            className="text-[#DDE6DA]/75 hover:text-[#FFFFFF] transition-colors text-[11px] flex items-center gap-1"
          >
            <RotateCw className="w-3 h-3" />
            <span>Refresh Feed</span>
          </button>
          <span className="text-[#DDE6DA]/25">•</span>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FF2E8A] hover:bg-[#DDE6DA] text-[#FFFFFF] hover:text-[#12302A] font-engraved font-bold text-[10.5px] uppercase tracking-[0.12em] transition-colors"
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
