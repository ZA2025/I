export const archiveFilters = [
  {
    value: "All",
    label: "Everything",
    symbol: "esc",
  },
  {
    value: "Development",
    label: "Development",
    symbol: "{ }",
  },
  {
    value: "Design",
    label: "Design",
    symbol: "⌘",
  },
  {
    value: "Experiments",
    label: "Experiments",
    symbol: "fn",
  },
] as const;

/* ========================================
   Archive types
======================================== */

export type ArchiveFilter =
  (typeof archiveFilters)[number]["value"];

export type ArchiveItem = {
  id: number;
  title: string;
  year: number | null;
  type: string;
  category: Exclude<ArchiveFilter, "All">;
  color: string;
  artIndex: number;
  description: string;
  image: string;
  imagePosition: string;
  url: string;
};

/* ========================================
   Archive projects
======================================== */

export const archiveItems: ArchiveItem[] = [
  {
    id: 1,
    title: "Tesco for Business",
    year: null,
    type: "WEB",
    category: "Development",
    color: "#00539f",
    artIndex: 0,

    image: "/projects/tesco-for-business1.png",
    imagePosition: "center top",

    url: "https://www.tescoforbusiness.com/",

    description:
      "A business-facing website for Tesco's corporate gift card services. The platform showcases physical and digital gift cards, providing businesses with an accessible experience for discovering corporate gifting, employee rewards and incentive solutions.",
  },

  {
    id: 2,
    title: "bYond Card",
    year: null,
    type: "FINTECH",
    category: "Development",
    color: "#ed2868",
    artIndex: 1,

    image: "/projects/byond-card1.png",
    imagePosition: "center center",

    url: "https://www.byondcard.co.uk/",

    description:
      "A colourful financial wellbeing website introducing the bYond prepaid card and its benefits. The digital experience brings together bold branding, approachable content and information about everyday spending and cashback rewards.",
  },

  {
    id: 3,
    title: "Pure Card",
    year: null,
    type: "PORTAL",
    category: "Development",
    color: "#333333",
    artIndex: 2,

    image: "/projects/pure-card.png",
    imagePosition: "center 25%",

    url: "https://www.purecard.com/",

    description:
      "A prepaid cardholder portal bringing account access, card activation and customer support together in a clean, user-focused interface. The experience balances brand identity with the functional requirements of a financial services platform.",
  },

  {
    id: 4,
    title: "Cookiez",
    year: null,
    type: "PROTOTYPE",
    category: "Experiments",
    color: "#f8c9df",
    artIndex: 3,

    image: "/projects/cookiez1.png",
    imagePosition: "center 20%",

    url: "https://authentication-kappa-eosin.vercel.app/",

    description:
      "An independent e-commerce prototype for a fictional cookie brand. Cookiez explores playful branding, colourful interfaces, customer journeys and account experiences. A personal development experiment combining creativity and functionality, rather than an operating business.",
  },
];

/* ========================================
   Archive helpers
======================================== */

export function formatCount(count: number) {
  return String(count).padStart(2, "0");
}

export function getCategoryCount(
  category: ArchiveFilter
) {
  return category === "All"
    ? archiveItems.length
    : archiveItems.filter(
      (item) => item.category === category
    ).length;
}
