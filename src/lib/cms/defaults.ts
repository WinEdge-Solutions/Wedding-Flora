import { siteConfig } from "@/lib/site";
import { VIDEO_URLS } from "@/lib/content/videos";
import { servicesData, operationalPillars } from "@/lib/content/services";
import { galleryData } from "@/lib/content/gallery";
import { celebrationStories } from "@/lib/content/celebrations";
import { rajasthanDestinations } from "@/lib/content/destinations";
import { testimonialsData } from "@/lib/content/testimonials";
import { blogPosts } from "@/lib/content/blog";
import { planningProcessSteps, sacredRitualsList, ritualsFaqs } from "@/lib/content/rituals";
import { packagesData } from "@/lib/content/packages";
import type { SiteCmsData } from "@/lib/cms/types";

export const DEFAULT_CMS_DATA: SiteCmsData = {
  version: 1,
  updatedAt: "2026-11-26T00:00:00.000Z",
  theme: {
    colors: {
      paper: "#12302A",
      stationery: "#163B33",
      cream: "#0E2621",
      ivoryInk: "#DDE6DA",
      warmgrey: "#B8C9B3",
      gold: "#FF2E8A",
      antiquegold: "#F7E3B8",
      blush: "#214B42",
      rose: "#F8E5C1",
      sage: "#DDE6DA",
    },
    typography: {
      displayFont: "cormorant",
      headingScale: "standard",
      bodySize: "md",
    },
    radius: "classic",
    sectionSpacing: "standard",
    effects: {
      enableParticles: false,
      enableAurora: false,
      enableParallax: true,
    },
  },
  site: {
    name: siteConfig.name,
    tagline: siteConfig.tagline,
    description: siteConfig.description,
    logoEmblemUrl: "/images/logo-transparent.png",
    logoFullUrl: "/images/logo-transparent.png",
    contact: {
      email: siteConfig.contact.email,
      phone: siteConfig.contact.phone,
      address: siteConfig.contact.address,
      mapsUrl: siteConfig.contact.mapsUrl,
      mapsEmbedUrl:
        "https://maps.google.com/maps?q=Wedding+Flora+D-52+Saket+Colony+Adarsh+Nagar+Jaipur&t=&z=15&ie=UTF8&iwloc=&output=embed",
      instagram: siteConfig.contact.instagram,
      instagramHandle: siteConfig.contact.instagramHandle,
      pinterest: siteConfig.contact.pinterest,
      youtube: siteConfig.contact.youtube,
      whatsapp: siteConfig.contact.whatsapp,
      whatsappDefaultMessage:
        "Hello Wedding Flora team! I would love to enquire about wedding planning and design for our upcoming celebration.",
      consultationHours: "Monday – Sunday: 10:00 AM – 8:00 PM IST (By Appointment)",
    },
    navbar: {
      showBrandTextMobile: true,
      showBrandTextDesktop: false,
      showEnquireCta: true,
      enquireLabel: "Enquire",
      enquireHref: "/contact",
      items: siteConfig.navItems.map((item) => ({
        ...item,
        visible: item.label !== "Contact",
      })),
    },
    footer: {
      brandSubtitle: "Destination & Palace Wedding Planner · Jaipur & Udaipur",
      brandDescription:
        "Full-service Indian wedding planning, palace venue bookings, fresh floral mandaps, and 24/7 guest care across Udaipur, Jaipur, Jodhpur, and Goa.",
      citiesLabel: "Jaipur · Udaipur · Jodhpur · Mumbai",
      copyrightText: "Wedding Flora. All rights reserved.",
      showQuickLinks: true,
      showSocialLinks: true,
    },
  },
  pages: {
    home: {
      key: "home",
      label: "Home Page",
      route: "/",
      seoTitle: "Wedding Flora | Best Destination & Palace Wedding Planner in India",
      seoDescription:
        "Award-worthy luxury Indian wedding planning in Jaipur, Udaipur, and Jodhpur. We handle palace venues, fresh floral mandaps, guest logistics, Sangeet nights, and budgets smoothly.",
      sections: [
        {
          id: "home-hero",
          kind: "home-hero",
          name: "Hero Video Carousel",
          visible: true,
          bgVariant: "charcoal",
          layout: "centered",
          content: {
            title: "Destination Wedding Planners in India",
            titleHighlight: "India",
            subtitle: "Udaipur · Jaipur · Jodhpur · Goa",
            paragraphs: [
              "We plan stress-free palace weddings—handling hotel bookings, floral mandap decor, guest care, and every ceremony under one roof.",
            ],
            primaryCtaLabel: "Explore Our Services",
            primaryCtaHref: "/services",
            secondaryCtaLabel: "Enquire",
            secondaryCtaHref: "/contact",
            videoUrl: VIDEO_URLS.heroBg,
            imageUrl: "/images/hero-bg.jpg",
            showCrest: false,
            showDivider: false,
            overlayOpacity: 32,
            heroSlides: [
              {
                id: "hero-primary",
                title: "Destination Wedding Planners in India",
                subtitle: "Udaipur · Jaipur · Jodhpur · Goa",
                caption:
                  "We plan stress-free palace weddings—handling hotel bookings, floral mandap decor, guest care, and every ceremony under one roof.",
                videoUrl: VIDEO_URLS.heroBg,
                imageUrl: "/images/hero-bg.jpg",
                href: "/services",
              },
              {
                id: "hero-slide-2",
                title: "Royal Udaipur Palace & Lake Weddings",
                subtitle: "Lake Pichola, Udaipur • 2026 Season",
                caption:
                  "Waterfront floral mandaps, boat arrivals, and smooth multi-day celebrations at Udaipur's finest lakeside resorts.",
                videoUrl: "",
                imageUrl: "/images/hero/varmala-exchange.jpg",
                href: "/celebrations",
              },
              {
                id: "hero-slide-3",
                title: "Complete Wedding Venue Booking & Decor",
                subtitle: "The Leela Palace, Udaipur • Verified Partner",
                caption:
                  "Direct hotel partnerships in Udaipur and Jaipur help your family secure better room rates and full-property privacy.",
                videoUrl: "",
                imageUrl: "/images/destinations/hotels/the-leela-palace-udaipur.webp",
                href: "/destinations/udaipur",
              },
              {
                id: "hero-slide-4",
                title: "All-Inclusive Jaipur Heritage Weddings",
                subtitle: "Rambagh Palace & Jaipur Palaces • Full Service",
                caption:
                  "From airport pickups and colorful Haldi mornings to Sangeet nights and Pheras, our team manages every single detail.",
                videoUrl: "",
                imageUrl: "/images/destinations/hotels/rambagh-palace.webp",
                href: "/destinations/jaipur",
              },
            ],
          },
        },
        {
          id: "home-featured-work",
          kind: "home-featured-work",
          name: "Watch Real Weddings",
          visible: true,
          bgVariant: "ivory",
          layout: "grid-3",
          columns: 3,
          itemLimit: 3,
          content: {
            eyebrow: "Real Indian weddings planned across Rajasthan",
            title: "Watch Real Wedding Moments",
            subtitle:
              "Hover on desktop or tap any card to watch real Haldi mornings, Sangeet nights, and palace Pheras we organized.",
            primaryCtaLabel: "See All Real Weddings",
            primaryCtaHref: "/celebrations",
          },
        },
        {
          id: "home-atlas",
          kind: "home-atlas",
          name: "Wedding Destinations Map",
          visible: true,
          bgVariant: "ivory",
          layout: "default",
          content: {
            eyebrow: "Click on any red heart to see palace venues and guest capacity",
            title: "Top Destination Wedding Cities in India",
            subtitle:
              "Spin the interactive map or choose a Rajasthan wedding city to compare hotels, room counts, and venue capacities.",
          },
        },
        {
          id: "home-services",
          kind: "home-services",
          name: "Services Overview",
          visible: true,
          bgVariant: "ivory",
          layout: "split-left",
          columns: 4,
          itemLimit: 7,
          content: {
            eyebrow: "Full-Service Indian Wedding Planning",
            title: "Everything Your Wedding Needs, Calmly Planned.",
            subtitle:
              "From booking palaces in Jaipur and Udaipur to designing fresh floral mandaps, live Sangeet music, and 24/7 guest care—we handle every detail.",
            primaryCtaLabel: "See All 7 Services",
            primaryCtaHref: "/services",
          },
        },
        {
          id: "home-horizontal-gallery",
          kind: "home-horizontal-gallery",
          name: "City Venues Showcase & Filmstrip",
          visible: true,
          bgVariant: "ivory",
          layout: "carousel",
          columns: 3,
          itemLimit: 6,
          content: {
            eyebrow: "Real Weddings Planned Across Rajasthan & India",
            title: "Inside a Wedding Flora Celebration",
            subtitle: "When every detail is cared for, families simply celebrate together.",
            showcaseTabs: [
              {
                id: "udaipur",
                label: "Udaipur Palaces",
                eyebrow: "UDAIPUR WEDDING PLANNERS • LAKE PICHOLA",
                titleBlack: "WATERFRONT WEDDINGS AT",
                titleRed: "UDAIPUR LAKE PALACES",
                desc: "Enjoy romantic boat processions, lakeside floral mandaps, and peaceful courtyard dinners at top Udaipur hotels—with full room blocks and guest travel managed smoothly.",
                image: "/images/destinations/hotels/the-leela-palace-udaipur.webp",
                video: VIDEO_URLS.reel2,
                href: "/destinations/udaipur",
              },
              {
                id: "jaipur",
                label: "Jaipur Venues",
                eyebrow: "JAIPUR WEDDING PLANNERS • PINK CITY",
                titleBlack: "GRAND CELEBRATIONS AT",
                titleRed: "JAIPUR FORTS & PALACES",
                desc: "We organize lively Sangeet dance nights, fresh mogra mandaps, and seamless 500+ guest hospitality at Jaipur's finest heritage palaces and 5-star wedding resorts.",
                image: "/images/hero-bg.jpg",
                video: VIDEO_URLS.heroBg,
                href: "/destinations/jaipur",
              },
              {
                id: "jodhpur",
                label: "Jodhpur Forts",
                eyebrow: "JODHPUR WEDDING PLANNERS • BLUE CITY",
                titleBlack: "ROYAL PALACE WEDDINGS AT",
                titleRed: "UMAID BHAWAN & JODHPUR",
                desc: "Plan unforgettable sunset dinners, live Rajasthani folk music, and grand Baraat processions with sweeping courtyard views of Mehrangarh Fort.",
                image: "/images/destinations/hotels/umaid-bhawan-palace-jodhpur.webp",
                video: VIDEO_URLS.reel1,
                href: "/destinations/jodhpur",
              },
              {
                id: "services",
                label: "Guest Care",
                eyebrow: "24/7 HOSPITALITY & LOGISTICS • PAN-INDIA",
                titleBlack: "WARM GUEST CARE",
                titleRed: "FROM AIRPORT TO VIDAAI",
                desc: "Every traveling relative gets airport tarmac pickups, fast hotel check-ins, room welcome baskets, and personal coordinators helping parents at every hour.",
                image: "/images/services/pinterest-hospitality.jpg",
                video: VIDEO_URLS.reel3,
                href: "/services",
              },
            ],
            mediaGallery: [
              { url: "/images/hero/hero-slide-1.jpg", caption: "Royal Courtyard Arrival", location: "Udaipur" },
              { url: "/images/hero/hero-slide-2.jpg", caption: "Vedic Mandap Dawn", location: "Jaipur" },
              { url: "/images/hero/hero-slide-3.jpg", caption: "Candlelit Dinner Table", location: "Jodhpur" },
              { url: "/images/hero/hero-slide-4.jpg", caption: "Palace Sangeet Stage", location: "Bikaner" },
              { url: "/images/hero/hero-slide-5.jpg", caption: "Botanical Jaimala", location: "Pushkar" },
              { url: "/images/rituals/process-1.webp", caption: "Morning Ritual Preparation", location: "Jaipur" },
              { url: "/images/rituals/process-2.webp", caption: "Handwoven Floral Garland", location: "Udaipur" },
              { url: "/images/rituals/process-4.webp", caption: "Sandstone Lanterns at Dusk", location: "Jodhpur" },
              { url: "/images/rituals/process-5.webp", caption: "Traditional Folk Ensemble", location: "Jaisalmer" },
              { url: "/images/services/service-destination-management.webp", caption: "Palace Hospitality Suite", location: "Ranthambore" },
              { url: "/images/services/service-hotel-bookings.webp", caption: "Full Heritage Estate Buyout", location: "Udaipur" },
              { url: "/images/destinations/hotels/umaid-bhawan-palace-jodhpur.webp", caption: "Umaid Bhawan Palace", location: "Jodhpur" },
              { url: "/images/destinations/hotels/fairmont-jaipur.webp", caption: "Fairmont Grand Courtyard", location: "Jaipur" },
              { url: "/images/destinations/hotels/alila-fort-bishangarh.webp", caption: "Alila Fort Bishangarh", location: "Jaipur" },
            ],
          },
        },
        {
          id: "home-testimonials",
          kind: "home-testimonials",
          name: "Couple Reviews & Core Promises",
          visible: true,
          bgVariant: "ivory",
          layout: "split-left",
          columns: 3,
          content: {
            eyebrow: "Real feedback from families across India & abroad",
            title: "What Our Couples & Parents Say",
            secondaryImageAlt: "Secondary wedding celebration photo",
          },
        },
        {
          id: "home-cta",
          kind: "home-cta",
          name: "Bottom Consultation Callout",
          visible: true,
          bgVariant: "ivory",
          layout: "centered",
          content: {
            eyebrow: "Free Initial Wedding Consultation • 2026–2027 Dates Open",
            title: "Let's Plan Your Dream",
            titleHighlight: "Wedding",
            titleSuffix: "",
            subtitle:
              "Tell us your preferred wedding month, favorite cities in Rajasthan or Goa, and guest count. We'll share honest palace options and a clear budget plan.",
            primaryCtaLabel: "Get a Free Quote",
            primaryCtaHref: "/contact",
            secondaryCtaLabel: "Explore All Services",
            secondaryCtaHref: "/services",
            showDivider: false,
          },
        },
      ],
    },
    about: {
      key: "about",
      label: "About Us",
      route: "/about",
      seoTitle: "About Wedding Flora | Trusted Indian Wedding Planners Since 2014",
      seoDescription:
        "Learn how Wedding Flora started in Jaipur and has planned 350+ joyful Indian weddings and palace celebrations across Udaipur, Jaipur, Jodhpur, and Rajasthan.",
      sections: [
        {
          id: "about-hero",
          kind: "page-hero",
          name: "About Hero Header",
          visible: true,
          bgVariant: "stationery",
          layout: "centered",
          content: {
            eyebrow: "About Wedding Flora · Established 2014 in Jaipur",
            title: "Thoughtfully Planned,",
            titleHighlight: "Deeply Personal",
            subtitle:
              "We bring together India's finest heritage palaces, fresh seasonal wedding flowers, and warm multi-day guest hospitality so your family celebrates calmly together.",
            showCrest: false,
            showDivider: false,
          },
        },
        {
          id: "about-story",
          kind: "about-story",
          name: "Our Story & Values",
          visible: true,
          bgVariant: "ivory",
          layout: "split-left",
          content: {
            eyebrow: "How We Started",
            title: "Where Indian Wedding Traditions Meet Stress-Free Execution",
            paragraphs: [
              "Founded in Jaipur with a genuine respect for Indian family values, Wedding Flora helps couples and parents enjoy every ritual without worrying about vendor calls or timelines.",
              "From negotiating full-hotel wedding buyouts in Udaipur and Jodhpur to sourcing fresh mogra, marigold, and rose garlands every dawn, our planning and decor teams treat every celebration like family.",
            ],
            imageUrl: "/images/hero/varmala-exchange.jpg",
            imageAlt: "Royal Palace Varmala & Mandap Setup by Wedding Flora",
            badgeText: "Since 2014",
            quoteText:
              "Over a decade of planning smooth destination weddings across Rajasthan.",
            secondaryImageUrl: "/images/rituals/pinterest-ritual-varmala.jpg",
            secondaryImageAlt: "Traditional Floral Jaimala & Mandap Detail",
            extraNote: "Est. 2014 • Jaipur • Udaipur • Jodhpur",
            stats: [
              { value: "10+", label: "Years Experience" },
              { value: "350+", label: "Weddings Planned" },
              { value: "100%", label: "Transparent Pricing" },
            ],
          },
        },
        {
          id: "about-pillars",
          kind: "about-pillars",
          name: "Three Promises We Keep",
          visible: true,
          bgVariant: "cream",
          layout: "grid-3",
          columns: 3,
          content: {
            eyebrow: "The Wedding Flora Promise",
            title: "Three Things Families Rely On",
            subtitle:
              "Every celebration we manage is built on three straightforward commitments to clarity, quality, and warm care.",
            cards: [
              {
                icon: "crown",
                title: "Honest Venue Booking",
                description:
                  "We inspect forts and 5-star palaces in person, share true room capacities and noise rules, and negotiate transparent contracts without hidden fees.",
              },
              {
                icon: "sparkles",
                title: "Fresh Flowers & 3D Previews",
                description:
                  "You see 3D previews and fabric swatches weeks early, followed by fresh morning marigold, rose, and mogra installations built cleanly on site.",
              },
              {
                icon: "heart",
                title: "Warm Guest Hospitality",
                description:
                  "Every traveling relative is cared for like our own guest—from friendly airport pickups and fast check-ins to on-call coordinators for elders.",
              },
            ],
          },
        },
        {
          id: "about-instagram",
          kind: "about-instagram",
          name: "Instagram Showcase",
          visible: true,
          bgVariant: "ivory",
          layout: "centered",
          content: {
            eyebrow: "Follow Our Live Weddings on Instagram",
            title: "@weddingflora_theweddingplanner",
            subtitle:
              "See behind-the-scenes mandap setups, Sangeet rehearsals, and real couple highlights on our official Instagram page.",
          },
        },
        {
          id: "about-cta",
          kind: "page-cta",
          name: "Bottom Consultation CTA",
          visible: true,
          bgVariant: "cream",
          layout: "centered",
          content: {
            eyebrow: "Start Your Wedding Conversation",
            title: "Ready to Plan Your Indian Destination Wedding?",
            subtitle:
              "Talk with our Jaipur & Udaipur wedding planners about ideal palace dates, floral themes, and realistic budgets for your guest count.",
            primaryCtaLabel: "Book Free Consultation",
            primaryCtaHref: "/contact",
            secondaryCtaLabel: "Explore Our 7 Services",
            secondaryCtaHref: "/services",
          },
        },
      ],
    },
    director: {
      key: "director",
      label: "About Director",
      route: "/about/director",
      seoTitle: "Meet Our Founder & Director | Wedding Flora Jaipur",
      seoDescription:
        "Meet the founder behind Wedding Flora—guiding families step by step with honest wedding budgets, custom floral mandap design, and calm palace celebrations in Jaipur & Udaipur.",
      sections: [
        {
          id: "director-hero",
          kind: "page-hero",
          name: "Director Hero Header",
          visible: true,
          bgVariant: "stationery",
          layout: "centered",
          content: {
            eyebrow: "Leadership · Personal Supervision",
            title: "A Hands-On Approach to",
            titleHighlight: "Joyful & Stress-Free Weddings",
            subtitle:
              "Meet the founder behind Wedding Flora who personally oversees hotel negotiations, floral design reviews, and wedding-week coordination for every family we serve.",
            showCrest: true,
            showDivider: true,
          },
        },
        {
          id: "director-narrative",
          kind: "director-narrative",
          name: "Director Portrait & Philosophy",
          visible: true,
          bgVariant: "ivory",
          layout: "split-left",
          content: {
            eyebrow: "Our Leadership Approach",
            title: "“A wedding works best when both families can put their phones away and live every moment.”",
            paragraphs: [
              "Having grown up surrounded by Jaipur's heritage architecture and traditional hospitality, our Founder launched Wedding Flora to give families a transparent, reliable alternative to chaotic event agencies.",
              "Rather than handing off couples to junior coordinators, our Director stays actively involved from your first venue site visit through final flower placements—reviewing 3D mandap designs, tasting menus with parents, and staying present through every Phera.",
            ],
            imageUrl: "/images/services/pinterest-slide-couple.jpg",
            imageAlt: "Founder Philosophy & Traditional Wedding Supervision at Wedding Flora",
            badgeText: "Personal Care",
            extraNote: "Founder & Lead Planner • Wedding Flora • Est. 2014",
            quoteText:
              "When families trust us with their daughter or son's wedding week, we safeguard that trust personally—with transparent budgets, punctual timelines, and warm respect for every elder.",
            quoteAuthor: "— Director, Wedding Flora",
            primaryCtaLabel: "Book a Consultation",
            primaryCtaHref: "/contact",
            secondaryCtaLabel: "Read Our Company Story",
            secondaryCtaHref: "/about",
            showCrest: true,
          },
        },
        {
          id: "director-pillars",
          kind: "director-pillars",
          name: "Four Core Guiding Principles",
          visible: true,
          bgVariant: "cream",
          layout: "grid-4",
          columns: 4,
          content: {
            eyebrow: "How We Lead Every Wedding",
            title: "Four Principles Guiding Every Celebration",
            subtitle:
              "Simple values that keep complex multi-day weddings smooth, joyful, and predictable.",
            cards: [
              {
                icon: "crown",
                title: "Venue Expertise",
                description:
                  "Deep knowledge of layouts, sound limits, and buyout pricing across 70+ palaces and 5-star resorts in Rajasthan.",
              },
              {
                icon: "sparkles",
                title: "Clean Design Previews",
                description:
                  "Detailed 3D visual walkthroughs and real fabric/floral samples so nothing is ever a surprise on setup morning.",
              },
              {
                icon: "heart",
                title: "Direct Senior Access",
                description:
                  "Couples and parents always have direct phone & WhatsApp access to lead planners from Day 1 through Vidaai.",
              },
              {
                icon: "compass",
                title: "On-Time Execution",
                description:
                  "Minute-by-minute run sheets aligning priests, dhol players, catering, and photography so events flow calmly.",
              },
            ],
          },
        },
        {
          id: "director-cta",
          kind: "page-cta",
          name: "Director Consultation CTA",
          visible: true,
          bgVariant: "cream",
          layout: "centered",
          content: {
            eyebrow: "Limited Weddings Per Season",
            title: "Schedule a Call With Our Lead Planner",
            subtitle:
              "We limit the number of weddings we manage each month so our senior team gives undivided focus to your venues, decor, and family.",
            primaryCtaLabel: "Book Free Consultation",
            primaryCtaHref: "/contact",
            secondaryCtaLabel: "See Real Weddings",
            secondaryCtaHref: "/celebrations",
          },
        },
      ],
    },
    services: {
      key: "services",
      label: "Services",
      route: "/services",
      seoTitle: "Luxury Wedding Planning Services in India | Wedding Flora",
      seoDescription:
        "Complete Indian wedding planning services across Udaipur, Jaipur, Jodhpur, and Goa—destination palace venues, floral mandap decor, guest hospitality, Sangeet entertainment, sound & lighting, hampers, and candid photography.",
      sections: [
        {
          id: "services-showcase",
          kind: "services-showcase",
          name: "Full-Service Wedding Atelier",
          visible: true,
          bgVariant: "ivory",
          layout: "split-left",
          columns: 3,
          content: {
            eyebrow: "End-to-End Indian Wedding Planning · Jaipur & Udaipur",
            title: "Thoughtful Weddings, Effortlessly Managed",
            subtitle:
              "From booking royal palaces in Udaipur and designing floral decor to welcoming every guest at the airport, Wedding Flora manages all seven parts of your wedding under one calm roof.",
            primaryCtaLabel: "Plan Your Wedding With Us",
            primaryCtaHref: "/contact",
            secondaryCtaLabel: "Explore Real Celebrations",
            secondaryCtaHref: "/gallery",
          },
        },
      ],
    },
    destinations: {
      key: "destinations",
      label: "Wedding Destinations",
      route: "/destinations",
      seoTitle: "Best Rajasthan Wedding Venues & Palace Cities | Wedding Flora",
      seoDescription:
        "Compare top destination wedding cities in Rajasthan: 70+ palaces and 5-star resorts across Jaipur, Udaipur, Jodhpur, Bikaner, Pushkar, Ranthambore, Jaisalmer & Jhunjhunu.",
      sections: [
        {
          id: "destinations-hero",
          kind: "page-hero",
          name: "Destinations Hero Header",
          visible: true,
          bgVariant: "stationery",
          layout: "centered",
          content: {
            eyebrow: "8 Top Indian Destination Wedding Cities",
            title: "Rajasthan's Best Palace Wedding Venues",
            subtitle:
              "Compare 70+ luxury palaces, heritage forts, and 5-star resorts across Jaipur, Udaipur, Jodhpur, and Rajasthan by guest capacity and season.",
            showCrest: false,
            showDivider: false,
            showQuickJump: true,
          },
        },
        {
          id: "destinations-atlas",
          kind: "home-atlas",
          name: "Interactive Destination Map",
          visible: true,
          bgVariant: "ivory",
          layout: "default",
          content: {
            eyebrow: "Interactive Wedding Cities Map",
            title: "Click Any Heart to Explore City Venues",
            subtitle:
              "Zoom in on Rajasthan cities or switch to World View to see where our couples travel from.",
          },
        },
        {
          id: "destinations-directory",
          kind: "destinations-directory",
          name: "Cities & Palaces Directory",
          visible: true,
          bgVariant: "ivory",
          layout: "split-left",
          columns: 2,
          content: {
            eyebrow: "Compare Cities & Hotels",
            title: "Top Wedding Cities & Heritage Hotels",
          },
        },
        {
          id: "destinations-cta",
          kind: "page-cta",
          name: "Destination Consultation CTA",
          visible: true,
          bgVariant: "cream",
          layout: "centered",
          content: {
            eyebrow: "Free Hotel Shortlist Help",
            title: "Not Sure Which Palace or City Suits Your Budget?",
            subtitle:
              "Tell us your approximate guest count and preferred dates—we'll send an honest comparison of 3–4 available hotels with room & meal estimates.",
            primaryCtaLabel: "Ask Our Venue Team",
            primaryCtaHref: "/contact",
            secondaryCtaLabel: "Explore Planning Services",
            secondaryCtaHref: "/services",
          },
        },
      ],
    },
    workingProcess: {
      key: "workingProcess",
      label: "Working Process",
      route: "/working-process",
      seoTitle: "Our 6-Step Wedding Planning Process & Ceremonies | Wedding Flora",
      seoDescription:
        "See how Wedding Flora plans your celebration in 6 clear steps—from your first conversation, conceptualisation, and design detailing to budgeting, execution, and the celebration.",
      sections: [
        {
          id: "process-hero",
          kind: "page-hero",
          name: "Working Process Hero Header",
          visible: true,
          bgVariant: "stationery",
          layout: "centered",
          content: {
            eyebrow: "Step-by-Step Wedding Planning · Calm & Transparent",
            title: "Our Working Process",
            subtitle:
              "From your first conversation and creative conceptualisation to detailed design, budgeting, coordination, and the celebration, follow our 6-step journey designed so you can be completely present.",
            showCrest: false,
            showDivider: true,
            showQuickJump: true,
          },
        },
        {
          id: "process-steps",
          kind: "process-steps",
          name: "6-Step Planning Blueprint",
          visible: true,
          bgVariant: "ivory",
          layout: "default",
          content: {
            eyebrow: "How We Plan Together",
            title: "Six Calm Steps to Wedding Day",
          },
        },
        {
          id: "process-rituals",
          kind: "process-rituals",
          name: "Sacred Ceremonies We Curate",
          visible: true,
          bgVariant: "cream",
          layout: "grid-4",
          columns: 4,
          content: {
            eyebrow: "Indian Wedding Ceremonies",
            title: "Sacred Ceremonies We Curate",
          },
        },
        {
          id: "process-faqs",
          kind: "process-faqs",
          name: "Process & Timing FAQ",
          visible: true,
          bgVariant: "ivory",
          layout: "default",
          content: {
            eyebrow: "Helpful Answers",
            title: "Common Wedding Planning Questions",
          },
        },
        {
          id: "process-cta",
          kind: "page-cta",
          name: "Begin Journey CTA",
          visible: true,
          bgVariant: "cream",
          layout: "centered",
          content: {
            eyebrow: "Start Your Wedding Conversation",
            title: "Ready to Plan Your Wedding With Confidence?",
            subtitle:
              "Chat with our planning team in Jaipur to explore ideal palace dates, review our 6-step roadmap, and get a transparent proposal.",
            primaryCtaLabel: "Book Free Consultation",
            primaryCtaHref: "/contact",
            secondaryCtaLabel: "Message on WhatsApp",
            secondaryCtaHref: siteConfig.contact.whatsapp,
          },
        },
      ],
    },
    gallery: {
      key: "gallery",
      label: "Gallery",
      route: "/gallery",
      seoTitle: "Indian Wedding Decor Photos & Highlight Videos | Wedding Flora Gallery",
      seoDescription:
        "View real wedding photos and highlight videos planned by Wedding Flora—floral mandap designs, Haldi setups, Sangeet stages, and palace receptions in Rajasthan.",
      sections: [
        {
          id: "gallery-hero",
          kind: "page-hero",
          name: "Gallery Hero Header",
          visible: true,
          bgVariant: "stationery",
          layout: "centered",
          content: {
            eyebrow: "Real Mandaps · Sangeet Stages · Haldi Decor",
            title: "Wedding Photos & Videos Gallery",
            subtitle:
              "Browse real decor setups, floral mandaps, Haldi lawns, Sangeet lighting, and palace wedding highlight clips from celebrations across Jaipur, Udaipur, and Jodhpur.",
            showCrest: true,
            showDivider: true,
            stats: [
              { value: "16+", label: "Real Wedding Setups" },
              { value: "4K", label: "Wedding Video Reels" },
              { value: "Real", label: "Palace Venues" },
            ],
          },
        },
        {
          id: "gallery-grid",
          kind: "gallery-grid",
          name: "Filterable Photo & Video Grid",
          visible: true,
          bgVariant: "ivory",
          layout: "grid-3",
          columns: 3,
          content: {},
        },
        {
          id: "gallery-cta",
          kind: "page-cta",
          name: "Gallery Consultation CTA",
          visible: true,
          bgVariant: "cream",
          layout: "centered",
          content: {
            eyebrow: "Liked a Decor Setup Here?",
            title: "Ask Us How to Recreate It for Your Dates",
            subtitle:
              "Share screenshots or ideas you love—we'll create a custom 3D preview and transparent decor estimate tailored to your chosen hotel.",
            primaryCtaLabel: "Get a Free Decor Quote",
            primaryCtaHref: "/contact",
            secondaryCtaLabel: "Explore Wedding Services",
            secondaryCtaHref: "/services",
          },
        },
      ],
    },
    celebrations: {
      key: "celebrations",
      label: "Celebrations",
      route: "/celebrations",
      seoTitle: "Real Indian Weddings Planned in Udaipur, Jaipur & Jodhpur | Wedding Flora",
      seoDescription:
        "Browse real multi-day Indian weddings planned by Wedding Flora—see full guest counts, palace venues, Haldi, Mehendi, Sangeet nights, and family reviews.",
      sections: [
        {
          id: "celebrations-hero",
          kind: "page-hero",
          name: "Celebrations Hero Header",
          visible: true,
          bgVariant: "stationery",
          layout: "centered",
          content: {
            eyebrow: "Real Multi-Day Destination Weddings",
            title: "Real Weddings Planned Across India",
            subtitle:
              "Explore real weddings planned by our team in Udaipur, Jaipur, and Jodhpur—complete with venue details, ceremony highlights, and feedback from couples.",
            showDivider: true,
          },
        },
        {
          id: "celebrations-stories",
          kind: "celebrations-stories",
          name: "Real Wedding Stories Showcase",
          visible: true,
          bgVariant: "ivory",
          layout: "default",
          content: {
            eyebrow: "Featured Real Weddings",
            title: "Real Wedding Stories",
            subtitle:
              "See how we coordinated 3 to 4 joyful days of palace ceremonies, decor themes, and guest travel for every family.",
          },
        },
        {
          id: "celebrations-reels",
          kind: "celebrations-reels",
          name: "Wedding Video Reels",
          visible: true,
          bgVariant: "cream",
          layout: "grid-3",
          columns: 3,
          itemLimit: 3,
          content: {
            eyebrow: "Short Highlight Clips",
            title: "Watch Real Wedding Reels",
            subtitle:
              "Quick highlights of live Sangeet dances, floral mandap vows, and Baraat arrivals from Rajasthan palaces.",
          },
        },
        {
          id: "celebrations-cta",
          kind: "page-cta",
          name: "Celebrations CTA",
          visible: true,
          bgVariant: "cream",
          layout: "centered",
          content: {
            eyebrow: "Ready to Plan Yours?",
            title: "Start Planning Your Celebration With Wedding Flora",
            subtitle:
              "Tell us your dream destination in Rajasthan, Delhi NCR, or Goa—and let's map out an unforgettable, stress-free wedding weekend.",
            primaryCtaLabel: "Plan Your Wedding",
            primaryCtaHref: "/contact",
            secondaryCtaLabel: "View All Services",
            secondaryCtaHref: "/services",
          },
        },
      ],
    },
    blog: {
      key: "blog",
      label: "Blog & Journal",
      route: "/blog",
      seoTitle: "Indian Destination Wedding Guides & Cost Tips | Wedding Flora Blog",
      seoDescription:
        "Simple, honest wedding planning guides: Rajasthan wedding costs in 2026, Udaipur vs Jaipur venues, NRI wedding tips, mandap decor ideas, and Hindu wedding rituals explained.",
      sections: [
        {
          id: "blog-hero",
          kind: "page-hero",
          name: "Blog Hero Header",
          visible: true,
          bgVariant: "stationery",
          layout: "centered",
          content: {
            eyebrow: "Free Destination Wedding Planning Guides",
            title: "Rajasthan Wedding Cost & Planning Guides",
            subtitle:
              "Clear budget breakdowns, city comparisons, overseas NRI planning checklists, and Hindu ritual guides written in plain language by our planners.",
            showCrest: true,
            showDivider: true,
            stats: [
              { value: "Honest", label: "Real Cost Numbers" },
              { value: "Practical", label: "Venue Comparisons" },
              { value: "Simple", label: "Easy-to-Read Tips" },
            ],
          },
        },
        {
          id: "blog-grid",
          kind: "blog-grid",
          name: "Journal Articles Grid",
          visible: true,
          bgVariant: "ivory",
          layout: "grid-3",
          columns: 3,
          content: {
            eyebrow: "Popular Articles for Couples & Families",
            title: "Destination Wedding Guides & Checklists",
            subtitle:
              "Written by Wedding Flora's Jaipur & Udaipur planning team to answer your biggest questions early.",
          },
        },
        {
          id: "blog-cta",
          kind: "page-cta",
          name: "Proposal Request CTA",
          visible: true,
          bgVariant: "cream",
          layout: "centered",
          content: {
            eyebrow: "Have Questions About Your Wedding Dates?",
            title: "Get a Free Custom Venue & Cost Estimate",
            subtitle:
              "Share your preferred month, estimated guests, and city preferences—we'll respond personally with clear venue matches and room costs.",
            primaryCtaLabel: "Ask for a Free Estimate",
            primaryCtaHref: "/contact",
            secondaryCtaLabel: "Compare Rajasthan Venues",
            secondaryCtaHref: "/destinations",
          },
        },
      ],
    },
    contact: {
      key: "contact",
      label: "Contact & Enquire",
      route: "/contact",
      seoTitle: "Book a Free Wedding Planning Consultation | Wedding Flora Jaipur",
      seoDescription:
        "Contact Wedding Flora for a free consultation, Rajasthan palace venue availability, and clear destination wedding cost estimates across Udaipur, Jaipur & Jodhpur.",
      sections: [
        {
          id: "contact-hero",
          kind: "page-hero",
          name: "Contact Hero Header",
          visible: true,
          bgVariant: "stationery",
          layout: "centered",
          content: {
            eyebrow: "Free Initial Consultation · Direct Planner Access",
            title: "Start Planning Your Wedding With Us",
            subtitle:
              "Fill out the quick form below or message us on WhatsApp. Tell us your rough dates, city, and guest count and we'll get back to you within 24 hours.",
            showCrest: true,
            showDivider: true,
          },
        },
        {
          id: "contact-main",
          kind: "contact-main",
          name: "Enquiry Form & Studio Details",
          visible: true,
          bgVariant: "ivory",
          layout: "split-left",
          content: {
            badgeText: "Quick Reply on WhatsApp",
            title: "Message Our Wedding Planners Directly",
            subtitle:
              "Need fast palace availability or a quick ballpark budget for Jaipur or Udaipur? Chat with our planning team right now on WhatsApp.",
            extraNote:
              "100% private consultations. We happily sign NDAs for celebrity and high-privacy family weddings.",
          },
        },
      ],
    },
  },
  collections: {
    services: servicesData,
    operationalPillars,
    editorialSlides: [
      {
        image: "/images/services/pinterest-slide-mandap.jpg",
        title: "Fresh Floral Mandaps Under Open Skies",
        subtitle: "Scented rose and jasmine garlands tailored to each palace courtyard",
        venue: "Udaipur & Jaipur Wedding Venues",
      },
      {
        image: "/images/services/pinterest-slide-sangeet.jpg",
        title: "Courtyard Sangeet Nights Under Fairy Lights",
        subtitle: "Clear sound, warm stage lighting & joyful family dance floors",
        venue: "Rajasthan Heritage Palaces",
      },
      {
        image: "/images/destinations/hotels/rambagh-palace.webp",
        title: "Full Palace Bookings & Hotel Contracts",
        subtitle: "Verified hotel rates, exclusive buyouts & private family comfort",
        venue: "Rambagh Palace, Jaipur",
      },
      {
        image: "/images/service-crystal-reception.jpg",
        title: "Warm Candlelit Reception Dinners",
        subtitle: "Elegant banquet table decor paired with smooth dining service",
        venue: "Jodhpur & Udaipur",
      },
      {
        image: "/images/destinations/hotels/fairmont-jaipur.webp",
        title: "All-Inclusive Multi-Day Celebrations",
        subtitle: "Festive Baraat processions, folk music & relaxed late-night dinners",
        venue: "Fairmont, Jaipur",
      },
    ],
    gallery: galleryData,
    celebrations: celebrationStories,
    destinations: rajasthanDestinations,
    testimonials: testimonialsData,
    blogPosts,
    processSteps: planningProcessSteps,
    sacredRituals: sacredRitualsList,
    ritualFaqs: ritualsFaqs,
    packages: packagesData,
  },
};

