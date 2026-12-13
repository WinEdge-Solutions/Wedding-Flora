export interface CelebrationStory {
  id: string;
  slug: string;
  title: string;
  couple: string;
  venue: string;
  location: string;
  season: string;
  guestCount: string;
  coverImage: string;
  tagline: string;
  narrative: string[];
  highlights: string[];
  gallery: {
    url: string;
    caption: string;
  }[];
  quote: {
    text: string;
    author: string;
  };
}

export const celebrationStories: CelebrationStory[] = [
  {
    id: "story-1",
    slug: "aanya-kabir-jagmandir-udaipur",
    title: "A Three-Day Lakeside Palace Wedding in Udaipur",
    couple: "Aanya & Kabir",
    venue: "Jagmandir Island Palace & The Oberoi Udaivilas",
    location: "Udaipur, Rajasthan",
    season: "Winter 2025",
    guestCount: "450 Guests",
    coverImage: "/images/hero/varmala-exchange.jpg",
    tagline: "Romantic lakeside floral mandaps, boat arrivals, and peaceful family moments",
    narrative: [
      "Hosted on the tranquil waters of Lake Pichola, Aanya and Kabir's three-day wedding brought together 450 family members and friends from India and abroad. Guests arrived on decorated boats guided by warm brass oil lamps along the water.",
      "Their Sangeet evening took place in the open courtyard of Jagmandir Island with clear concert sound and a 12-piece Sufi band. For the main wedding ceremony, Wedding Flora built an open waterfront mandap decorated with fresh white tuberose garlands and hanging brass bells.",
      "As the couple exchanged floral varmalas at twilight, soft cold sparklers lit up the island perimeter without distracting from the calm of their sacred vows."
    ],
    highlights: [
      "Scheduled guest boat arrivals with traditional music welcomes",
      "Open waterfront floral mandap built with fresh white garlands",
      "12-piece live Sufi band & Bollywood Sangeet sound production",
      "Authentic Mewari wedding feast with clear family seating concierge",
    ],
    gallery: [
      {
        url: "/images/services/pinterest-styling.jpg",
        caption: "Sunset floral mandap aisle overlooking the palace hills",
      },
      {
        url: "/images/service-sangeet-dance.jpg",
        caption: "Family dance performances and live music at the Sangeet evening",
      },
      {
        url: "/images/destinations/hotels/the-leela-palace-udaipur.webp",
        caption: "Illuminated Lake Pichola palace skyline for wedding dinners",
      },
      {
        url: "/images/services/pinterest-hospitality.jpg",
        caption: "Personalized floral seating chart and warm guest concierge",
      },
    ],
    quote: {
      text: "Wedding Flora turned every single ceremony into an effortless celebration. Every family member felt welcomed from the minute their boat reached Jagmandir.",
      author: "Aanya & Kabir Singhania",
    },
  },
  {
    id: "story-2",
    slug: "meera-devraj-rambagh-palace-jaipur",
    title: "A 550-Guest Heritage Palace Wedding in Jaipur",
    couple: "Meera & Devraj",
    venue: "Rambagh Palace & Jai Mahal Palace",
    location: "Jaipur, Rajasthan",
    season: "Spring 2025",
    guestCount: "550 Guests",
    coverImage: "/images/destinations/hotels/rambagh-palace.webp",
    tagline: "Vintage Baraat cars, cheerful marigold Haldi mornings, and candlelit dinners",
    narrative: [
      "Meera and Devraj envisioned a lively multi-day wedding celebrating Jaipur's royal heritage across four garden and courtyard spaces at Rambagh Palace and Jai Mahal Palace.",
      "Their Haldi morning came alive with thousands of yellow marigolds, local Rajasthani bangle makers, and energetic dhol beats. Later that afternoon, Devraj's Baraat arrived in a classic vintage car escorted by traditional musicians and family dancers.",
      "For the evening Varmala and reception, we lined the historic palace facade with warm diyas, fairy lights, and crystal chandeliers so all 550 guests enjoyed dinner comfortably."
    ],
    highlights: [
      "Classic vintage car & royal brass band Baraat procession",
      "Interactive Rajasthani craft corners & folk music during Haldi",
      "Fresh rose-petal showers coordinated from upper palace balconies",
      "Outdoor candlelit reception dining for 550 traveling guests",
    ],
    gallery: [
      {
        url: "/images/destinations/hotels/jai-mahal-palace.webp",
        caption: "Historic palace lawns lit warmly for evening wedding banquets",
      },
      {
        url: "/images/rituals/pinterest-ritual-haldi.jpg",
        caption: "Sunshine yellow marigold Haldi & Phoolon Ki Holi setup",
      },
      {
        url: "/images/rituals/pinterest-ritual-baraat.jpg",
        caption: "Joyful Baraat welcome at the heritage palace courtyard",
      },
      {
        url: "/images/rituals/pinterest-ritual-varmala.jpg",
        caption: "Sacred Varmala ceremony under sunlit sandstone arches",
      },
    ],
    quote: {
      text: "Managing 550 guests looked impossible on paper until Wedding Flora organized every car, room check-in, and ceremony schedule with complete calm.",
      author: "Meera & Devraj Rathore",
    },
  },
  {
    id: "story-3",
    slug: "rhea-arjun-umaid-bhawan-jodhpur",
    title: "Desert Fort Welcome & Umaid Bhawan Wedding in Jodhpur",
    couple: "Rhea & Arjun",
    venue: "Umaid Bhawan Palace & Mehrangarh Fort",
    location: "Jodhpur, Rajasthan",
    season: "Autumn 2024",
    guestCount: "600 Guests",
    coverImage: "/images/destinations/hotels/umaid-bhawan-palace-jodhpur.webp",
    tagline: "Sunset fort dinners, high-energy Sangeet shows, and seamless overseas planning",
    narrative: [
      "Flying in with 600 international guests from the US, UK, and Dubai, Rhea and Arjun chose Jodhpur's landmark Umaid Bhawan Palace and Mehrangarh Fort for a four-day destination wedding planned remotely with Wedding Flora.",
      "Welcome night began with torchlit walkways along Mehrangarh Fort and local folk singers under crisp desert stars. Night two transformed the palace lawns into an exciting concert stage featuring celebrity performers and crisp acoustic sound.",
      "Their golden-hour Pheras unfolded beneath the central sandstone dome surrounded by fresh roses, jasmine, and thoughtfully arranged seating for visiting grandparents and friends."
    ],
    highlights: [
      "Private welcome dinner along illuminated Mehrangarh Fort ramparts",
      "Concert-grade Sangeet stage with crystal-clear courtyard acoustics",
      "Custom silk Safa-tying bar for all 600 international guests",
      "Choreographed fireworks finale above Umaid Bhawan gardens",
    ],
    gallery: [
      {
        url: "/images/services/pinterest-entertainment.jpg",
        caption: "Illuminated Sangeet night dance floor and live music stage",
      },
      {
        url: "/images/services/pinterest-destination.jpg",
        caption: "Sunset lantern terraces prepared for welcome cocktails",
      },
      {
        url: "/images/services/pinterest-photography.jpg",
        caption: "Evening couple portrait captured after twilight Pheras",
      },
      {
        url: "/images/services/pinterest-gifting.jpg",
        caption: "Custom hotel welcome hampers and artisanal wedding treats",
      },
    ],
    quote: {
      text: "Not a single beat was missed. Planning a 4-day wedding in India from abroad felt completely clear and joyful with Wedding Flora leading every call.",
      author: "Rhea & Arjun Kapur",
    },
  },
];
