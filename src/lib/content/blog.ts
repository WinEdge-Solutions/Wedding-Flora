export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Destination Planning" | "Venue Guides" | "NRI Concierge" | "Decor & Scenography" | "Rituals & Traditions";
  readTime: string;
  publishedAt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  coverImage: string;
  tags: string[];
  content: {
    heading?: string;
    paragraphs: string[];
    callout?: string;
  }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "destination-wedding-cost-rajasthan-guide",
    title: "How Much Does a Destination Wedding in Rajasthan Cost? (2026 Budget Guide)",
    excerpt:
      "A clear, honest cost breakdown for hosting a 3-day palace wedding in Udaipur, Jaipur, or Jodhpur—covering rooms, meals, mandap decor, and live entertainment.",
    category: "Destination Planning",
    readTime: "7 min read",
    publishedAt: "October 2026",
    author: {
      name: "Planning Directors",
      role: "Wedding Budget Team",
      avatar: "/images/logo-transparent.png",
    },
    coverImage: "/images/service-royal-night.jpg",
    tags: ["Rajasthan Wedding Cost", "Jaipur Udaipur Budget", "Hotel Room Rates", "Destination Planning"],
    content: [
      {
        heading: "What Does a 3-Day Rajasthan Wedding Really Cost?",
        paragraphs: [
          "Planning a destination wedding in a Rajasthani palace or 5-star resort is easier when you see clear numbers early on. Total spending depends mostly on your guest count, selected hotel tier, and the dates you choose.",
          "As a realistic guide, a 3-day wedding for 150 to 300 guests at a quality palace hotel or 5-star resort in Udaipur, Jaipur, or Jodhpur typically ranges between ₹50 Lakhs and ₹2.5 Crores all-inclusive.",
        ],
        callout:
          "Money-Saving Tip: Picking mid-week dates (Tuesday–Thursday) or shoulder months (September, October, or early March) often unlocks 20% to 35% lower room and banquet rates.",
      },
      {
        heading: "Where Does the Wedding Budget Go? (4 Main Parts)",
        paragraphs: [
          "1. Hotel Rooms, Meals & Venue Fees (45%–50%): Properties like Rambagh Palace, The Leela, or Fairmont require a minimum guest room block. Booking all rooms together (a full buyout) gives your family complete privacy and flexible event timings.",
          "2. Mandap Decor, Flowers & Stage Setup (25%–30%): Covers fresh floral mandaps, Haldi and Mehendi seating, Sangeet stage lighting, dance floors, and dinner table flowers.",
          "3. Catering Upgrades & Welcome Drinks (10%–15%): Live regional food counters, special late-night snacks, and beverage packages.",
          "4. Artists, Music, Sound & Logistics (10%–15%): Live singers, DJs, Rajasthani folk troupes, photographers, airport pickups, and wedding hampers.",
        ],
      },
      {
        heading: "How Wedding Flora Protects Your Budget",
        paragraphs: [
          "We share itemized budgets cleanly with zero hidden vendor markups. We negotiate room contracts and decor rates directly with hotels and local suppliers so your family gets maximum value.",
        ],
      },
    ],
  },
  {
    slug: "udaipur-vs-jaipur-destination-wedding",
    title: "Udaipur vs Jaipur: Which City Is Better for Your Destination Wedding?",
    excerpt:
      "Compare India's two favorite royal wedding cities—romance beside Lake Pichola in Udaipur vs grand palaces, big guest counts, and easy airport flights in Jaipur.",
    category: "Venue Guides",
    readTime: "6 min read",
    publishedAt: "October 2026",
    author: {
      name: "Destination Scouting Desk",
      role: "Senior Venue Specialist",
      avatar: "/images/logo-transparent.png",
    },
    coverImage: "/images/hero/varmala-exchange.jpg",
    tags: ["Udaipur vs Jaipur", "Best Wedding Venues Rajasthan", "Jaipur Palaces", "Udaipur Lake Hotels"],
    content: [
      {
        heading: "Two Iconic Cities With Two Very Different Moods",
        paragraphs: [
          "When couples choose Rajasthan for their wedding, the first decision is almost always Udaipur vs Jaipur. Both offer world-famous 5-star hospitality, yet each suits a slightly different style and guest list.",
        ],
      },
      {
        heading: "Choose Udaipur for Lakeside Romance & Intimate Luxury",
        paragraphs: [
          "Udaipur feels peaceful and scenic, surrounded by calm lakes and green Aravalli hills. Waterfront properties like The Oberoi Udaivilas, The Leela Palace, Taj Aravali, and RAAS Devigarh create unforgettable boat entrances and sunset mandap views.",
          "Best for: Weddings of 150 to 350 guests looking for lakeside vows, quiet courtyard dinners, and relaxed two-or-three-day getaways.",
        ],
      },
      {
        heading: "Choose Jaipur for Grand Scale & Effortless Travel",
        paragraphs: [
          "Jaipur offers iconic pink sandstone architecture and larger hotel inventories—including Fairmont Jaipur, Rambagh Palace, Jai Mahal Palace, and Alila Fort Bishangarh—making it easy to host bigger celebrations comfortably.",
          "Best for: Larger weddings (250 to 800+ guests), grand Baraat processions, multi-stage Sangeet parties, and families flying in via direct international or metro flights.",
        ],
        callout:
          "Travel Tip: Jaipur International Airport and direct expressways from Delhi NCR make Jaipur faster and less expensive for guests traveling from across India or overseas.",
      },
    ],
  },
  {
    slug: "nri-destination-wedding-india-guide",
    title: "Planning an Indian Wedding From the USA, UK, Canada or Dubai (Simple NRI Guide)",
    excerpt:
      "How overseas couples and parents can smoothly plan a multi-day palace wedding in Rajasthan using 3D previews, timezone-friendly calls, and full guest airport pickup.",
    category: "NRI Concierge",
    readTime: "8 min read",
    publishedAt: "September 2026",
    author: {
      name: "International Concierge",
      role: "NRI Family Support Team",
      avatar: "/images/logo-transparent.png",
    },
    coverImage: "/images/service-crystal-reception.jpg",
    tags: ["NRI Wedding Planner India", "Remote Wedding Planning", "Indian Wedding From USA UK", "Guest Travel India"],
    content: [
      {
        heading: "How to Plan Stress-Free Across Timezones",
        paragraphs: [
          "Living in New York, London, Toronto, or Dubai while organizing a three-day Indian wedding often raises worries: How do you check hotel quality, finalize decor colors, or coordinate guests arriving on midnight international flights?",
          "More than half of Wedding Flora's families live outside India. We follow a straightforward remote planning process built specifically so you only need one short planning visit—or none at all.",
        ],
      },
      {
        heading: "Three Things That Make Overseas Planning Easy",
        paragraphs: [
          "1. Clear 3D Design Previews: Before anything is ordered, we send detailed 3D visual renders of your Haldi, Mehendi, Sangeet stage, and wedding mandap so you approve colors, lighting, and seating right from home.",
          "2. Complete Guest Airport & Visa Logistics: From Delhi and Jaipur airport greeters to dedicated hotel reception desks, SIM/currency help, and room gift baskets, every visiting friend feels looked after.",
          "3. Convenient Video Calls & Single Contact: Your lead planner matches evening/weekend calls in US, UK, Canada, or UAE timezones and keeps budgets, vendor bookings, and schedules updated in one shared folder.",
        ],
        callout:
          "Bonus Support: We also connect overseas brides and grooms with trusted tailors, saree drapers, and safa-tying teams on-site during wedding week.",
      },
    ],
  },
  {
    slug: "sacred-vedic-mandap-design-trends",
    title: "Beautiful Indian Wedding Mandap & Floral Decor Ideas (With Clear Previews)",
    excerpt:
      "Explore popular outdoor mandap styles—from fresh white jasmine and lotus canopies to sunset palace courtyards—and learn what looks best in natural light.",
    category: "Decor & Scenography",
    readTime: "5 min read",
    publishedAt: "September 2026",
    author: {
      name: "Design Studio",
      role: "Head of Wedding Decor",
      avatar: "/images/logo-transparent.png",
    },
    coverImage: "/images/services/pinterest-styling.jpg",
    tags: ["Indian Mandap Decor", "Floral Wedding Ideas", "Outdoor Wedding Mandap", "Varmala Stage"],
    content: [
      {
        heading: "Designing a Mandap That Feels Calm and Personal",
        paragraphs: [
          "Your wedding mandap is where family gathers closely for your Varmala and Pheras—and it frames nearly every ceremony photograph and video.",
          "Instead of heavy synthetic backdrops that hide a palace's natural beauty, today's top couples prefer open, airy floral structures that blend fresh Indian blooms with heritage architecture.",
        ],
      },
      {
        heading: "Four Mandap Styles Families Love Most Right Now",
        paragraphs: [
          "• Open Lakeside & Courtyard Mandaps: Clean wooden or carved pillars topped with light floral garlands so surrounding water or sandstone arches remain clearly visible.",
          "• Fragrant Mogra & Rose Canopies: Fresh jasmine strings, pink garden roses, and brass bells that fill the ceremony space with natural fragrance.",
          "• Ivory, Blush & Warm Gold Palettes: Soft pastel drapery with glowing hurricane candles creating timeless daylight and twilight photographs.",
          "• Shaded Seating for Guest Comfort: Thoughtful fans, misting options, parasols, and tiered cushions so elders enjoy every mantra in comfort.",
        ],
      },
    ],
  },
  {
    slug: "concert-grade-sangeet-night-production",
    title: "How to Plan an Amazing Sangeet Night: Sound, Stage, Lighting & Family Dances",
    excerpt:
      "Everything needed for a fun, stress-free Sangeet party—clear courtyard sound, warm stage lighting, live singers, DJ flow, and dance rehearsal timing.",
    category: "Decor & Scenography",
    readTime: "5 min read",
    publishedAt: "August 2026",
    author: {
      name: "Live Production Team",
      role: "Audio & Event Stage Lead",
      avatar: "/images/logo-transparent.png",
    },
    coverImage: "/images/service-sangeet-dance.jpg",
    tags: ["Sangeet Night Ideas", "Wedding Stage Sound Lighting", "Live Sangeet Band", "Indian Cocktail Gala"],
    content: [
      {
        heading: "What Separates a Great Sangeet From an Average One?",
        paragraphs: [
          "A memorable Sangeet feels joyful for every age group—from cousins dancing on stage to grandparents clapping comfortably at dinner tables—without screeching microphones or awkward pauses between tracks.",
        ],
      },
      {
        heading: "Four Simple Keys to a Seamless Sangeet Party",
        paragraphs: [
          "1. Balanced Outdoor Sound: Heritage forts echo easily; well-placed speakers ensure song lyrics sound crisp and lively on the dance floor without overwhelming dining guests nearby.",
          "2. Tight Performance Flow: Keeping family dance blocks snappy (around 45 minutes total) keeps energy high before opening the floor to your DJ and live band.",
          "3. Warm Face Lighting & LED Graphics: Good warm front-lighting ensures family expressions show clearly on phones and cameras instead of harsh neon shadows.",
          "4. Soundchecks Done Early: Testing every backing track, anchor mic, and cold sparkler hours before guests arrive guarantees zero technical glitches.",
        ],
      },
    ],
  },
  {
    slug: "sacred-anatomy-vedic-rituals-guide",
    title: "Simple Guide to Hindu Wedding Rituals: Meaning of Haldi, Mehendi & 7 Pheras",
    excerpt:
      "Understand the warm meaning behind Ganesh Pujan, Haldi, Mehendi, Baraat, Varmala, Kanyadaan, and the 7 sacred Pheras (Saptapadi) in easy language.",
    category: "Rituals & Traditions",
    readTime: "6 min read",
    publishedAt: "August 2026",
    author: {
      name: "Ceremony Planning Desk",
      role: "Family Traditions Coordinator",
      avatar: "/images/logo-transparent.png",
    },
    coverImage: "/images/rituals/pinterest-ritual-varmala.jpg",
    tags: ["Hindu Wedding Rituals", "7 Pheras Meaning", "Saptapadi Vows", "Varmala Haldi Guide"],
    content: [
      {
        heading: "Why Guests Love Knowing What Each Ceremony Means",
        paragraphs: [
          "For many Indian families—and especially international friends attending their first Indian wedding—understanding the meaning behind Haldi, Kanyadaan, Varmala, and the 7 Pheras turns every ritual into an emotional shared experience.",
        ],
      },
      {
        heading: "The 7 Pheras (Saptapadi) Explained Simply",
        paragraphs: [
          "Around the sacred fire (Agni), the bride and groom walk seven steps together—each representing a heartfelt promise for married life:",
          "1. First Step: Care for health, nourishment, and a happy home.",
          "2. Second Step: Strength to support each other emotionally and physically.",
          "3. Third Step: Building honest prosperity and generosity together.",
          "4. Fourth Step: Growing lifelong joy, respect, and harmony between both families.",
          "5. Fifth Step: Wishing blessings for future generations and family growth.",
          "6. Sixth Step: Walking calmly together through every season of life.",
          "7. Seventh Step: Lifelong friendship, loyalty, and unity as equal partners.",
        ],
      },
    ],
  },
];
