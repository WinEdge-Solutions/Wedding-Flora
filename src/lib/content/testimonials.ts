export interface TestimonialItem {
  id: string;
  quote: string;
  couple: string;
  venue: string;
  location: string;
  date: string;
  imageUrl: string;
  secondaryImageUrl: string;
  tagline: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "1",
    quote:
      "Wedding Flora made planning our Udaipur destination wedding so peaceful for both our families. Every hotel room block, boat arrival, and lotus mandap setup happened right on schedule while we enjoyed every ritual.",
    couple: "Aanya & Kabir",
    venue: "The Oberoi Udaivilas & Jagmandir Island",
    location: "Udaipur, Rajasthan",
    date: "November 2025",
    imageUrl: "/images/hero/varmala-exchange.jpg",
    secondaryImageUrl: "/images/destinations/hotels/the-leela-palace-udaipur.webp",
    tagline: "Udaipur Lakeside Mandap & Sangeet Wedding",
  },
  {
    id: "2",
    quote:
      "Our 600 guests felt warmly welcomed right from Jaipur airport. The team handled our Haldi carnival, live Sangeet sound and lighting, and transparent budgets so effortlessly that we truly felt like guests at our own wedding.",
    couple: "Meera & Devraj",
    venue: "Rambagh Palace & Jai Mahal",
    location: "Jaipur, Rajasthan",
    date: "December 2025",
    imageUrl: "/images/destinations/hotels/rambagh-palace.webp",
    secondaryImageUrl: "/images/service-sangeet-dance.jpg",
    tagline: "600-Guest Heritage Palace Wedding in Jaipur",
  },
  {
    id: "3",
    quote:
      "Planning from abroad seemed overwhelming until Wedding Flora took charge with 3D previews and weekly video calls. From pandit arrangements to fireworks over Jodhpur, not a single detail was missed.",
    couple: "Rhea & Arjun",
    venue: "Umaid Bhawan Palace",
    location: "Jodhpur, Rajasthan",
    date: "January 2025",
    imageUrl: "/images/destinations/hotels/umaid-bhawan-palace-jodhpur.webp",
    secondaryImageUrl: "/images/rituals/pinterest-ritual-varmala.jpg",
    tagline: "NRI Destination Palace Wedding in Jodhpur",
  },
];
