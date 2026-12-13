import React from "react";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata = {
  title: "Indian Destination Wedding Guides & Cost Tips | Wedding Flora Blog",
  description:
    "Simple, honest wedding planning guides: Rajasthan wedding costs in 2026, Udaipur vs Jaipur venues, NRI wedding tips, mandap decor ideas, and Hindu wedding rituals explained.",
};

export default function BlogHubPage() {
  return <DynamicSubpageView pageKey="blog" />;
}
