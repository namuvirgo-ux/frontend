// Vanhiam — mock data extracted from the Homepage PDF
// All product/imagery is illustrative for this demo prototype.

const u = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const BRAND = {
  name: "Vanhiam",
  tagline: "Stunning Occasion Wear",
  store: {
    address: "Kiit Road, Patia, Bhubaneswar, Odisha — 751024, India",
    hours: "Monday — Sunday  ·  11:00 AM – 9:00 PM",
    phone: "+91 97766 01320",
    email: "customercare@vanhiam.com",
  },
};

export const NAV = [
  {
    label: "Clothing",
    categories: [
      "Anarkalis", "Sarees", "Blouses", "Shararas", "Cape", "Shirts",
      "Co-Ords", "Skirts", "Dhoti Sets", "Tops", "Dresses", "Tunics",
      "Dupatta", "Palazzo", "Gowns", "Pants", "Jackets", "Salwar",
      "Jumpsuits", "Overlay", "Kaftans", "Kurtas", "Lehengas",
    ],
    labels: ["Acquire", "Aikeyah", "Amit Aggarwal", "Amrich", "Divyam Mehta", "Gauri & Nainika", "Graine", "Ilk", "One Not Two", "Sunira Designs"],
    feature: { title: "A Modern Wardrobe", image: "/brand/cat-kurta.jpg" },
  },
  {
    label: "Designer",
    categories: ["Anita Dongre", "Sabyasachi", "Tarun Tahiliani", "Manish Malhotra", "Anamika Khanna", "Rohit Bal", "Ritu Kumar", "Payal Singhal"],
    labels: ["Contemporary", "Heritage", "Avant-garde", "Bridal Atelier"],
    feature: { title: "Master Couturiers", image: "/brand/cat-lehenga.jpg" },
  },
  {
    label: "Occasions",
    categories: ["Cocktail", "Wedding", "Reception", "Office", "Sangeet", "Mehendi", "Engagement", "Festive"],
    labels: ["Daywear", "Eveningwear", "Black tie", "Resort"],
    feature: { title: "The Ceremony Edit", image: "/brand/cat-saree.jpg" },
  },
  {
    label: "New Arrivals",
    categories: ["This Week", "This Month", "Spring 2026", "Limited Drops"],
    labels: ["Just In", "Restocked"],
    feature: { title: "Just Landed", image: "/brand/cat-dress.jpg" },
  },
  { label: "Men", categories: ["Sherwanis", "Bandhgalas", "Kurta Sets", "Suits", "Jackets", "Shirts", "Trousers"], labels: ["Heritage", "Contemporary"], feature: { title: "Modern Masculine", image: "/brand/product-overcoat.jpg" } },
  { label: "About Us", categories: ["Our Story", "Craftsmanship", "Atelier", "Sustainability"], labels: ["Press", "Journal"], feature: { title: "House of Vanhiam", image: "/brand/store-interior.jpg" } },
];

export const HERO = {
  eyebrow: "Spring · Summer  2026",
  title: ["Stunning", "Occasion", "Wear"],
  copy: "An editorial wardrobe of ceremonial garments, hand-tailored in Bhubaneswar — woven, draped, embroidered.",
  cta: { label: "Shop New Arrivals", to: "/collections/new-arrivals" },
  image: "/brand/hero-model.jpg",
};

export const LATEST_CATEGORIES = [
  { id: "co-ords", label: "Co-Ords", image: "/brand/cat-coords.jpg" },
  { id: "dresses", label: "Dresses", image: "/brand/cat-dress.jpg" },
  { id: "kurtas", label: "Kurtas", image: "/brand/cat-kurta.jpg" },
  { id: "saree", label: "Saree", image: "/brand/cat-saree.jpg" },
  { id: "lehenga", label: "Lehenga", image: "/brand/cat-lehenga.jpg" },
  { id: "jackets", label: "Jackets", image: u("1490481651871-ab68de25d43d") },
  { id: "gowns", label: "Gowns", image: u("1539109136881-3be0616acf4b") },
];

export const CAMPAIGN = {
  eyebrow: "Spring Campaign",
  title: "Threads of a quieter season",
  copy: "Filmed across the saltflats of Kutch, our latest film traces the slow unraveling of cloth, light and form.",
  poster: u("1483985988355-763728e1935b", 1800),
  video: "https://cdn.coverr.co/videos/coverr-fashion-model-walking-7341/1080p.mp4",
};

export const SEASONS_BEST = [
  { id: "marea-coord", name: "Marea Coord Set", price: "Rs 12,000", image: "/brand/cat-coords.jpg", alt: "/brand/cat-dress.jpg" },
  { id: "blush-saree-gown", name: "The Blush Sovereign Saree Gown", price: "Rs 14,500", image: "/brand/cat-saree.jpg", alt: "/brand/cat-lehenga.jpg" },
  { id: "palmora-dress", name: "Palmora Dress", price: "Rs 9,800", image: "/brand/cat-dress.jpg", alt: "/brand/cat-kurta.jpg" },
  { id: "ivoire-saree", name: "Ivoire Pleated Saree", price: "Rs 18,200", image: "/brand/cat-kurta.jpg", alt: "/brand/cat-saree.jpg" },
  { id: "overcoat", name: "Maple Overcoat", price: "Rs 22,000", image: "/brand/product-overcoat.jpg", alt: "/brand/product-jacket.jpg" },
];

export const CEREMONIES = [
  {
    id: "cocktail",
    label: "Cocktail Party",
    title: "01  ·  Cocktail",
    copy: "Pleated metallics, draped silhouettes — for the slow hours after sunset.",
    image: u("1566174053879-31528523f8ae", 1600),
    pose: u("1572804013427-4d7ca7268217", 1200),
    accent: "#1a1a1a",
  },
  {
    id: "wedding",
    label: "Wedding",
    title: "02  ·  Wedding",
    copy: "Couture lehengas and heritage embroidery — for the moments that endure.",
    image: "/brand/cat-lehenga.jpg",
    pose: "/brand/cat-saree.jpg",
    accent: "#7a1f1f",
  },
  {
    id: "reception",
    label: "Reception",
    title: "03  ·  Reception",
    copy: "Saree gowns and sculpted blouses — engineered drape, modern restraint.",
    image: u("1539109136881-3be0616acf4b", 1600),
    pose: u("1490481651871-ab68de25d43d", 1200),
    accent: "#3b2f1f",
  },
  {
    id: "office",
    label: "Office Look",
    title: "04  ·  Office",
    copy: "Tailored co-ords, structured shirts — the language of confident daywear.",
    image: "/brand/cat-coords.jpg",
    pose: "/brand/product-overcoat.jpg",
    accent: "#1f2a3b",
  },
  {
    id: "sangeet",
    label: "Sangeet",
    title: "05  ·  Sangeet",
    copy: "Embroidered shararas and kurtas built to move with the music.",
    image: "/brand/cat-kurta.jpg",
    pose: "/brand/cat-dress.jpg",
    accent: "#5e3b1f",
  },
];

export const BEFORE_AFTER = {
  eyebrow: "Concept Sari · Pleated",
  title: "Before & After",
  copy: "One construction, two finishes. Drag to compare the silver and the noir.",
  beforeLabel: "Cocktail Concept Sari · Silver",
  afterLabel: "Cocktail Concept Sari · Black",
  beforeImage: u("1572804013427-4d7ca7268217", 1600),
  afterImage: u("1566174053879-31528523f8ae", 1600),
};

export const STORE_HERO = {
  title: "Our Store",
  image: u("1555529902-5261145633bf", 1800),
  address: "Kiit Road, Patia, Bhubaneswar",
  region: "Odisha — 751024, India",
  hours: "Monday — Sunday",
  timings: "Timings : 11:00 AM – 9:00 PM",
};

export const FOOTER_LINKS = {
  useful: [
    { label: "Shipping Policy", to: "/policy/shipping" },
    { label: "Exchange Policy", to: "/policy/exchange" },
    { label: "Privacy Policy", to: "/policy/privacy" },
    { label: "Terms Of Services", to: "/policy/terms" },
    { label: "Blogs", to: "/blog" },
    { label: "FAQ's", to: "/faq" },
  ],
  contact: {
    phone: "+91 97766 01320",
    email: "customercare@vanhiam.com",
    office: [
      "Vanhiam",
      "M/S. SAISHAKTI AGENCIES",
      "4th Floor, Plot No - 332/1803/2028/2527",
      "Nandankanan Road, Chandrashekharpur,",
      "Bhubaneswar, Odisha, India",
      "Pincode - 751016",
      "GSTIN: 21AEJPH7797E1ZD",
    ],
  },
};

export const PRODUCTS = SEASONS_BEST.map((p, i) => ({
  ...p,
  slug: p.id,
  designer: ["Amit Aggarwal", "Tarun Tahiliani", "Gauri & Nainika", "Amrich", "Acquire"][i % 5],
  category: ["Co-Ords", "Saree", "Dress", "Saree", "Outerwear"][i % 5],
  description:
    "An heirloom-quality garment hand-finished in the Vanhiam atelier. Structured drape, hand-tucked pleats and a sculpted silhouette engineered for ceremonial wear.",
  fabric: "Hand-loomed silk · metallic warp · mother-of-pearl finishing",
  craft: "Each piece is cut and finished by a single artisan over 18–24 working days.",
  delivery: "Made-to-order. Ships in 3–4 weeks. Complimentary worldwide shipping.",
  gallery: [p.image, p.alt, "/brand/store-interior.jpg", "/brand/cat-dress.jpg"],
  sizes: ["XS", "S", "M", "L", "XL"],
}));

export const JOURNAL = [
  { slug: "the-language-of-drape", title: "The Language of Drape", date: "Feb 2026", image: "/brand/cat-saree.jpg", excerpt: "On the engineering of the pleated saree and the way fabric remembers." },
  { slug: "atelier-notes", title: "Notes from the Atelier", date: "Jan 2026", image: "/brand/store-interior.jpg", excerpt: "An afternoon with the master tailors of Bhubaneswar." },
  { slug: "spring-summer-2026", title: "Spring · Summer 2026", date: "Dec 2025", image: "/brand/cat-lehenga.jpg", excerpt: "A wardrobe for every ceremony — a quiet, considered season." },
];
