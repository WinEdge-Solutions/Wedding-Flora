import React from "react";
import type { Metadata } from "next";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata: Metadata = {
  title: "Our 6-Step Wedding Planning Process & Ceremonies | Wedding Flora",
  description:
    "See how Wedding Flora plans your celebration in 6 clear steps—from your first conversation, conceptualisation, and design detailing to budgeting, execution, and the celebration.",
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
