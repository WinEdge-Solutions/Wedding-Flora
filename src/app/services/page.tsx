import React from "react";
import type { Metadata } from "next";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata: Metadata = {
  title: "Luxury Wedding Planning Services in India | Wedding Flora",
  description:
    "Explore end-to-end Indian wedding planning services: destination palace venues in Udaipur & Jaipur, floral mandap decor, 24/7 guest hospitality, Sangeet entertainment, sound & cold pyro, custom welcome hampers, and candid wedding photography.",
  keywords: [
    "luxury wedding planner India",
    "destination wedding planning Udaipur Jaipur",
    "Indian wedding mandap decor",
    "wedding guest hospitality logistics",
    "Sangeet artist booking India",
    "wedding welcome hampers favors",
    "candid wedding photography films",
  ],
};

export default function ServicesPage() {
  return <DynamicSubpageView pageKey="services" />;
}
