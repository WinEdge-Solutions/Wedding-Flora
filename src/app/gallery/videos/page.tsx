import React from "react";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata = {
  title: "Real Wedding Videos & Palace Sangeet Highlights | Wedding Flora",
  description:
    "Watch short wedding highlight videos of live Sangeet nights, couple Baraat entrances, and floral pheras filmed in Udaipur, Jaipur, and Jodhpur.",
};

export default function VideoGalleryPage() {
  return <DynamicSubpageView pageKey="gallery" galleryMode="videos" />;
}
