"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

const fieldClass =
  "w-full px-0 py-3 bg-transparent border-0 border-b border-[#9B8B6E]/35 text-[#1C1C1E] placeholder-[#686157]/55 text-sm font-normal focus:outline-none focus:border-[#1C1C1E] transition-colors rounded-none";

const labelClass =
  "text-[10.5px] uppercase tracking-[0.22em] text-[#686157] font-medium block";

export const EnquiryForm: React.FC = () => {
  const searchParams = useSearchParams();
  const initialPackage = searchParams.get("package") || "complete-regal-wedding";
  const rawDestination = searchParams.get("destination") || "Udaipur";
  const initialDestination =
    rawDestination.charAt(0).toUpperCase() + rawDestination.slice(1);
  const initialVenue = searchParams.get("venue") || "";

  const [formData, setFormData] = useState({
    fullName: "",
    partnerName: "",
    email: "",
    phone: "",
    weddingDate: "",
    destination: initialDestination,
    venue: initialVenue,
    guestCount: "150 - 300",
    packageChoice: initialPackage,
    budgetRange: "₹ 50L - ₹ 1 Cr",
    message: initialVenue
      ? `Enquiring about a wedding celebration at ${initialVenue} in ${initialDestination}.`
      : "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 650);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Wedding Flora team! I would like to enquire about wedding planning for ${formData.fullName || "our celebration"} in ${formData.destination} around ${formData.weddingDate || "upcoming season"}.`
  );

  if (isSubmitted) {
    return (
      <div className="p-8 sm:p-12 bg-[#FAF7F2] border border-[#9B8B6E]/25 rounded-[2px] text-center space-y-6">
        <div className="w-12 h-12 mx-auto rounded-full border border-[#9B8B6E]/40 text-[#6E5F46] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <span className="text-[10.5px] uppercase tracking-[0.26em] text-[#6E5F46] font-medium block">
            Enquiry Received
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1C1E]">
            Thank You, {formData.fullName || "Dear Family"}
          </h3>
          <p className="font-sans text-sm sm:text-base text-[#686157] max-w-lg mx-auto leading-relaxed">
            Our principal planning directors have received your note and will reach out personally within 24 hours.
          </p>
        </div>

        <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`${siteConfig.contact.whatsapp}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[2px] bg-[#1C1C1E] text-[#F5F0E8] font-sans text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-[#2C2C2C] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
          </a>

          <a
            href={siteConfig.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[2px] border border-[#1C1C1E]/25 text-[#1C1C1E] font-sans text-[11px] uppercase tracking-[0.18em] font-medium hover:border-[#1C1C1E] transition-colors"
          >
            <InstagramIcon className="w-4 h-4 text-[#6E5F46]" />
            <span>Instagram Journal</span>
          </a>
        </div>

        <div className="pt-4 border-t border-[#9B8B6E]/20 text-xs text-[#686157]">
          Prefer speaking directly? Call us on{" "}
          <a href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, "")}`} className="font-medium text-[#1C1C1E] underline underline-offset-4">
            {siteConfig.contact.phone}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-10 bg-[#FAF7F2] border border-[#9B8B6E]/20 rounded-[2px] space-y-7"
    >
      <div className="space-y-1.5 border-b border-[#9B8B6E]/20 pb-5">
        <span className="text-[10.5px] uppercase tracking-[0.26em] text-[#6E5F46] font-medium block">
          Private Consultation Request
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C1C1E]">
          Share Your Celebration Vision
        </h3>
        <p className="text-xs sm:text-sm text-[#686157]">
          Tell us a little about your dates and aesthetic sensibility to arrange a personal consultation.
        </p>

        {formData.venue && (
          <div className="mt-3 pt-3 border-t border-[#9B8B6E]/15 flex items-center justify-between text-xs">
            <span className="text-[#686157]">
              Selected Venue: <strong className="text-[#1C1C1E] font-medium">{formData.venue}</strong> ({formData.destination})
            </span>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, venue: "" })}
              className="text-[10px] uppercase tracking-wider text-[#6E5F46] hover:text-[#1C1C1E] underline"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
        <div className="space-y-1">
          <label htmlFor="wf-fullName" className={labelClass}>
            Host / Couple Name *
          </label>
          <input
            id="wf-fullName"
            type="text"
            required
            placeholder="Aanya Sharma"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className={fieldClass}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="wf-partnerName" className={labelClass}>
            Partner&apos;s Name
          </label>
          <input
            id="wf-partnerName"
            type="text"
            placeholder="Kabir Singhania"
            value={formData.partnerName}
            onChange={(e) => setFormData({ ...formData, partnerName: e.target.value })}
            className={fieldClass}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="wf-email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="wf-email"
            type="email"
            required
            placeholder="name@domain.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={fieldClass}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="wf-phone" className={labelClass}>
            Phone / WhatsApp *
          </label>
          <input
            id="wf-phone"
            type="tel"
            required
            placeholder="+91 63671 25514"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={fieldClass}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="wf-date" className={labelClass}>
            Preferred Dates / Season *
          </label>
          <input
            id="wf-date"
            type="text"
            required
            placeholder="e.g. November 2026"
            value={formData.weddingDate}
            onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
            className={fieldClass}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="wf-destination" className={labelClass}>
            Preferred Destination *
          </label>
          <select
            id="wf-destination"
            value={formData.destination}
            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
            className={fieldClass}
          >
            <option value="Jaipur">Jaipur (Pink City Estates)</option>
            <option value="Udaipur">Udaipur (Lake Palaces)</option>
            <option value="Jodhpur">Jodhpur (Heritage Forts)</option>
            <option value="Bikaner">Bikaner (Sandstone Palaces)</option>
            <option value="Pushkar">Pushkar (Desert Sanctuary)</option>
            <option value="Ranthambore">Ranthambore (Wilderness Estates)</option>
            <option value="Jaisalmer">Jaisalmer (Golden Citadel)</option>
            <option value="Jhunjhunu">Jhunjhunu (Painted Havelis)</option>
            <option value="Delhi NCR">Delhi NCR</option>
            <option value="Goa">Goa (Coastal Sanctuary)</option>
            <option value="Other Destination">Other Destination</option>
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="wf-guests" className={labelClass}>
            Estimated Guest Count
          </label>
          <select
            id="wf-guests"
            value={formData.guestCount}
            onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
            className={fieldClass}
          >
            <option value="Under 150">Under 150 Guests</option>
            <option value="150 - 300">150 - 300 Guests</option>
            <option value="300 - 600">300 - 600 Guests</option>
            <option value="600+">600+ Guests</option>
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="wf-package" className={labelClass}>
            Scope of Engagement
          </label>
          <select
            id="wf-package"
            value={formData.packageChoice}
            onChange={(e) => setFormData({ ...formData, packageChoice: e.target.value })}
            className={fieldClass}
          >
            <option value="complete-regal-wedding">Full-Service Turnkey Planning</option>
            <option value="royal-mandap-scenography">Event Styling &amp; Floral Scenography</option>
            <option value="sangeet-spectacular">Production, Music &amp; Entertainment</option>
            <option value="destination-concierge">Destination Procurement &amp; Hospitality</option>
            <option value="custom-bespoke">Bespoke Commission</option>
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <label htmlFor="wf-message" className={labelClass}>
          Notes &amp; Sensibility
        </label>
        <textarea
          id="wf-message"
          rows={3}
          placeholder="Tell us about the atmosphere, ceremonies, and venues you are drawn to..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={fieldClass}
        />
      </div>

      <div className="pt-2 space-y-3">
        <Button type="submit" variant="primary" fullWidth size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending Note..." : "Submit Private Enquiry"}
        </Button>
        <p className="text-[11px] text-[#686157] text-center">
          Handled with strict discretion directly by our principal directors.
        </p>
      </div>
    </form>
  );
};
