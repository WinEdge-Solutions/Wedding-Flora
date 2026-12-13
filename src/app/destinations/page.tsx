import React from "react";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata = {
  title: "Best Rajasthan Wedding Venues & Palace Cities | Wedding Flora",
  description:
    "Compare top destination wedding cities in Rajasthan: 70+ palaces and 5-star resorts across Jaipur, Udaipur, Jodhpur, Bikaner, Pushkar, Ranthambore, Jaisalmer & Jhunjhunu.",
};

export default function DestinationsPage() {
  return <DynamicSubpageView pageKey="destinations" />;
}
