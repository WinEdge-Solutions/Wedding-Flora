"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

const fieldClass =
  "w-full px-4 py-2.5 rounded-[12px] bg-[#FFFFFF] border border-[#BACAB6] font-body-lato font-normal text-[#12302A] placeholder-[#4A655D] text-sm focus:outline-none focus:border-[#FF2E8A] transition-colors";

const labelClass =
  "font-engraved font-bold text-[10px] uppercase tracking-[0.16em] text-[#12302A] block";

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
    `Hello Wedding Flora! I would like to enquire about wedding planning for ${formData.fullName || "our celebration"} in ${formData.destination} around ${formData.weddingDate || "upcoming season"}.`
  );

  if (isSubmitted) {
    return (
      <div className="p-8 sm:p-12 rounded-[20px] bg-[#DDE6DA] border border-[#BACAB6] text-center space-y-6">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#FF2E8A]/12 text-[#FF2E8A] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>

        <div className="space-y-1.5">
          <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#FF2E8A] block">
            Thank You — Request Sent
          </span>
          <h3 className="font-editorial font-bold text-3xl text-[#12302A]">
            We Received Your Details, {formData.fullName || "Dear Family"}
          </h3>
          <p className="font-body-lato font-normal text-sm text-[#183932] max-w-md mx-auto leading-relaxed">
            Our Jaipur &amp; Udaipur wedding planners have received your message and will call or email you within 24 hours with venue ideas and costs.
          </p>
        </div>

        <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`${siteConfig.contact.whatsapp}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#12302A] text-[#DDE6DA] font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
          </a>

          <a
            href={siteConfig.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#BACAB6] bg-[#FFFFFF] text-[#12302A] text-xs hover:border-[#12302A] transition-colors"
          >
            <InstagramIcon className="w-4 h-4 text-[#FF2E8A]" />
            <span>Instagram</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="twf-gold-rim-light p-5 sm:p-8 rounded-[18px] bg-[#DDE6DA] border border-[#BACAB6] space-y-5"
    >
      <div className="space-y-1 border-b border-[#12302A]/15 pb-3.5">
        <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#FF2E8A] block">
          Free Wedding Consultation
        </span>
        <h3 className="font-editorial font-bold text-2xl sm:text-3xl text-[#12302A]">
          Tell Us About Your Wedding
        </h3>
        <p className="font-body-lato font-normal text-xs sm:text-sm text-[#183932]">
          Share your preferred month, destination city, and approximate guest count to get free venue suggestions and a budget estimate.
        </p>

        {formData.venue && (
          <div className="mt-3 p-3 rounded-[12px] bg-[#FFFFFF] border border-[#BACAB6] text-[#12302A] flex items-center justify-between text-xs">
            <span>
              Selected Venue: <strong>{formData.venue}</strong> ({formData.destination})
            </span>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, venue: "" })}
              className="text-[#FF2E8A] underline text-[11px]"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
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

        <div className="space-y-1.5">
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

        <div className="space-y-1.5">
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

        <div className="space-y-1.5">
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

        <div className="space-y-1.5">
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

        <div className="space-y-1.5">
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

        <div className="space-y-1.5">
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

        <div className="space-y-1.5">
          <label htmlFor="wf-package" className={labelClass}>
            What Do You Need Help With?
          </label>
          <select
            id="wf-package"
            value={formData.packageChoice}
            onChange={(e) => setFormData({ ...formData, packageChoice: e.target.value })}
            className={fieldClass}
          >
            <option value="complete-regal-wedding">Complete End-to-End Wedding Planning</option>
            <option value="royal-mandap-scenography">Mandap &amp; Floral Event Decor</option>
            <option value="sangeet-spectacular">Sangeet Night, Music &amp; Stage Production</option>
            <option value="destination-concierge">Venue Booking &amp; Guest Hospitality</option>
            <option value="custom-bespoke">Custom Wedding Services</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="wf-message" className={labelClass}>
          Additional Notes or Questions
        </label>
        <textarea
          id="wf-message"
          rows={3}
          placeholder="Tell us what kind of wedding venue, budget range, or functions you have in mind..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={fieldClass}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 rounded-full bg-[#FF2E8A] hover:bg-[#12302A] text-[#FFFFFF] hover:text-[#DDE6DA] font-engraved font-bold text-[11.5px] uppercase tracking-[0.14em] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <span>{isSubmitting ? "Sending Request..." : "Get Free Wedding Quote"}</span>
        <ArrowRight size={15} />
      </button>

      <p className="font-body-lato font-semibold text-[11px] text-[#4A655D] text-center">
        100% private &amp; answered personally by our senior Jaipur planning team.
      </p>
    </form>
  );
};
