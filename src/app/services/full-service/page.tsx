import React from "react";
import type { Metadata } from "next";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata: Metadata = {
  title: "Full-Service Wedding Atelier & Turnkey Planning | Wedding Flora",
  description:
    "Complete wedding planning, palace venue sourcing, floral mandap design, Sangeet stage production, 24/7 guest concierge, hampers, and candid 4K photography across Jaipur, Udaipur, Jodhpur & Goa.",
};

export default function FullServicePage() {
  return <DynamicSubpageView pageKey="services" />;
}
