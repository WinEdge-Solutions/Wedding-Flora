import React from "react";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata = {
  title: "Wedding Mandap, Haldi & Sangeet Decor Photos | Wedding Flora",
  description:
    "Browse high-resolution photos of Indian wedding mandaps, floral Haldi courtyards, Sangeet dance stages, and palace reception tables across Jaipur and Udaipur.",
};

export default function PhotoGalleryPage() {
  return <DynamicSubpageView pageKey="gallery" galleryMode="photos" />;
}
