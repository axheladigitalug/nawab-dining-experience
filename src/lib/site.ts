import { BISTRO_IMG, GARDENS_IMG } from "@/lib/images";

export const BISTRO = {
  name: "Nawab Asian Bistro",
  short: "Asian Bistro",
  address: "2nd Floor, Acacia Mall, Kololo, Kampala",
  phone: "+256 706 171712",
  phone2: "+256772727777",
  tel: "+256706171712",
  tel2: "+256772727777",
  cuisine: "Pan-Asian",
  mapsQuery: "Nawab Asian Bistro, Acacia Mall, Kololo, Kampala, Uganda",
};

export type GardensBranch = {
  id: "bugolobi" | "kyanja" | "munyonyo";
  name: string;
  short: string;
  address: string;
  mtn: string;
  mtnTel: string;
  airtel: string;
  airtelTel: string;
  mapsQuery: string;
  description: string;
  image: string;
};

export const GARDENS_BRANCHES = [
  {
    id: "bugolobi",
    name: "Nawab Gardens — Bugolobi",
    short: "Bugolobi",
    address: "Bugolobi Gardens, Plot 23–25, Bugolobi, Kampala",
    mtn: "0770368095",
    mtnTel: "+256770368095",
    airtel: "0709743524",
    airtelTel: "+256709743524",
    mapsQuery: "Bugolobi Gardens, Plot 23-25, Bugolobi, Kampala, Uganda",
    description:
      "Our flagship garden retreat in Bugolobi — authentic Indian cuisine beneath the trees, with indoor dining, a relaxed bar, lush lawns, and a private conference & party room.",
    image: GARDENS_IMG.lawn,
  },
  {
    id: "kyanja",
    name: "Nawab Gardens — Kyanja",
    short: "Kyanja",
    address: "West Mall, Kyanja, Kampala",
    mtn: "0777457384",
    mtnTel: "+256777457384",
    airtel: "0758005206",
    airtelTel: "+256758005206",
    mapsQuery: "West Mall, Kyanja, Kampala, Uganda",
    description:
      "Bringing Nawab's signature Indian hospitality and freshly prepared curries, tandoor plates, and breads to West Mall in Kyanja.",
    image: GARDENS_IMG.diningRoom,
  },
  {
    id: "munyonyo",
    name: "Nawab Gardens — Munyonyo",
    short: "Munyonyo",
    address: "Penta Mall, Munyonyo, Kampala",
    mtn: "0771579814",
    mtnTel: "+256771579814",
    airtel: "0709743587",
    airtelTel: "+256709743587",
    mapsQuery: "Penta Mall, Munyonyo, Kampala, Uganda",
    description:
      "Warm family dining and authentic Indian flavours at Penta Mall, Munyonyo — ideal for dinners, weekend gatherings, and celebrations.",
    image: GARDENS_IMG.diningEvening,
  },
] as const satisfies readonly GardensBranch[];

const BUGOLOBI = GARDENS_BRANCHES[0];

export const GARDENS = {
  name: "Nawab Gardens",
  short: "Gardens",
  address: BUGOLOBI.address,
  phone: BUGOLOBI.mtn,
  phone2: BUGOLOBI.airtel,
  tel: BUGOLOBI.mtnTel,
  tel2: BUGOLOBI.airtelTel,
  cuisine: "Indian",
  mapsQuery: BUGOLOBI.mapsQuery,
};

export const CURRY_HOUSE = {
  name: "Nawab Curry House",
  short: "Curry House",
  address: "Food Court, Acacia Mall, Kololo, Kampala",
  mtn: "0709743520",
  mtnTel: "+256709743520",
  airtel: "0754001279",
  airtelTel: "+256754001279",
  cuisine: "Indian & Express Curries",
  mapsQuery: "Acacia Mall, Kololo, Kampala, Uganda",
};

export const EXPRESS = {
  name: "Nawab Express",
  short: "Nawab Express",
  mode: "Online Delivery Only",
  cuisine: "Indian & Pan-Asian Delivery",
};

export type MenuItem = {
  id: string;
  title: string;
  venue: string;
  description: string;
  href: string;
  badge: string;
};

export const MENUS = [
  {
    id: "food-menu",
    title: "Nawab Food Menu",
    venue: "Nawab Restaurants",
    description: "Starters, tandoor grills, signature curries, biryanis, breads, and house favourites.",
    href: "/menus/nawab-food-menu.pdf",
    badge: "Food",
  },
  {
    id: "bugolobi-2026",
    title: "Nawab Gardens — Bugolobi Menu (2026)",
    venue: "Nawab Gardens · Bugolobi",
    description: "The 2026 dining selection for our Bugolobi Gardens branch.",
    href: "/menus/nawab-gardens-bugolobi-menu-2026.pdf",
    badge: "2026",
  },
  {
    id: "gardens-drinks",
    title: "Nawab Gardens Drinks Menu",
    venue: "Nawab Gardens",
    description: "Cocktails, mocktails, fresh juices, wines, spirits, and warm beverages.",
    href: "/menus/nawab-gardens-drinks-menu.pdf",
    badge: "Drinks",
  },
  {
    id: "bar-menu",
    title: "Nawab Bar Menu",
    venue: "Nawab Bar & Lounge",
    description: "Signature cocktails, beers, spirits, wines, and bar pours.",
    href: "/menus/nawab-bar-menu.pdf",
    badge: "Bar",
  },
  {
    id: "express-2025",
    title: "Nawab Express Menu (2025)",
    venue: "Nawab Express · Online Delivery",
    description: "Updated 2025 prices for online delivery orders across Kampala.",
    href: "/menus/nawab-express-menu.pdf",
    badge: "Delivery",
  },
] as const satisfies readonly MenuItem[];

export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/nawabsgroup/?hl=en" },
  { label: "TikTok", href: "https://www.tiktok.com/@nawabsgroup1?_r=1&_t=ZS-9BkyeJwtSCe" },
];

export const directionsUrl = (q: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
export const embedUrl = (q: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;

export type NavItem = { label: string; to?: string; hash?: string; image?: string; children?: NavItem[] };

export const NAV: NavItem[] = [
  {
    label: "Asian Bistro",
    to: "/asian-bistro",
    children: [
      { label: "Restaurant", to: "/asian-bistro", hash: "restaurant", image: BISTRO_IMG.counter },
      { label: "Bar", to: "/asian-bistro", hash: "bar", image: BISTRO_IMG.terraceBar },
      { label: "Rooftop Terrace", to: "/asian-bistro", hash: "rooftop", image: BISTRO_IMG.terraceView },
      { label: "Conference / Party Room", to: "/asian-bistro", hash: "conference", image: BISTRO_IMG.banquet },
    ],
  },
  {
    label: "Nawab Gardens",
    to: "/nawab-gardens",
    children: [
      { label: "Bugolobi", to: "/nawab-gardens", hash: "bugolobi", image: GARDENS_IMG.lawn },
      { label: "Kyanja", to: "/nawab-gardens", hash: "kyanja", image: GARDENS_IMG.diningRoom },
      { label: "Munyonyo", to: "/nawab-gardens", hash: "munyonyo", image: GARDENS_IMG.evening },
    ],
  },
  { label: "Nawab Express", to: "/nawab-express" },
  { label: "Curry House", to: "/curry-house" },
  {
    label: "Services & Experiences",
    to: "/services",
    children: [
      { label: "Weddings", to: "/services", hash: "weddings" },
      { label: "Parties & Celebrations", to: "/services", hash: "parties" },
      { label: "Corporate Meetings", to: "/services", hash: "corporate" },
      { label: "Private Events", to: "/services", hash: "private" },
      { label: "Dining Experiences", to: "/services", hash: "dining" },
    ],
  },
  {
    label: "Resources",
    children: [
      { label: "About Us", to: "/about" },
      { label: "FAQs", to: "/faqs" },
      { label: "Blog", to: "/blog" },
      { label: "All Menus", to: "/menus" },
    ],
  },
  { label: "Contact Us", to: "/contact" },
];
