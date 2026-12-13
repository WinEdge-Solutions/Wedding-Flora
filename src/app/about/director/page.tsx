import React from "react";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata = {
  title: "Meet Our Founder & Director | Wedding Flora Jaipur",
  description:
    "Meet the founder behind Wedding Flora—guiding families step by step with honest wedding budgets, custom floral mandap design, and calm palace celebrations in Jaipur & Udaipur.",
};

export default function DirectorPage() {
  return <DynamicSubpageView pageKey="director" />;
}
