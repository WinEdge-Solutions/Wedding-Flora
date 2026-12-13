import React from "react";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata = {
  title: "Real Indian Weddings Planned in Udaipur, Jaipur & Jodhpur | Wedding Flora",
  description:
    "Browse real multi-day Indian weddings planned by Wedding Flora—see full guest counts, palace venues, Haldi, Mehendi, Sangeet nights, and family reviews.",
};

export default function CelebrationsPage() {
  return <DynamicSubpageView pageKey="celebrations" />;
}
