import React from "react";
import { DynamicSubpageView } from "@/components/cms/DynamicSubpageView";

export const metadata = {
  title: "Book a Free Wedding Planning Consultation | Wedding Flora Jaipur",
  description:
    "Contact Wedding Flora for a free consultation, Rajasthan palace venue availability, and clear destination wedding cost estimates across Udaipur, Jaipur & Jodhpur.",
};

export default function ContactPage() {
  return <DynamicSubpageView pageKey="contact" />;
}
