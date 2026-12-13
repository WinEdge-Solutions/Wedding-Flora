export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
  icon?: string;
}

export interface NavItemGroup {
  title: string;
  items: NavSubItem[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
  groups?: NavItemGroup[];
}

export const siteConfig = {
  name: "Wedding Flora",
  tagline: "Best Destination & Palace Wedding Planner in Jaipur, Udaipur & Rajasthan",
  description:
    "Wedding Flora is a leading Indian wedding planner based in Jaipur & Udaipur. We handle destination palace venues, fresh floral mandap decor, guest hospitality, Sangeet entertainment, and stress-free coordination across Rajasthan and India.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://wedding-flora-seven.vercel.app",
  contact: {
    email: "enquiries@weddingflora.com", // TODO: replace with real client email
    phone: "+91 63671 25514",
    address: "D-52, Saket Colony, Shopping Centre, Adarsh Nagar, Jaipur, Rajasthan 302004",
    mapsUrl: "https://maps.app.goo.gl/MfUB3DwYFQhCr4S27",
    instagram: "https://www.instagram.com/weddingflora_theweddingplanner/",
    instagramHandle: "weddingflora_theweddingplanner",
    pinterest: "https://pinterest.com/weddingflora",
    youtube: "https://www.youtube.com/@weddingflora", // TODO: replace with real client YouTube channel URL
    whatsapp: "https://wa.me/916367125514",
  },
  navItems: [
    { label: "Home", href: "/" },
    {
      label: "About",
      href: "/about",
      children: [
        {
          label: "About Us",
          href: "/about",
          description: "Our story, values & 10+ years of wedding planning",
        },
        {
          label: "About Director",
          href: "/about/director",
          description: "Meet the founder who oversees every wedding personally",
        },
      ],
    },
    {
      label: "Services",
      href: "/services",
      children: [
        {
          label: "Wedding Planning & Site Visits",
          href: "/services#planning-reccee-process",
          description:
            "Complete wedding budgets, venue visits, ceremony schedules, and calm on-site management.",
        },
        {
          label: "Destination & Palace Venues",
          href: "/services#destination-venue",
          description:
            "Handpicked palaces, heritage forts, and luxury 5-star wedding resorts across India.",
        },
        {
          label: "Mandap Decor & Wedding Styling",
          href: "/services#event-styling",
          description:
            "Custom 3D previews, fresh floral mandaps, fairy lights, and warm candlelit dining.",
        },
        {
          label: "Guest Hospitality & Logistics",
          href: "/services#hospitality-logistics",
          description:
            "24/7 airport welcome teams, smooth hotel check-ins, room deliveries, and guest cars.",
        },
        {
          label: "Sangeet Artists & Live Entertainment",
          href: "/services#artist-entertainment",
          description:
            "Live singers, celebrity artists, Sufi bands, DJs, and traditional Rajasthani folk music.",
        },
        {
          label: "Stage Lighting, Sound & SFX",
          href: "/services#production-technical",
          description:
            "Clear sound systems, custom concert stages, ambient palace lights, and safe cold pyro.",
        },
        {
          label: "Wedding Hampers & Guest Favors",
          href: "/services#gifting-hampers",
          description:
            "Thoughtful room welcome baskets, handmade mithai boxes, and custom family return gifts.",
        },
        {
          label: "Wedding Photography & BTS Reels",
          href: "/services#photography-bts",
          description:
            "Natural candid wedding photos, 4K celebration films, and next-day Instagram reels.",
        },
      ],
    },
    {
      label: "Wedding Destinations",
      href: "/destinations",
      groups: [
        {
          title: "TOP WEDDING CITIES IN RAJASTHAN",
          items: [
            { label: "Jaipur", href: "/destinations/jaipur", description: "Royal Palaces & Grand 5-Star Venues" },
            { label: "Udaipur", href: "/destinations/udaipur", description: "Romantic Lake Palaces & Waterfront Resorts" },
            { label: "Jodhpur", href: "/destinations/jodhpur", description: "Majestic Forts & Heritage Palaces" },
            { label: "Bikaner", href: "/destinations/bikaner", description: "Peaceful Red Sandstone Palace Venues" },
            { label: "Pushkar", href: "/destinations/pushkar", description: "Sacred Lake Resorts & Desert Luxury Tents" },
            { label: "Ranthambore", href: "/destinations/ranthambore", description: "Luxury Forest Resorts & Heritage Forts" },
            { label: "Jaisalmer", href: "/destinations/jaisalmer", description: "Golden Desert Forts & Starlit Celebrations" },
            { label: "Jhunjhunu", href: "/destinations/jhunjhunu", description: "Private Heritage Havelis & Courtyards" },
          ],
        },
      ],
    },
    { label: "Working Process", href: "/working-process" },
    {
      label: "Gallery",
      href: "/gallery",
      children: [
        {
          label: "Photo Gallery",
          href: "/gallery/photos",
          description: "Floral mandaps, haldi, sangeet & reception photos",
          icon: "camera",
        },
        {
          label: "Video Gallery",
          href: "/gallery/videos",
          description: "Watch real wedding highlight videos & reels",
          icon: "video",
        },
      ],
    },
    { label: "Celebrations", href: "/celebrations" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
};
