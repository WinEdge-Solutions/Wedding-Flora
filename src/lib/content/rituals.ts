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
    title: "The First Conversation",
    subtitle: "Understanding Your Vision",
    tagline: "Every beautiful celebration begins with a conversation",
    image: "/images/rituals/pinterest-process-1.jpg",
    alt: "Family wedding planning session beneath soft courtyard drapes",
    description:
      "Every beautiful celebration begins with a conversation. We understand your vision, preferences, expectations, guest count, wedding dates and budget.",
    keyPoints: [
      "Understanding your vision, preferences, and expectations",
      "Aligning preferred wedding dates and realistic guest count",
      "Setting clear budget parameters from day one",
    ],
    deliverable: "Initial Celebration Brief & Budget Direction",
  },
  {
    stepNumber: "02",
    title: "Planning & Conceptualisation",
    subtitle: "Creative Direction & Venues",
    tagline: "Curating themes, venues, and the feel of every event",
    image: "/images/rituals/pinterest-process-2.jpg",
    alt: "Twilight palace arch overlooking lakefront wedding destination venue",
    description:
      "We develop a creative direction for your celebrations, curate themes, shortlist venues and plan the overall look and feel of every event.",
    keyPoints: [
      "Creative direction tailored to your celebration style",
      "Curated event themes and mood palettes for each function",
      "Venue shortlisting and overall event look-and-feel planning",
    ],
    deliverable: "Creative Direction Deck & Venue Shortlist",
  },
  {
    stepNumber: "03",
    title: "Design & Detailing",
    subtitle: "Bringing Ideas to Life",
    tagline: "Every element brought thoughtfully to the drawing board",
    image: "/images/rituals/pinterest-process-3.jpg",
    alt: "Indian wedding decor moodboard with color palettes and ceremony sketches",
    description:
      "From décor concepts and layouts to floral arrangements, production, entertainment and personalised elements, we bring every idea to the drawing board.",
    keyPoints: [
      "Décor concepts, spatial layouts, and floral arrangements",
      "Stage production, lighting design, and entertainment curation",
      "Personalised elements woven into every ceremony",
    ],
    deliverable: "Detailed Design Layouts, Floral & Production Plan",
  },
  {
    stepNumber: "04",
    title: "Budgeting & Finalisation",
    subtitle: "Clarity & Alignment",
    tagline: "Detailed proposals streamlined within your agreed budget",
    image: "/images/rituals/pinterest-process-5.jpg",
    alt: "Elegant marigold tablescape and brass candlesticks for reception dining",
    description:
      "We prepare detailed proposals, coordinate with vendors, finalise requirements and streamline every aspect of the wedding within the agreed budget.",
    keyPoints: [
      "Detailed itemised proposals with transparent costing",
      "Vendor coordination and requirement finalisation",
      "Streamlined planning aligned to your agreed budget",
    ],
    deliverable: "Approved Proposal, Final Budget & Vendor Lock-In",
  },
  {
    stepNumber: "05",
    title: "Coordination & Execution",
    subtitle: "Seamless On-Ground Setup",
    tagline: "Every moving piece orchestrated with precision",
    image: "/images/rituals/pinterest-process-6.jpg",
    alt: "Gold mirror wedding seating chart adorned with marigold garlands",
    description:
      "Our team manages vendor coordination, logistics, hospitality, production, setup and on-ground arrangements to ensure everything comes together seamlessly.",
    keyPoints: [
      "Vendor coordination, production, and venue setups",
      "Guest logistics, hospitality desks, and welcome care",
      "Complete on-ground arrangements and cue management",
    ],
    deliverable: "Master Production Schedule & On-Site Execution",
  },
  {
    stepNumber: "06",
    title: "The Celebration",
    subtitle: "Memories That Last a Lifetime",
    tagline: "Be completely present and enjoy every moment",
    image: "/images/rituals/pinterest-process-7.jpg",
    alt: "Indian bride and groom hands over sacred hawan fire during pheras",
    description:
      "The day finally arrives. We oversee every detail behind the scenes so you can be completely present, enjoy every moment and make memories that last a lifetime.",
    keyPoints: [
      "Quiet behind-the-scenes oversight across every ceremony",
      "Dedicated support for the couple, parents, and guests",
      "Unhurried space to be present and savour every moment",
    ],
    deliverable: "Effortless Celebrations & Lifelong Memories",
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
    question: "How early should we start the 6-step planning process?",
    answer:
      "For prime winter palace buyouts in Udaipur or Jaipur (October–March), starting 8 to 14 months ahead gives you the widest choice of venues and auspicious dates. Intimate celebrations can also be curated cleanly in 4 to 6 months.",
  },
];
