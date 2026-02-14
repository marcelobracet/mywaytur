export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    benefits: string;
    highlights: string;
    testimonials: string;
    objections: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bullets: string[];
    primaryCta: string;
    secondaryCta: string;
    trustLine: string;
    backgroundImage: {
      src: string;
      alt: string;
    };
  };
  benefits: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; description: string }>;
  };
  highlights: {
    title: string;
    subtitle: string;
    cards: Array<{ title: string; description: string; tag: string }>;
  };
  experiences: {
    title: string;
    subtitle: string;
    cards: Array<{ title: string; description: string; pill: string }>;
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: Array<{ name: string; city: string; quote: string; rating: number }>;
  };
  objections: {
    title: string;
    subtitle: string;
    points: Array<{ title: string; description: string }>;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    cta: string;
    note: string;
  };
  tripPage: {
    backToHome: string;
    overviewTitle: string;
    overviewSubtitle: string;
    itineraryTitle: string;
    stopsTitle: string;
    hotelsTitle: string;
    whatsAppCta: string;
  };
  common: {
    whatsappSupportLabel: string;
    whatsappMissingNumber: string;
    fromSiteLabel: string;
  };
  whatsapp: {
    message: string;
  };
  tracking: {
    sections: {
      hero: string;
      benefits: string;
      highlights: string;
      experiences: string;
      testimonials: string;
      objections: string;
      finalCta: string;
    };
  };
};
