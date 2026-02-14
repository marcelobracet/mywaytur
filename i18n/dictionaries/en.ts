import type { Dictionary } from "@/i18n/types";

export const en: Dictionary = {
  meta: {
    title: "MyWayTur — Trips with planning and real support",
    description:
      "Plan your trip with peace of mind. Smart itinerary, WhatsApp support, unforgettable experiences.",
  },
  brand: {
    name: "MyWayTur",
    tagline: "Travel • Lifestyle • Experiences",
  },
  nav: {
    benefits: "Benefits",
    highlights: "Experiences",
    testimonials: "Testimonials",
    objections: "Why it’s easy",
    cta: "Chat on WhatsApp",
  },
  hero: {
    eyebrow: "Porto Seguro • Brazil",
    title: "Your next trip starts with a WhatsApp message.",
    subtitle:
      "Smart planning, human support and options that match your style — from the first quote to after you return.",
    bullets: [
      "A tailored itinerary for you",
      "Support before and during the trip",
      "Experiences worth the memories",
    ],
    primaryCta: "Build my itinerary",
    secondaryCta: "See experiences",
    trustLine: "Fast, human support — no pressure.",
    backgroundImage: {
      src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2000&q=80",
      alt: "Tropical beach with blue sea and palm trees",
    },
  },
  benefits: {
    title: "Travel can be simple (and amazing).",
    subtitle:
      "We handle the boring parts — you keep the best: enjoy, relax, and create memories.",
    items: [
      {
        title: "Convenience",
        description: "We organize stays, tours and local tips.",
      },
      {
        title: "Real support",
        description: "WhatsApp assistance from start to finish.",
      },
      {
        title: "Planned itinerary",
        description: "Suggestions aligned to your pace, profile and budget.",
      },
      {
        title: "Peace of mind",
        description: "More safety, less guesswork — with flexibility when needed.",
      },
    ],
  },
  highlights: {
    title: "Highlights that make the trip worth it.",
    subtitle: "Beaches, tours and experiences to live the destination fully.",
    cards: [
      {
        title: "Beaches & sunsets",
        description: "Perfect scenery to slow down and recharge.",
        tag: "Lifestyle",
      },
      {
        title: "Tours & adventures",
        description: "From boat rides to day-use: choose your vibe.",
        tag: "Experiences",
      },
      {
        title: "Food & culture",
        description: "Local flavors, street markets and iconic spots.",
        tag: "Immersion",
      },
    ],
  },
  experiences: {
    title: "Destinations & premium-feel experiences.",
    subtitle:
      "Quick picks to choose from — and we personalize everything for your vibe.",
    cards: [
      {
        title: "Porto Seguro (classic)",
        description:
          "Beaches, downtown, day-use and tours that balance rest and fun.",
        pill: "Top pick",
      },
      {
        title: "Arraial d’Ajuda (charming)",
        description: "Beautiful scenery, food spots and cozy beach days.",
        pill: "Lifestyle",
      },
      {
        title: "Trancoso (slow travel)",
        description: "Premium vibe, boutique stays and time to slow down.",
        pill: "Premium",
      },
      {
        title: "Caraíva (barefoot)",
        description: "River + sea + simplicity — perfect to disconnect.",
        pill: "Nature",
      },
    ],
  },
  testimonials: {
    title: "Real people, real vibes.",
    subtitle:
      "Fictional for now, but aligned with the kind of support we deliver.",
    items: [
      {
        name: "Marina A.",
        city: "SP",
        quote:
          "Everything was handled on WhatsApp. The itinerary was on point and adjusted to my schedule. Zero stress.",
        rating: 5,
      },
      {
        name: "Rafael C.",
        city: "MG",
        quote:
          "I was unsure about tours and logistics. The support was fast and made me feel safe.",
        rating: 5,
      },
      {
        name: "Lívia P.",
        city: "RJ",
        quote:
          "Great curation — I found experiences I didn’t even know existed. Smooth, well-planned trip.",
        rating: 5,
      },
    ],
  },
  objections: {
    title: "No stress. No surprises. Just great travel.",
    subtitle:
      "You don’t need to know everything to travel well. You just need a plan — and someone on your side.",
    points: [
      {
        title: "Transparency",
        description: "Clear quotes, options and recommendations — no fluff.",
      },
      {
        title: "Safety",
        description: "Guidance, checklists and support during your trip.",
      },
      {
        title: "Speed",
        description: "We solve it on WhatsApp — quickly, on your time.",
      },
    ],
    ctaTitle: "Want options that match you?",
    ctaSubtitle:
      "Send your dates and travel style. We’ll reply with tailored suggestions.",
    ctaButton: "Message on WhatsApp",
  },
  finalCta: {
    title: "Ready to craft your itinerary?",
    subtitle:
      "Click WhatsApp and tell us your travel style. We’ll reply with tailored options.",
    cta: "Talk to a specialist",
    note: "Fast replies during business hours.",
  },
  tripPage: {
    backToHome: "Back",
    overviewTitle: "Overview",
    overviewSubtitle: "A plan designed for you to enjoy with peace of mind.",
    itineraryTitle: "Suggested itinerary",
    stopsTitle: "Stops",
    hotelsTitle: "Hotel picks",
    whatsAppCta: "Send this itinerary on WhatsApp",
  },
  common: {
    whatsappSupportLabel: "WhatsApp support",
    whatsappMissingNumber:
      "Set NEXT_PUBLIC_WHATSAPP_NUMBER to enable the button.",
    fromSiteLabel: "I came from the website",
  },
  whatsapp: {
    message:
      "Hi! I want an itinerary for Porto Seguro. Can you help me with hotel and tour options?",
  },
  tracking: {
    sections: {
      hero: "Hero",
      benefits: "Benefits",
      highlights: "Experiences",
      experiences: "Destinations",
      testimonials: "Testimonials",
      objections: "Objections",
      finalCta: "Final CTA",
    },
  },
};
