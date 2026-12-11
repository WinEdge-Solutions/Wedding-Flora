export interface ProcessStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  tagline: string;
  image: string;
  alt: string;
  description: string;
  keyPoints: string[];
  deliverable: string;
}

export interface SacredRitual {
  id: string;
  title: string;
  hindiTitle: string;
  significance: string;
  description: string;
  decorVibe: string;
  duration: string;
  image: string;
}

export interface RitualFaq {
  question: string;
  answer: string;
}

export const planningProcessSteps: ProcessStep[] = [
  {
    stepNumber: "01",
    title: "First Conversation & Vision Planning",
    subtitle: "Getting to Know Your Family",
    tagline: "Every celebration starts with a calm, unhurried talk",
    image: "/images/rituals/pinterest-process-1.jpg",
    alt: "Family wedding planning session beneath soft courtyard drapes",
    description:
      "We begin by listening carefully to both families—your traditions, guest count, preferred weather season, and dream wedding vibe. Understanding what matters most to your parents and to you gives the entire wedding a clear heart and direction.",
    keyPoints: [
      "Friendly deep-dive into family customs, rituals, and regional traditions",
      "Auspicious muhurat date alignment and weather-smart season advice",
      "Realistic guest-count sizing and celebration style brainstorming",
      "Clear planning roadmap tailored to your comfort and timeline",
    ],
    deliverable: "Custom Celebration Brief & Planning Calendar",
  },
  {
    stepNumber: "02",
    title: "Destination Scouting & Venue Booking",
    subtitle: "Choosing the Perfect Palace or Resort",
    tagline: "Udaipur, Jaipur, Jodhpur, Goa & Beyond",
    image: "/images/rituals/pinterest-process-2.jpg",
    alt: "Twilight palace arch overlooking lakefront wedding destination venue",
    description:
      "Finding the right venue makes half the wedding effortless. We shortlist palaces, heritage forts, and coastal resorts that fit your budget and guest list, walk through the spaces in person, and negotiate clear hotel contracts on your behalf.",
    keyPoints: [
      "Curated venue shortlists across Jaipur, Udaipur, Jodhpur, and Goa",
      "In-person walkthroughs checking lawns, courtyards, and suite counts",
      "Direct negotiation for full hotel buyouts and transparent payment terms",
      "Early checks on noise curfews, backup indoor halls, and local permits",
    ],
    deliverable: "Venue Comparison Guide & Negotiated Hotel Terms",
  },
  {
    stepNumber: "03",
    title: "Moodboards, Themes & Food Tasting",
    subtitle: "Crafting Each Function's Look & Flavor",
    tagline: "Personalized floral palettes & wedding menus",
    image: "/images/rituals/pinterest-process-3.jpg",
    alt: "Indian wedding decor moodboard with color palettes and ceremony sketches",
    description:
      "Once the venue is locked, our wedding designers build a custom theme for every function—bright sunshine yellows for Haldi, warm twilight elegance for Sangeet, and fresh jasmine florals for your Pheras—paired with food tastings and hospitality planning.",
    keyPoints: [
      "Bespoke color palettes and flower concepts tailored to each event",
      "Curated Indian & global wedding banquet menus with family tastings",
      "Matching invitations, welcome signage, and personalized room hampers",
      "Live music and artist suggestions matched to each ceremony mood",
    ],
    deliverable: "Complete Decor Concept & Menu Selection Pack",
  },
  {
    stepNumber: "04",
    title: "3D Previews & Fabric Swatches",
    subtitle: "See Everything Before It's Built",
    tagline: "Zero guesswork before wedding week",
    image: "/images/rituals/pinterest-process-4.jpg",
    alt: "Symmetrical pastel floral mandap and candlelit aisle wedding design",
    description:
      "You should never have to imagine how your mandap or sangeet stage will turn out. We create detailed 3D visual renders and share physical linen, floral, and lighting samples so every family member feels 100% confident ahead of time.",
    keyPoints: [
      "Clear 3D design previews of your mandap, sangeet stage, and reception",
      "Physical swatches of drapes, table linens, and floral colors",
      "Thoughtful seating charts, stage sightlines, and cool/heated comfort zones",
      "Nighttime lighting mockups showing candle glow and chandelier warmth",
    ],
    deliverable: "Full 3D Wedding Lookbook & Approved Swatch Kit",
  },
  {
    stepNumber: "05",
    title: "Transparent Budgets & Vendor Deals",
    subtitle: "Total Financial Clarity",
    tagline: "Honest pricing with no hidden markups",
    image: "/images/rituals/pinterest-process-5.jpg",
    alt: "Elegant marigold tablescape and brass candlesticks for reception dining",
    description:
      "Planning a grand celebration works best when every number is crystal clear. We build an easy-to-track itemized wedding budget, connect you directly with top trusted florists, photographers, and artists, and keep every invoice open to review.",
    keyPoints: [
      "Clean, itemized wedding budget spreadsheet updated at every milestone",
      "Direct preferred pricing from India's finest photographers and caterers",
      "Contract reviews protecting you against surprise hidden venue charges",
      "Smart cost recommendations so your budget shines where guests notice most",
    ],
    deliverable: "Clear Budget Tracker & Vetted Vendor Directory",
  },
  {
    stepNumber: "06",
    title: "Guest Travel, Hospitality & Run-Sheets",
    subtitle: "Organizing Every Moving Piece",
    tagline: "Clockwork logistics behind warm hospitality",
    image: "/images/rituals/pinterest-process-6.jpg",
    alt: "Gold mirror wedding seating chart adorned with marigold garlands",
    description:
      "In the weeks leading up to the wedding, we organize flight manifests, hotel room allocations, welcome gift drops, artist riders, and minute-by-minute event schedules—so every single vendor and driver knows exactly where to be.",
    keyPoints: [
      "Guest travel tracking, airport pickup rosters, and chauffeur schedules",
      "VIP family suite allocations and smooth pre-checked hotel keys",
      "Minute-by-minute master timeline shared with priests, DJs, and catering",
      "Dedicated bridal & parent coordinators assigned before arrival day",
    ],
    deliverable: "Master Wedding Week Schedule & Guest Manifest",
  },
  {
    stepNumber: "07",
    title: "Wedding Week & Live Coordination",
    subtitle: "Showtime With Complete Calm",
    tagline: "Put your phone away and enjoy every hug",
    image: "/images/rituals/pinterest-process-7.jpg",
    alt: "Indian bride and groom hands over sacred hawan fire during pheras",
    description:
      "When your celebration week begins, our senior directors run an on-site command desk behind the scenes—greeting your guests, cueing processions, assisting priests, and syncing lighting and music—so your entire family simply enjoys every joyful moment.",
    keyPoints: [
      "Experienced on-ground team managing all setups before guests wake up",
      "Friendly 24/7 WhatsApp & hotel hospitality desk for visiting elders",
      "Calm coordination with family priests, dhol players, and photo crews",
      "Smooth transitions from morning rituals to late-night afterparties",
    ],
    deliverable: "Stress-Free Celebration & Lifelong Memories",
  },
];

export const sacredRitualsList: SacredRitual[] = [
  {
    id: "ganesh-pujan",
    title: "Ganesh Pujan & Mandap Muhurat",
    hindiTitle: "श्री गणेश पूजन एवं मंडप मुहूर्त",
    significance: "Welcoming good fortune and peaceful energy before celebrations begin.",
    description:
      "The serene morning prayer that opens an Indian wedding week. With fresh marigolds, brass lamps, and learned priests, families seek Lord Ganesha's blessings for joyful, obstacle-free days ahead.",
    decorVibe: "Fresh yellow marigolds, brass oil lamps, banana leaves, and sunlit courtyard mats.",
    duration: "1–2 Hours · Morning",
    image: "/images/rituals/pinterest-ritual-ganesh.jpg",
  },
  {
    id: "mehendi",
    title: "Mehendi Ki Raat & Chooda",
    hindiTitle: "मेहंदी की रात एवं चूड़ा रस्म",
    significance: "Music, folk songs, and intricate bridal henna filled with love and laughter.",
    description:
      "A relaxed afternoon filled with heirloom henna designs, colorful chooda bangles, dholak songs, and sunlit cocktails. Guests lounge comfortably on garden cushions while live craft counters keep everyone smiling.",
    decorVibe: "Breezy colorful drapes, floral jewelry corners, marigold swings, and folk music.",
    duration: "4–5 Hours · Afternoon",
    image: "/images/rituals/pinterest-ritual-mehendi.jpg",
  },
  {
    id: "haldi",
    title: "Haldi & Phoolon Ki Holi",
    hindiTitle: "हल्दी एवं फूलों की होली",
    significance: "Sacred turmeric blessings followed by a joyful shower of fresh flower petals.",
    description:
      "Friends and elders gather in cheerful yellow attire to apply fragrant sandalwood-haldi paste to the bride and groom, followed by an unforgettable Phoolon Ki Holi bursting with rose and marigold petals.",
    decorVibe: "Sunshine yellow fabrics, brass urlis, genda phool strings, and wicker umbrellas.",
    duration: "2–3 Hours · Morning",
    image: "/images/rituals/pinterest-ritual-haldi.jpg",
  },
  {
    id: "sangeet",
    title: "Sangeet Night & Cocktail Gala",
    hindiTitle: "शाही संगीत एवं कॉकटेल संध्या",
    significance: "Two families uniting on one illuminated stage through music and dance.",
    description:
      "A high-energy celebration with choreographed family performances, custom concert lighting, sparkler entrances, and live singers—turning the dance floor into the heart of the entire weekend.",
    decorVibe: "Starlit ceiling canopies, mirror dance floors, cold sparklers, and lounge bars.",
    duration: "5–6 Hours · Evening",
    image: "/images/rituals/pinterest-ritual-sangeet.jpg",
  },
  {
    id: "shahi-baraat",
    title: "The Shahi Baraat & Welcome",
    hindiTitle: "शाही बारात एवं भव्य स्वागत",
    significance: "The groom's celebratory arrival greeted warmly at the palace gates.",
    description:
      "Vintage cars, live brass bands, energetic dhol beats, and cheering cousins guide the groom's procession to the venue entrance, where the bride's parents welcome the family with garlands and traditional aarti.",
    decorVibe: "Silk safas, rose-petal showers, brass lanterns, and royal velvet entrance arches.",
    duration: "2 Hours · Sunset",
    image: "/images/rituals/pinterest-ritual-baraat.jpg",
  },
  {
    id: "jaimala-pheras",
    title: "Varmala & Sacred Vedic Pheras",
    hindiTitle: "वैदिक फेरे एवं पावन वरमाला",
    significance: "Exchanging flower garlands and taking seven timeless vows around the sacred fire.",
    description:
      "Beneath a handcrafted floral mandap, the couple exchanges fragrant rose-and-jasmine varmalas before taking the seven sacred vows around Agni—honored quietly with crystal-clear mantras and unhurried grace.",
    decorVibe: "Handwoven rose & jasmine mandaps, carved pillars, warm candles, and open skies.",
    duration: "2–3 Hours · Evening Muhurat",
    image: "/images/rituals/pinterest-ritual-varmala.jpg",
  },
  {
    id: "vidaai",
    title: "Kanyadaan & Emotional Vidaai",
    hindiTitle: "कन्यादान एवं भावुक विदाई",
    significance: "Heartfelt parental blessings as the bride begins her next chapter.",
    description:
      "An intimate, deeply moving farewell backed by soft flute or shehnai melodies, warm candlelight, and flower petals—handled gently by our team so every family embrace stays private and unrushed.",
    decorVibe: "Soft glowing lanterns, live acoustic sitar or violin, and flower-strewn pathways.",
    duration: "45–60 Mins · Post-Pheras",
    image: "/images/rituals/pinterest-ritual-vidaai.jpg",
  },
  {
    id: "reception",
    title: "Grand Wedding Reception",
    hindiTitle: "भव्य शाही रिसेप्शन",
    significance: "Celebrating the newlyweds with heartfelt toasts, dinner, and music.",
    description:
      "A refined celebration dinner under crystal chandeliers or palace fairy lights—featuring warm family speeches, multi-course festive menus, champagne toasts, and a lively after-dinner DJ lounge.",
    decorVibe: "Crystal chandeliers, long candlelit banquet tables, jazz bands, and floral arches.",
    duration: "4–5 Hours · Night",
    image: "/images/rituals/pinterest-ritual-reception.jpg",
  },
];

export const ritualsFaqs: RitualFaq[] = [
  {
    question: "How do you balance traditional wedding rituals with luxury hotel rules?",
    answer:
      "We work closely with your family priest and the hotel operations team weeks ahead of arrival. Sacred havan fire permits, smoke ventilation, early morning setup access, and outdoor sound permissions are sorted cleanly in writing so rituals stay peaceful and uninterrupted.",
  },
  {
    question: "Can Wedding Flora arrange experienced pandits and authentic puja items?",
    answer:
      "Yes. Whether your wedding follows North Indian, Marwari, Punjabi, Gujarati, or South Indian customs, we arrange fluent priests and source complete samagri kits—from pure ghee and gangajal to fresh mango wood and mogra garlands.",
  },
  {
    question: "What is the best schedule for a 2-to-3 day destination wedding?",
    answer:
      "A relaxed 3-day flow starts on Day 1 with warm guest welcomes, Mehendi, and a Welcome Dinner. Day 2 pairs morning Haldi & Phoolon Ki Holi with an evening Sangeet Gala. Day 3 brings an afternoon Baraat, golden-hour Varmala, auspicious Pheras, and a grand Reception.",
  },
  {
    question: "Do you plan fusion or two-culture weddings?",
    answer:
      "Yes! We regularly coordinate blend weddings—such as an Anand Karaj or Christian vow ceremony alongside traditional Hindu Pheras—giving both families' customs thoughtful space, timing, and beauty.",
  },
  {
    question: "How early should we start the 7-step planning process?",
    answer:
      "For prime winter palace buyouts in Udaipur or Jaipur (October–March), starting 8 to 14 months ahead gives you the widest choice of venues and auspicious dates. Intimate celebrations can also be curated cleanly in 4 to 6 months.",
  },
];
