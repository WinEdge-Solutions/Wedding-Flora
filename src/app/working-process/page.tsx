import React from "react";
import type { Metadata } from "next";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata: Metadata = {
  title: "Our 7-Step Wedding Planning Process & Ceremonies | Wedding Flora",
  description:
    "See how Wedding Flora plans your destination wedding in 7 clear steps—from venue site visits, 3D decor renders, and transparent budgets to Haldi, Mehendi, Sangeet, and Vedic Pheras across Udaipur & Jaipur.",
  keywords: [
    "Indian wedding planning process",
    "destination wedding checklist India",
    "wedding planning steps Udaipur Jaipur",
    "Haldi Mehendi Sangeet Pheras planner",
    "Indian wedding ritual planner",
  ],
};

export default function WorkingProcessPage() {
  return <DynamicSubpageView pageKey="workingProcess" />;
}
