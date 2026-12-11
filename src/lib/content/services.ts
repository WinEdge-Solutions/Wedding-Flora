export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  imageUrl: string;
}

export interface OperationalPillar {
  title: string;
  description: string;
  iconName: string;
}

export const operationalPillars: OperationalPillar[] = [
  {
    title: "Clear Budgets & Contracts",
    description:
      "We negotiate fair hotel rates, review every vendor contract, and keep every rupee transparent from day one.",
    iconName: "FileCheck",
  },
  {
    title: "Minute-by-Minute Timelines",
    description:
      "One clear master schedule aligning sacred phera timings, family entries, soundchecks, and dinner service.",
    iconName: "Clock",
  },
  {
    title: "Seamless Travel & Arrivals",
    description:
      "Live flight tracking, friendly airport pickup teams, and smooth guest transfers so nobody waits around.",
    iconName: "Plane",
  },
  {
    title: "Smart Room & Fleet Planning",
    description:
      "VIP suite assignments for close family, fast hotel check-ins, and dedicated chauffeur cars on standby.",
    iconName: "Key",
  },
  {
    title: "Dedicated Bridal & Family Team",
    description:
      "Personal wedding shadows stay with the bride, groom, and parents to handle outfits, safas, and last-minute needs.",
    iconName: "Crown",
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: "planning-reccee-process",
    title: "Wedding Planning & Site Visits",
    tagline: "Step-by-step planning so your family enjoys every ceremony stress-free",
    description:
      "Great Indian weddings start with thoughtful planning. From visiting wedding venues across Rajasthan to building your wedding budget and ceremony schedule, we handle every detail behind the scenes.",
    features: [
      "Personal wedding directors looking after the couple and parents across every event",
      "Full venue site visits (reccees) to check space layout, power backup, and guest comfort",
      "Clear wedding timelines keeping haldi, mehendi, sangeet, and pheras running on time",
      "Honest vendor budgets, contract checks, and backup weather plans before the big day",
    ],
    imageUrl: "/images/services/pinterest-planning.jpg",
  },
  {
    id: "destination-venue",
    title: "Destination & Palace Venues",
    tagline: "Handpicked palaces, heritage resorts, and scenic wedding venues across India",
    description:
      "Finding the right palace or beachfront resort sets the tone for your entire wedding weekend. We shortlist the best properties in Udaipur, Jaipur, Jodhpur, and Goa and lock in full buyout deals for you.",
    features: [
      "Insider access to royal palaces, desert forts, and luxury resorts in Rajasthan and Goa",
      "Group room blocks, exclusive property buyouts, and transparent hotel contract terms",
      "Full handling of heritage venue permissions, local permits, and sound rules",
      "Detailed floor-plan checks to match guest counts for each ceremony effortlessly",
    ],
    imageUrl: "/images/services/pinterest-destination.jpg",
  },
  {
    id: "event-styling",
    title: "Mandap Decor & Wedding Styling",
    tagline: "Fresh floral mandaps, moodboards, and warm candlelit reception tables",
    description:
      "Every event deserves its own mood and personality. Our wedding designers create custom floral mandaps, cozy daytime haldi corners, and candlelit reception dinners using fresh seasonal blooms.",
    features: [
      "3D wedding design previews and custom color palettes shared well before the wedding",
      "Fresh marigold, mogra, rose, and orchid mandaps built around your chosen setting",
      "Warm fairy-light canopies, crystal chandeliers, and romantic brass diyas at dusk",
      "Custom wedding stationery, table menus, linen palettes, and floral seating charts",
    ],
    imageUrl: "/images/services/pinterest-styling.jpg",
  },
  {
    id: "hospitality-logistics",
    title: "Guest Hospitality & Logistics",
    tagline: "Warm Atithi Devo Bhava care from airport welcome to fond farewell",
    description:
      "Your guests travel far to celebrate with you—we make sure every single family member feels pampered. Our 24/7 hospitality desk coordinates airport pickups, hotel check-ins, room deliveries, and concierge requests.",
    features: [
      "24/7 airport and hotel welcome desks with warm floral greetings and fast check-in",
      "Express room key handovers and smooth luggage delivery directly to guest suites",
      "Dedicated fleet of luxury sedans, SUVs, and AC coaches managed cleanly on schedule",
      "On-site hospitality helpers for saree draping, safa tying, steaming, and local care",
    ],
    imageUrl: "/images/services/pinterest-hospitality.jpg",
  },
  {
    id: "artist-entertainment",
    title: "Sangeet Artists & Live Entertainment",
    tagline: "Live singers, Bollywood stars, folk musicians, and concert-ready DJs",
    description:
      "Music brings generations together on the dance floor. Whether you dream of an intimate Sufi evening beneath palace stars, traditional Rajasthani folk artists, or a high-energy Bollywood Sangeet, we book and manage every act.",
    features: [
      "Direct booking of playback singers, Sufi bands, DJs, emcees, and traditional folk artists",
      "Experienced Sangeet choreographers and custom family performance music tracks",
      "Seamless soundchecks, artist travel, green-room comfort, and backstage security",
      "Curated daytime acoustic ensembles for haldi, mehendi, and poolside brunches",
    ],
    imageUrl: "/images/services/pinterest-entertainment.jpg",
  },
  {
    id: "production-technical",
    title: "Stage Lighting, Sound & SFX",
    tagline: "Crystal-clear sound, grand stage setups, cold pyro, and dramatic lighting",
    description:
      "Flawless sound and lighting turn beautiful spaces into unforgettable experiences. We manage waterproof German hangars, concert-grade audio engineering, architectural palace lighting, and sparkling cold pyro effects.",
    features: [
      "Weather-safe wedding domes, sturdy dance floors, and custom performance stages",
      "Balanced sound systems calibrated for open courtyards and heritage ballrooms",
      "Warm architectural pin-spot lighting, curved LED stages, and starlit ceiling rigs",
      "Smokeless cold pyrotechnics, floating low-fog clouds, and grand skyshot moments",
    ],
    imageUrl: "/images/services/pinterest-production.jpg",
  },
  {
    id: "gifting-hampers",
    title: "Wedding Hampers & Guest Favors",
    tagline: "Thoughtful welcome baskets, artisanal mithai boxes, and keepsake gifts",
    description:
      "Welcome guests into their hotel rooms with curated hampers that feel personal and local. From handmade regional sweets and hangover kits to silver-plated keepsakes and personalized wedding notes, we pack and deliver every box.",
    features: [
      "Curated welcome hampers with fresh artisan mithai, dry fruits, tea, and recovery kits",
      "Handcrafted return favors like brass keepsakes, scented mogra candles, and potlis",
      "Themed daily room drops matched to your haldi, sangeet, and wedding colors",
      "Custom monogram boxes, silk ribbons, and warm welcome cards from the family",
    ],
    imageUrl: "/images/services/pinterest-gifting.jpg",
  },
  {
    id: "photography-bts",
    title: "Wedding Photography & BTS Reels",
    tagline: "Natural candid photos, 4K wedding films, and next-day Instagram reels",
    description:
      "Hold onto the glances, laughter, and happy tears forever. We pair editorial fine-art wedding photographers and cinema filmmakers with dedicated behind-the-scenes (BTS) creators for instant shareable family reels.",
    features: [
      "Natural bridal portraits and candid photography capturing genuine family emotions",
      "Cinematic 4K wedding trailers, full ceremony films, and breathtaking drone shots",
      "Dedicated BTS content team delivering same-day vertical reels ready for Instagram",
      "Synced coordination with event lighting teams so every frame looks magazine-ready",
    ],
    imageUrl: "/images/services/pinterest-photography.jpg",
  },
];
