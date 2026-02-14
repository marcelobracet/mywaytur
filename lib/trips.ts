import type { Locale } from "@/i18n/locales";

export type TripItineraryDay = {
  title: string;
  items: string[];
};

export type TripHotel = {
  name: string;
  neighborhood?: string;
  description: string;
  image: { src: string; alt: string };
};

export type Trip = {
  slug: string;
  hero: {
    title: string;
    subtitle: string;
    image: { src: string; alt: string };
  };
  pills: string[];
  stops: string[];
  itinerary: TripItineraryDay[];
  hotels: TripHotel[];
  gallery: Array<{ src: string; alt: string }>;
};

const tripsByLocale: Record<Locale, Trip[]> = {
  "pt-BR": [
    {
      slug: "porto-seguro",
      hero: {
        title: "Porto Seguro — sol, mar e roteiro sem stress",
        subtitle:
          "Praias icônicas, passeios certeiros e tempo livre para curtir. A gente ajusta para o seu ritmo.",
        image: {
          src: "https://images.unsplash.com/photo-1662915430004-23d7036e5cb8?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8VmlzdGElMjBhJUMzJUE5cmVhJTIwZGUlMjBwcmFpYSUyMGNvbSUyMG1hciUyMGF6dWx8ZW58MHx8MHx8fDA%3D",
          alt: "Vista aérea de praia com mar azul",
        },
      },
      pills: ["Mais pedido", "Praia", "Família"],
      stops: [
        "Passarela do Descobrimento",
        "Praia de Taperapuã",
        "Passeio de barco",
        "Coroa Vermelha",
      ],
      itinerary: [
        {
          title: "Dia 1 — Chegada e boas-vindas",
          items: [
            "Check-in e descanso",
            "Passeio leve no fim da tarde",
            "Jantar em região central",
          ],
        },
        {
          title: "Dia 2 — Praia + day-use",
          items: [
            "Manhã de praia",
            "Day-use com estrutura",
            "Noite livre para curtir",
          ],
        },
        {
          title: "Dia 3 — Passeio bate-volta",
          items: [
            "Passeio de barco / recifes",
            "Paradas para banho e fotos",
            "Retorno com tempo livre",
          ],
        },
      ],
      hotels: [
        {
          name: "Hotel Boutique (exemplo)",
          neighborhood: "Centro",
          description:
            "Conforto e boa localização para deslocar rápido e aproveitar mais.",
          image: {
            src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
            alt: "Quarto de hotel moderno",
          },
        },
        {
          name: "Resort pé na areia (exemplo)",
          neighborhood: "Orla",
          description:
            "Estrutura completa com piscina e acesso fácil à praia.",
          image: {
            src: "https://images.unsplash.com/photo-1577877319317-b5b6ac30f3ac?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGlzY2luYSUyMGRlJTIwaG90ZWwlMjBjb20lMjB2aXN0YXxlbnwwfHwwfHx8MA%3D%3D",
            alt: "Piscina de hotel com vista",
          },
        },
      ],
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
          alt: "Praia tropical",
        },
        {
          src: "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=1200&q=80",
          alt: "Mar e areia",
        },
        {
          src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
          alt: "Paisagem de viagem",
        },
      ],
    },
    {
      slug: "arraial-dajuda",
      hero: {
        title: "Arraial d’Ajuda — charme e praia bonita",
        subtitle:
          "Um destino para curtir com calma: boas praias, centrinho e aquela vibe aconchegante.",
        image: {
          src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=80",
          alt: "Praia com coqueiros",
        },
      },
      pills: ["Lifestyle", "Charme", "Gastronomia"],
      stops: ["Mucugê", "Praia do Parracho", "Praia da Pitinga"],
      itinerary: [
        {
          title: "Dia 1 — Check-in e centrinho",
          items: ["Caminhada na Mucugê", "Fotos e jantar"],
        },
        {
          title: "Dia 2 — Praias",
          items: ["Parracho pela manhã", "Pitinga no fim da tarde"],
        },
      ],
      hotels: [
        {
          name: "Pousada charmosa (exemplo)",
          neighborhood: "Centrinho",
          description: "Estilo boutique, ótima para ir a pé a vários pontos.",
          image: {
            src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80",
            alt: "Área externa de hotel",
          },
        },
      ],
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
          alt: "Praia tropical",
        },
      ],
    },
    {
      slug: "trancoso",
      hero: {
        title: "Trancoso — premium, leve e inesquecível",
        subtitle:
          "Para desacelerar: praias lindas, hospedagens charmosas e dias com cara de férias de verdade.",
        image: {
          src: "https://images.unsplash.com/photo-1631391326435-a1d33b01de21?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHJhbmNvc298ZW58MHx8MHx8fDA%3D",
          alt: "Praia com falésias",
        },
      },
      pills: ["Premium", "Slow travel", "Casais"],
      stops: ["Quadrado", "Praia dos Coqueiros", "Praia do Espelho"],
      itinerary: [
        {
          title: "Dia 1 — Chegada e Quadrado",
          items: ["Check-in", "Pôr do sol", "Jantar"],
        },
        {
          title: "Dia 2 — Praias",
          items: ["Coqueiros", "Espelho (bate-volta)"],
        },
      ],
      hotels: [
        {
          name: "Hotel premium (exemplo)",
          neighborhood: "Próximo ao Quadrado",
          description: "Conforto alto padrão e experiência completa.",
          image: {
            src: "https://images.unsplash.com/photo-1551887373-6d8f6e7c6a1f?auto=format&fit=crop&w=1400&q=80",
            alt: "Resort com piscina",
          },
        },
      ],
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1519821172141-b5d8a4f09f09?auto=format&fit=crop&w=1200&q=80",
          alt: "Praia",
        },
      ],
    },
    {
      slug: "caraiva",
      hero: {
        title: "Caraíva — pé na areia e natureza",
        subtitle:
          "O destino para desconectar: rio, mar, canoas e uma vibe simples (e perfeita).",
        image: {
          src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80",
          alt: "Ondas do mar",
        },
      },
      pills: ["Natureza", "Desconectar", "Pé na areia"],
      stops: ["Travessia de canoa", "Rio Caraíva", "Praia"],
      itinerary: [
        {
          title: "Dia 1 — Chegada e travessia",
          items: ["Travessia", "Check-in", "Caminhada no vilarejo"],
        },
      ],
      hotels: [
        {
          name: "Pousada rústica (exemplo)",
          neighborhood: "Vilarejo",
          description: "Simples, confortável e com clima de refúgio.",
          image: {
            src: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=80",
            alt: "Cabana/pousada",
          },
        },
      ],
      gallery: [
        {
          src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
          alt: "Mar",
        },
      ],
    },
  ],
  en: [],
};

// Reuse pt-BR trips for en for now (content can be translated later).
tripsByLocale.en = tripsByLocale["pt-BR"];

export function getTrips(locale: Locale) {
  return tripsByLocale[locale] ?? tripsByLocale["pt-BR"];
}

export function getTrip(locale: Locale, slug: string) {
  return getTrips(locale).find((t) => t.slug === slug);
}
