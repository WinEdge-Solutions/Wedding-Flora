import React from "react";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata = {
  title: "Indian Wedding Decor Photos & Highlight Videos | Wedding Flora Gallery",
  description:
    "View real wedding photos and highlight videos planned by Wedding Flora—floral mandap designs, Haldi setups, Sangeet stages, and palace receptions in Rajasthan.",
};

export default function GalleryPage() {
  return <DynamicSubpageView pageKey="gallery" galleryMode="all" />;
}
