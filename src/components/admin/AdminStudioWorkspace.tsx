"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { DEFAULT_CMS_DATA } from "@/lib/cms/defaults";
import type { MediaAssetItem, PageKey, SiteCmsData } from "@/lib/cms/types";
import { PageSectionEditor } from "@/components/admin/PageSectionEditor";
import { CollectionsEditor } from "@/components/admin/CollectionsEditor";
import {
  GlobalSiteEditor,
  ThemeDesignEditor,
} from "@/components/admin/GlobalBrandAndThemeEditor";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
  Globe,
  Image as ImageIcon,
  Layers,
  Layout,
  Loader2,
  LogOut,
  Monitor,
  Palette,
  RotateCcw,
  Save,
  Smartphone,
  Sparkles,
  Upload,
} from "lucide-react";

type StudioTab =
  | "pages"
  | "collections"
  | "media"
  | "global"
  | "theme"
  | "setup";

interface AdminStudioWorkspaceProps {
  initialPublished: SiteCmsData;
  initialDraft: SiteCmsData | null;
  storageMode: "supabase" | "local-dev" | "unconfigured";
  adminEmail?: string;
}

const PAGE_KEYS: PageKey[] = [
  "home",
  "about",
  "director",
  "services",
  "destinations",
  "workingProcess",
  "gallery",
  "celebrations",
  "blog",
  "contact",
];

export function AdminStudioWorkspace({
  initialPublished,
  initialDraft,
  storageMode,
  adminEmail,
}: AdminStudioWorkspaceProps) {
  const router = useRouter();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [cms, setCms] = useState<SiteCmsData>(initialDraft ?? initialPublished);
  const [publishedSnapshot, setPublishedSnapshot] = useState<SiteCmsData>(initialPublished);
  const [activeTab, setActiveTab] = useState<StudioTab>("pages");
  const [activePage, setActivePage] = useState<PageKey>("home");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const [showPreview, setShowPreview] = useState(true);
  const [previewReady, setPreviewReady] = useState(false);
  const [saving, setSaving] = useState<"draft" | "publish" | "reset" | null>(null);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);

  // Sync live draft data to the preview iframe whenever cms updates
  useEffect(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win || !previewReady) return;
    win.postMessage(
      { type: "WF_CMS_PREVIEW_UPDATE", data: cms },
      window.location.origin
    );
  }, [cms, previewReady]);

  // Listen for iframe ready ping
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      const payload = e.data as { type?: string } | null;
      if (payload?.type === "WF_CMS_PREVIEW_READY") {
        setPreviewReady(true);
        iframeRef.current?.contentWindow?.postMessage(
          { type: "WF_CMS_PREVIEW_UPDATE", data: cms },
          window.location.origin
        );
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [cms]);

  const showNotice = (type: "ok" | "err", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSave = async (action: "save-draft" | "publish") => {
    setSaving(action === "save-draft" ? "draft" : "publish");
    try {
      const res = await fetch("/api/cms/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, data: cms }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        published?: SiteCmsData;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        showNotice("err", json.error || "Unable to save changes.");
        return;
      }
      if (action === "publish" && json.published) {
        setPublishedSnapshot(json.published);
        showNotice("ok", "Published live across all website routes.");
      } else {
        showNotice("ok", "Draft saved securely.");
      }
    } catch {
      showNotice("err", "Network error while saving.");
    } finally {
      setSaving(null);
    }
  };

  const handleReset = async () => {
    if (
      !confirm(
        "Reset all pages, collections, navigation, and theme colors back to Wedding Flora factory defaults?"
      )
    ) {
      return;
    }
    setSaving("reset");
    try {
      const res = await fetch("/api/cms/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        published?: SiteCmsData;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        showNotice("err", json.error || "Unable to reset defaults.");
        return;
      }
      const next = json.published ?? DEFAULT_CMS_DATA;
      setCms(next);
      setPublishedSnapshot(next);
      showNotice("ok", "Restored default Wedding Flora configuration.");
    } catch {
      showNotice("err", "Network error while resetting.");
    } finally {
      setSaving(null);
    }
  };

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    await fetch("/api/cms/auth/local-dev", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  const previewRoute =
    activeTab === "pages"
      ? cms.pages[activePage].route
      : "/";

  const hasUnsavedChanges = JSON.stringify(cms) !== JSON.stringify(publishedSnapshot);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#000000] flex flex-col lg:flex-row">
      {/* ── Fixed Black Left Sidebar Rail matching Live Website Chrome ── */}
      <aside className="lg:w-60 xl:w-64 bg-[#000000] text-[#FFFFFF] lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between p-4 lg:pr-0 shrink-0 z-40">
        <div className="space-y-5">
          {/* Crest & Studio Identity */}
          <div className="flex items-center justify-between lg:flex-col lg:items-center lg:pr-4 gap-3">
            <Link
              href="/"
              className="twf-gold-rim flex items-center lg:flex-col gap-3 lg:gap-1.5 rounded-full lg:w-[96px] lg:h-[96px] lg:bg-[#050505] lg:border lg:border-white/10 lg:justify-center p-2 transition-transform duration-300 hover:scale-[1.03]"
            >
              <div className="relative w-9 h-9 lg:w-10 lg:h-10 shrink-0">
                <Image
                  src={cms.site.logoEmblemUrl || "/images/logo-emblem.png"}
                  alt="Wedding Flora Crest"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-xs lg:text-[10.5px] tracking-[0.08em] text-[#FAFAFA] leading-none text-center">
                Studio CMS
              </span>
            </Link>

            <div className="lg:text-center space-y-1">
              <span className="text-[10px] uppercase tracking-[1.5px] text-[#F8E5C1] block">
                {storageMode === "supabase" ? "Supabase Live" : "Local Dev Mode"}
              </span>
              {adminEmail && (
                <p className="text-[10px] text-white/50 truncate max-w-[180px]">{adminEmail}</p>
              )}
            </div>
          </div>

          {/* Primary Tabs with Gliding Folder-Tab Indicator */}
          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            {(
              [
                { id: "pages", label: "Pages & Layouts", icon: <Layout size={15} /> },
                { id: "collections", label: "Collections & Lists", icon: <Layers size={15} /> },
                { id: "media", label: "Media Library", icon: <ImageIcon size={15} /> },
                { id: "global", label: "Brand, Nav & Footer", icon: <Globe size={15} /> },
                { id: "theme", label: "Theme & Design", icon: <Palette size={15} /> },
                { id: "setup", label: "Supabase & Setup", icon: <Database size={15} /> },
              ] as const
            ).map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-3.5 py-2.5 text-xs flex items-center gap-2.5 whitespace-nowrap transition-colors text-left rounded-[10px] lg:rounded-r-none ${
                    active ? "text-[#000000] font-medium" : "text-white/80 hover:text-[#F8E5C1] lg:mr-4"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="admin-active-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#FAFAFA] rounded-[10px] lg:rounded-r-none pointer-events-none"
                    />
                  )}
                  <span className={`relative z-10 ${active ? "text-[#FF3333]" : "text-white/70"}`}>
                    {item.icon}
                  </span>
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Compact Desktop Page Selector */}
          {activeTab === "pages" && (
            <div className="hidden lg:block pr-4 pt-2 border-t border-white/10 space-y-1 max-h-[210px] overflow-y-auto no-scrollbar">
              <p className="px-2 pb-1 text-[10px] uppercase tracking-[2px] text-[#F8E5C1]">
                Routes
              </p>
              {PAGE_KEYS.map((key) => {
                const pg = cms.pages[key];
                const isSelected = activePage === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActivePage(key)}
                    className={`w-full text-left px-3 py-1.5 rounded-[10px] text-[11px] transition-colors flex items-center justify-between ${
                      isSelected
                        ? "bg-white/15 text-[#F8E5C1] font-medium border-l-2 border-[#FF3333]"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span className="truncate">{pg.label}</span>
                    <span className="text-[10px] opacity-55">{pg.sections.length}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom TWF Signature Glow Card with Live Preview Shortcut */}
        <div className="hidden lg:block pr-4 pt-4">
          <div className="twf-sidebar-card twf-gold-rim rounded-[14px] p-4 text-center space-y-3">
            <p className="font-serif text-sm text-[#F8E5C1] leading-snug">
              {hasUnsavedChanges ? "Unpublished draft ready" : "All changes live"}
            </p>
            <button
              type="button"
              onClick={() => void handleSave("publish")}
              disabled={saving !== null}
              className="wf-roll-btn w-full h-[36px] rounded-full bg-[#FF3333] hover:bg-[#e62929] text-white text-xs font-medium disabled:opacity-50"
            >
              <span className="wf-roll-inner">
                <span>
                  Publish Live <ArrowRight size={12} />
                </span>
                <span>
                  Publish Live <ArrowRight size={12} />
                </span>
              </span>
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main Content Column (Toolbar + Editor + Split Live Preview) ── */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Toolbar matching TWF TopUtilityBar pills */}
        <header className="sticky top-0 z-30 bg-[#FAFAFA]/95 backdrop-blur-xl border-b border-[#E0E0E0] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-lg sm:text-xl font-light uppercase tracking-[2px] text-[#000000]">
              {activeTab === "pages"
                ? `Editing: ${cms.pages[activePage].label}`
                : activeTab === "collections"
                  ? "Collections & Inventories"
                  : activeTab === "media"
                    ? "Visual Media Archive"
                    : activeTab === "global"
                      ? "Brand, Nav & Contact"
                      : activeTab === "theme"
                        ? "Theme Tokens & Layout"
                        : "Cloud Integration Status"}
            </h1>

            {hasUnsavedChanges && (
              <span className="px-3 py-0.5 rounded-full bg-[#FF3333]/10 border border-[#FF3333]/30 text-[#FF3333] text-[10px] font-medium uppercase tracking-wider">
                Unsaved Edits
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Device Preview Switcher */}
            <div className="hidden xl:flex items-center rounded-full bg-[#E8E8E8] p-1 gap-1">
              <button
                type="button"
                onClick={() => {
                  setShowPreview(true);
                  setPreviewDevice("desktop");
                }}
                className={`px-3 py-1 rounded-full text-xs flex items-center gap-1.5 transition-colors ${
                  showPreview && previewDevice === "desktop"
                    ? "bg-[#000000] text-white"
                    : "text-[#000000]/70 hover:text-[#000000]"
                }`}
              >
                <Monitor size={12} />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPreview(true);
                  setPreviewDevice("mobile");
                }}
                className={`px-3 py-1 rounded-full text-xs flex items-center gap-1.5 transition-colors ${
                  showPreview && previewDevice === "mobile"
                    ? "bg-[#000000] text-white"
                    : "text-[#000000]/70 hover:text-[#000000]"
                }`}
              >
                <Smartphone size={12} />
                <span>Mobile</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#838383] hover:text-[#000000]"
              >
                {showPreview ? "Hide" : "Show"}
              </button>
            </div>

            <a
              href={previewRoute}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E0E0E0] hover:border-[#000000] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Live Page</span>
              <ExternalLink size={12} className="text-[#FF3333]" />
            </a>

            <button
              type="button"
              onClick={() => void handleReset()}
              disabled={saving !== null}
              className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E0E0E0] hover:border-[#FF3333] hover:text-[#FF3333] text-xs font-medium inline-flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              <RotateCcw size={12} />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <button
              type="button"
              onClick={() => void handleSave("save-draft")}
              disabled={saving !== null}
              className="px-4 py-1.5 rounded-full bg-[#000000] hover:bg-[#222222] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              {saving === "draft" ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <Save size={13} className="text-[#F8E5C1]" />
              )}
              <span>Save Draft</span>
            </button>

            <button
              type="button"
              onClick={() => void handleSave("publish")}
              disabled={saving !== null}
              className="wf-roll-btn px-5 py-1.5 rounded-full bg-[#FF3333] hover:bg-[#e62929] text-white text-xs font-medium transition-colors disabled:opacity-50"
            >
              {saving === "publish" ? (
                <span className="inline-flex items-center gap-1.5">
                  <Loader2 size={13} className="animate-spin" />
                  <span>Publishing...</span>
                </span>
              ) : (
                <span className="wf-roll-inner">
                  <span>
                    Publish <Sparkles size={12} />
                  </span>
                  <span>
                    Publish <Sparkles size={12} />
                  </span>
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => void handleSignOut()}
              title="Sign Out"
              className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#E0E0E0] hover:border-[#FF3333] hover:text-[#FF3333] flex items-center justify-center transition-colors"
            >
              <LogOut size={13} />
            </button>
          </div>
        </header>

        {/* Split Editor + Live Iframe Body */}
        <div className="flex-1 flex flex-col xl:flex-row min-h-0">
          <section
            className={`flex-1 overflow-y-auto p-4 sm:p-6 ${
              showPreview ? "xl:max-w-[54%]" : ""
            }`}
          >
            {/* Mobile page pills */}
            {activeTab === "pages" && (
              <div className="lg:hidden mb-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {PAGE_KEYS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActivePage(key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                      activePage === key
                        ? "bg-[#FF3333] text-white"
                        : "bg-[#F2F2F2] text-[#000000]"
                    }`}
                  >
                    {cms.pages[key].label}
                  </button>
                ))}
              </div>
            )}

            {activeTab === "pages" && (
              <PageSectionEditor
                page={cms.pages[activePage]}
                onChange={(updatedPage) =>
                  setCms((prev) => ({
                    ...prev,
                    pages: { ...prev.pages, [activePage]: updatedPage },
                  }))
                }
              />
            )}

            {activeTab === "collections" && (
              <CollectionsEditor
                collections={cms.collections}
                onChange={(nextCollections) =>
                  setCms((prev) => ({ ...prev, collections: nextCollections }))
                }
              />
            )}

            {activeTab === "media" && (
              <div className="twf-gold-rim-light bg-[#FFFFFF] border border-[#E0E0E0] rounded-[20px] p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E0E0E0] pb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-light uppercase tracking-[1.5px] text-[#000000]">
                      Media Library &amp; Cloud Storage
                    </h3>
                    <p className="text-xs text-[#838383]">
                      Upload photography and celebration reels or copy any URL for use across pages.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMediaModalOpen(true)}
                    className="px-5 py-2.5 rounded-full bg-[#000000] hover:bg-[#FF3333] text-white text-xs font-medium inline-flex items-center gap-2 transition-colors"
                  >
                    <Upload size={14} />
                    <span>Open Media Browser &amp; Uploader</span>
                  </button>
                </div>
                <MediaQuickGallery />
              </div>
            )}

            {activeTab === "global" && (
              <GlobalSiteEditor
                site={cms.site}
                onChange={(nextSite) => setCms((prev) => ({ ...prev, site: nextSite }))}
              />
            )}

            {activeTab === "theme" && (
              <ThemeDesignEditor
                theme={cms.theme}
                onChange={(nextTheme) => setCms((prev) => ({ ...prev, theme: nextTheme }))}
              />
            )}

            {activeTab === "setup" && <SupabaseSetupPanel storageMode={storageMode} />}
          </section>

          {/* Right Live Split-Screen Preview */}
          {showPreview && (
            <aside className="hidden xl:flex flex-col flex-1 border-l border-[#E0E0E0] bg-[#F2F2F2] p-5 items-center justify-start">
              <div className="w-full flex items-center justify-between mb-3 px-1">
                <span className="text-[11px] font-medium uppercase tracking-[1.5px] text-[#838383]">
                  Live Preview: {previewRoute} ({previewDevice})
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#000000] text-[#F8E5C1] text-[10px] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF3333] animate-pulse" />
                  {previewReady ? "Synced" : "Connecting..."}
                </span>
              </div>
              <div
                className={`twf-gold-rim bg-white overflow-hidden transition-all duration-300 h-[calc(100vh-120px)] shadow-2xl ${
                  previewDevice === "mobile"
                    ? "w-[390px] rounded-[28px] border-[6px] border-[#000000]"
                    : "w-full rounded-[20px] border border-[#E0E0E0]"
                }`}
              >
                <iframe
                  ref={iframeRef}
                  key={previewRoute}
                  src={`${previewRoute}?cmsPreview=1`}
                  title="Wedding Flora Live Preview"
                  className="w-full h-full border-0"
                />
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Toast Notice */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3 rounded-full shadow-2xl border text-xs font-medium flex items-center gap-2 ${
            toast.type === "ok"
              ? "bg-[#000000] text-[#FAFAFA] border-[#F8E5C1]/35"
              : "bg-[#FF3333] text-white border-[#FF3333]"
          }`}
        >
          <CheckCircle2 size={15} className="text-[#FF3333] shrink-0" />
          <span>{toast.msg}</span>
        </div>
      )}

      <MediaPickerModal
        open={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        onSelect={(url) => {
          if (typeof navigator !== "undefined" && navigator.clipboard) {
            void navigator.clipboard.writeText(url);
            showNotice("ok", `Copied URL to clipboard: ${url}`);
          }
        }}
      />
    </div>
  );
}

function MediaQuickGallery() {
  const [assets, setAssets] = useState<MediaAssetItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/cms/media")
      .then((r) => r.json())
      .then((json: { assets?: MediaAssetItem[] }) => {
        setAssets(json.assets ?? []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-xs text-[#838383] py-6">Loading media assets...</p>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
      {assets.slice(0, 24).map((asset) => (
        <div
          key={asset.url}
          className="border border-[#E0E0E0] rounded-[14px] overflow-hidden bg-[#FAFAFA]"
        >
          <div className="relative aspect-[4/3] bg-[#000000]">
            {asset.type === "video" ? (
              <video src={asset.url} muted className="w-full h-full object-cover" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
            )}
          </div>
          <div className="p-2.5">
            <p className="text-[11px] font-medium truncate text-[#000000]">{asset.name}</p>
            <p className="text-[10px] text-[#838383] truncate">{asset.url}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function SupabaseSetupPanel({
  storageMode,
}: {
  storageMode: "supabase" | "local-dev" | "unconfigured";
}) {
  const cloudinaryReady = Boolean(process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME);

  return (
    <div className="twf-gold-rim-light bg-[#FFFFFF] border border-[#E0E0E0] rounded-[20px] p-6 space-y-4 text-xs leading-relaxed">
      <h3 className="font-serif text-xl font-light uppercase tracking-[1.5px] text-[#000000] border-b border-[#E0E0E0] pb-3">
        Supabase &amp; Cloudinary Production Setup
      </h3>
      <div className="flex flex-wrap gap-3">
        <span className="px-3.5 py-1.5 rounded-full bg-[#F2F2F2] text-[#000000]">
          CMS Database:{" "}
          <strong className="uppercase text-[#FF3333]">{storageMode}</strong>
        </span>
        <span className="px-3.5 py-1.5 rounded-full bg-[#F2F2F2] text-[#000000]">
          Media CDN:{" "}
          <strong className="uppercase text-[#FF3333]">
            {cloudinaryReady ? "Cloudinary Direct CDN" : "Supabase / Local"}
          </strong>
        </span>
      </div>
      <ol className="list-decimal pl-5 space-y-2 text-[#838383]">
        <li>
          Open your Supabase project <strong>SQL Editor</strong>, paste{" "}
          <code>supabase/schema.sql</code>, and click <strong>Run</strong>.
        </li>
        <li>
          Ensure <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, <code>SUPABASE_SERVICE_ROLE_KEY</code>,{" "}
          <code>NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME</code>,{" "}
          <code>NEXT_PUBLIC_CLOUDINARY_API_KEY</code>, and{" "}
          <code>CLOUDINARY_API_SECRET</code> are configured in Environment Variables.
        </li>
        <li>
          Sign in at <code>/admin/login</code> using an authorized admin allowlist email.
        </li>
      </ol>
    </div>
  );
}
