export interface PackageTier {
  id: string;
  name: string;
  eyebrow: string;
  priceNote: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export const packagesData: PackageTier[] = [
  {
    id: "royal-mandap-scenography",
    name: "Mandap & Full Event Decor Package",
    eyebrow: "Fresh Flowers & Custom Styling",
    priceNote: "Custom Quote",
    description:
      "Bespoke floral mandap setup, bright marigold Haldi and Mehendi corners, warm candlelit dinner tables, and 3D visual previews for your main ceremonies.",
    features: [
      "3D decor previews shared before wedding week so you approve every look",
      "Custom outdoor floral mandap with fresh rose, jasmine & marigold garlands",
      "Warm fairy-light walkways, brass oil lamps & candlelit entrance arches",
      "Matching dinner tables, centerpieces, linen palettes & floral signage",
      "On-site floral installation team managing setup & overnight flower refreshes",
    ],
    recommended: false,
  },
  {
    id: "complete-regal-wedding",
    name: "Complete A-to-Z Wedding Planning Package",
    eyebrow: "Our Most Popular Full-Service Package",
    priceNote: "Custom Quote",
    description:
      "End-to-end wedding planning, palace venue negotiation, decor design, artist bookings, guest travel & on-site family care across Rajasthan, Delhi NCR, and Goa.",
    features: [
      "All functions managed smoothly (Mehendi, Haldi, Sangeet, Pheras & Reception)",
      "Palace & 5-star resort venue visits, comparisons, and best hotel rate negotiation",
      "Live singer, Sufi band, choreographer & Bollywood DJ booking",
      "Complete Baraat arrangements (vintage car, dhol, brass band & rose petals)",
      "3D mandap & stage design, clear sound, palace lighting & safe cold pyro",
      "24/7 hotel guest hospitality desk, airport transfers & room gift hampers",
      "Personal wedding coordinators staying beside the bride, groom & parents",
    ],
    recommended: true,
  },
  {
    id: "sangeet-spectacular",
    name: "Sangeet Night, Stage & Sound Package",
    eyebrow: "Music, Lighting & Dance Production",
    priceNote: "Custom Quote",
    description:
      "Ideal for families wanting a lively Sangeet party with crisp outdoor acoustics, warm stage lighting, live performers, and smooth family dance cues.",
    features: [
      "Custom stage setup, smooth dance floors, and clear outdoor speaker systems",
      "Warm stage lighting, ambient palace wash lights & optional curved LED walls",
      "Booking of live singers, anchors, DJs & rehearsal scheduling for family dances",
      "Stylish cocktail bar decor paired with chill-out guest lounge zones",
      "Smokeless cold sparklers, low fog effects & smooth late-night afterparty flow",
    ],
    recommended: false,
  },
  {
    id: "destination-concierge",
    name: "Guest Hospitality, Travel & Logistics Package",
    eyebrow: "Warm Family & Guest Care",
    priceNote: "Custom Quote",
    description:
      "Complete guest welcome desks, flight tracking, fleet scheduling, hotel check-ins, and personalized room hampers for 150 to 1,000+ outstation guests.",
    features: [
      "Smooth RSVP tracking, guest room allotment lists & digital wedding itineraries",
      "Scheduled airport and railway station pickups with dedicated standby cars",
      "24/7 hotel lobby welcome team greeting relatives with tilak & refreshments",
      "Custom welcome baskets, handmade mithai boxes & handwritten family notes",
      "On-site helpers for turban (Safa) tying, saree draping & outfit steaming",
      "Dedicated elder-care support, luggage handling & emergency desk round the clock",
    ],
    recommended: false,
  },
];
