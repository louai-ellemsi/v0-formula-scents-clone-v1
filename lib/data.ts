import type { Product, Bundle, Collection, Review } from "./types";

export const products: Product[] = [
  {
    id: "1",
    slug: "carbon-ice",
    name: "Carbon Ice",
    description:
      "A crisp, invigorating blend that captures the essence of a mountain breeze. Cool mint meets subtle eucalyptus for a refreshing drive every time.",
    price: 15.49,
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
    ],
    category: "nitroscent",
    collection: "Nitroscent Collection",
    rating: 4.9,
    reviewCount: 156,
    inStock: true,
    tags: ["best-seller", "fresh", "cool"],
    scentNotes: {
      top: ["Mint", "Eucalyptus"],
      middle: ["Sea Salt", "Ozone"],
      base: ["White Musk", "Cedarwood"],
    },
  },
  {
    id: "2",
    slug: "formula-savage",
    name: "Formula Savage",
    description:
      "Inspired by Dior Sauvage. A raw, magnetic blend of bergamot and pepper with warm amber undertones. Bold, sophisticated, unforgettable.",
    price: 18.75,
    images: [
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80",
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&q=80",
    ],
    category: "inspired",
    collection: "Inspired Collection",
    inspiredBy: "Dior Sauvage",
    rating: 4.8,
    reviewCount: 243,
    inStock: true,
    tags: ["best-seller", "masculine", "bold"],
    scentNotes: {
      top: ["Bergamot", "Pepper"],
      middle: ["Lavender", "Geranium"],
      base: ["Amber", "Vanilla", "Cedarwood"],
    },
  },
  {
    id: "3",
    slug: "formula-creed",
    name: "Formula Creed",
    description:
      "Inspired by Creed Aventus. A legendary scent of pineapple, birch, and musk that exudes confidence and success.",
    price: 18.75,
    images: [
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80",
      "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=800&q=80",
    ],
    category: "inspired",
    collection: "Inspired Collection",
    inspiredBy: "Creed Aventus",
    rating: 4.9,
    reviewCount: 312,
    inStock: true,
    tags: ["best-seller", "luxury", "iconic"],
    scentNotes: {
      top: ["Pineapple", "Bergamot", "Apple"],
      middle: ["Birch", "Jasmine", "Patchouli"],
      base: ["Musk", "Oak Moss", "Vanilla"],
    },
  },
  {
    id: "4",
    slug: "garden-of-eden",
    name: "Garden of Eden",
    description:
      "A lush, botanical paradise in your car. Fresh florals meet green notes for a serene, nature-inspired journey.",
    price: 16.49,
    images: [
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=800&q=80",
      "https://images.unsplash.com/photo-1601295863411-14f8e0e1a5a3?w=800&q=80",
    ],
    category: "synthetic",
    collection: "Synthetic+ Series",
    rating: 4.7,
    reviewCount: 89,
    inStock: true,
    tags: ["fresh", "floral", "green"],
    scentNotes: {
      top: ["Green Apple", "Bergamot"],
      middle: ["Rose", "Jasmine", "Lily"],
      base: ["White Musk", "Sandalwood"],
    },
  },
  {
    id: "5",
    slug: "formula-million",
    name: "Formula Million",
    description:
      "Inspired by Paco Rabanne 1 Million. A daring, spicy-leather scent with notes of blood mandarin, rose, and amber.",
    price: 18.75,
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80",
      "https://images.unsplash.com/photo-1595535873420-a599195b3f4a?w=800&q=80",
    ],
    category: "inspired",
    collection: "Inspired Collection",
    inspiredBy: "Paco Rabanne 1 Million",
    rating: 4.6,
    reviewCount: 178,
    inStock: true,
    tags: ["spicy", "bold", "masculine"],
    scentNotes: {
      top: ["Blood Mandarin", "Mint"],
      middle: ["Rose", "Cinnamon"],
      base: ["Leather", "Amber", "White Wood"],
    },
  },
  {
    id: "6",
    slug: "formula-bleu",
    name: "Formula Bleu",
    description:
      "Inspired by Bleu de Chanel. An aromatic-woody fragrance with citrus top notes and a base of sandalwood and cedar.",
    price: 18.75,
    images: [
      "https://images.unsplash.com/photo-1590156206657-aec9c3a0829e?w=800&q=80",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
    ],
    category: "inspired",
    collection: "Inspired Collection",
    inspiredBy: "Bleu de Chanel",
    rating: 4.8,
    reviewCount: 201,
    inStock: true,
    tags: ["fresh", "woody", "sophisticated"],
    scentNotes: {
      top: ["Grapefruit", "Lemon", "Mint"],
      middle: ["Ginger", "Nutmeg", "Jasmine"],
      base: ["Sandalwood", "Cedar", "Incense"],
    },
  },
  {
    id: "7",
    slug: "morning-wood",
    name: "Morning Wood",
    description:
      "A warm, woody awakening for your senses. Cedarwood and sandalwood create the perfect start to any drive.",
    price: 15.49,
    images: [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80",
      "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=800&q=80",
    ],
    category: "nitroscent",
    collection: "Nitroscent Collection",
    rating: 4.7,
    reviewCount: 134,
    inStock: true,
    tags: ["woody", "warm", "masculine"],
    scentNotes: {
      top: ["Bergamot", "Cardamom"],
      middle: ["Cedarwood", "Sandalwood"],
      base: ["Amber", "Musk", "Vanilla"],
    },
  },
  {
    id: "8",
    slug: "berry-noir",
    name: "Berry Noir",
    description:
      "A mysterious blend of dark berries and subtle spice. Elegant and captivating for those who dare to be different.",
    price: 16.49,
    images: [
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&q=80",
    ],
    category: "synthetic",
    collection: "Synthetic+ Series",
    rating: 4.5,
    reviewCount: 67,
    inStock: true,
    tags: ["fruity", "dark", "mysterious"],
    scentNotes: {
      top: ["Blackberry", "Raspberry"],
      middle: ["Black Currant", "Violet"],
      base: ["Musk", "Patchouli", "Vanilla"],
    },
  },
  {
    id: "9",
    slug: "formula-oud",
    name: "Formula Oud",
    description:
      "Inspired by Tom Ford Oud Wood. A rare, luxurious blend featuring exotic oud, rosewood, and cardamom.",
    price: 19.99,
    images: [
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
    ],
    category: "luxury",
    collection: "Luxury Collection",
    inspiredBy: "Tom Ford Oud Wood",
    rating: 4.9,
    reviewCount: 156,
    inStock: true,
    tags: ["luxury", "exotic", "rare"],
    scentNotes: {
      top: ["Rosewood", "Cardamom"],
      middle: ["Oud", "Sandalwood"],
      base: ["Amber", "Tonka Bean", "Vanilla"],
    },
  },
  {
    id: "10",
    slug: "midnight-drift",
    name: "Midnight Drift",
    description:
      "For the night owls and late-night cruisers. Dark, mysterious notes of black pepper and vetiver.",
    price: 15.49,
    images: [
      "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&q=80",
      "https://images.unsplash.com/photo-1595535873420-a599195b3f4a?w=800&q=80",
    ],
    category: "nitroscent",
    collection: "Nitroscent Collection",
    rating: 4.6,
    reviewCount: 98,
    inStock: true,
    tags: ["dark", "masculine", "night"],
    scentNotes: {
      top: ["Black Pepper", "Bergamot"],
      middle: ["Vetiver", "Geranium"],
      base: ["Leather", "Musk", "Amber"],
    },
  },
  {
    id: "11",
    slug: "formula-noir",
    name: "Formula Noir",
    description:
      "Inspired by Tom Ford Noir. A sophisticated oriental spicy fragrance with Italian bergamot and black pepper.",
    price: 19.99,
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
    ],
    category: "luxury",
    collection: "Luxury Collection",
    inspiredBy: "Tom Ford Noir",
    rating: 4.8,
    reviewCount: 123,
    inStock: true,
    tags: ["luxury", "spicy", "oriental"],
    scentNotes: {
      top: ["Italian Bergamot", "Black Pepper", "Violet Leaf"],
      middle: ["Black Violet", "Nutmeg", "Rose"],
      base: ["Amber", "Vetiver", "Oud"],
    },
  },
  {
    id: "12",
    slug: "ocean-breeze",
    name: "Ocean Breeze",
    description:
      "Transport yourself to coastal drives. Fresh marine notes with a hint of citrus and driftwood.",
    price: 15.49,
    images: [
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80",
      "https://images.unsplash.com/photo-1590156206657-aec9c3a0829e?w=800&q=80",
    ],
    category: "nitroscent",
    collection: "Nitroscent Collection",
    rating: 4.5,
    reviewCount: 76,
    inStock: true,
    tags: ["fresh", "aquatic", "clean"],
    scentNotes: {
      top: ["Sea Salt", "Lemon", "Bergamot"],
      middle: ["Marine Accord", "Lavender"],
      base: ["Driftwood", "White Musk", "Amber"],
    },
  },
  {
    id: "13",
    slug: "formula-tobacco",
    name: "Formula Tobacco",
    description:
      "Inspired by Tom Ford Tobacco Vanille. A warm, spicy blend of tobacco leaf, vanilla, and cocoa.",
    price: 19.99,
    images: [
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80",
    ],
    category: "luxury",
    collection: "Luxury Collection",
    inspiredBy: "Tom Ford Tobacco Vanille",
    rating: 4.9,
    reviewCount: 189,
    inStock: true,
    tags: ["luxury", "warm", "sweet"],
    scentNotes: {
      top: ["Tobacco Leaf", "Spicy Notes"],
      middle: ["Vanilla", "Cacao"],
      base: ["Dried Fruits", "Tonka Bean", "Wood"],
    },
  },
  {
    id: "14",
    slug: "citrus-rush",
    name: "Citrus Rush",
    description:
      "An energizing burst of citrus to kickstart your day. Zesty lemon, orange, and grapefruit.",
    price: 14.99,
    images: [
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=800&q=80",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80",
    ],
    category: "synthetic",
    collection: "Synthetic+ Series",
    rating: 4.4,
    reviewCount: 54,
    inStock: true,
    tags: ["fresh", "citrus", "energizing"],
    scentNotes: {
      top: ["Lemon", "Orange", "Grapefruit"],
      middle: ["Neroli", "Petitgrain"],
      base: ["White Musk", "Cedar"],
    },
  },
  {
    id: "15",
    slug: "formula-invictus",
    name: "Formula Invictus",
    description:
      "Inspired by Paco Rabanne Invictus. A fresh, powerful scent of marine accord and grapefruit.",
    price: 18.75,
    images: [
      "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&q=80",
      "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=800&q=80",
    ],
    category: "inspired",
    collection: "Inspired Collection",
    inspiredBy: "Paco Rabanne Invictus",
    rating: 4.7,
    reviewCount: 167,
    inStock: true,
    tags: ["fresh", "aquatic", "powerful"],
    scentNotes: {
      top: ["Grapefruit", "Marine Accord"],
      middle: ["Bay Leaf", "Jasmine"],
      base: ["Guaiac Wood", "Patchouli", "Amber"],
    },
  },
  {
    id: "16",
    slug: "vanilla-dream",
    name: "Vanilla Dream",
    description:
      "A sweet, comforting embrace of Madagascar vanilla and warm amber. Perfect for relaxing drives.",
    price: 15.49,
    images: [
      "https://images.unsplash.com/photo-1601295863411-14f8e0e1a5a3?w=800&q=80",
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&q=80",
    ],
    category: "synthetic",
    collection: "Synthetic+ Series",
    rating: 4.6,
    reviewCount: 112,
    inStock: true,
    tags: ["sweet", "warm", "comforting"],
    scentNotes: {
      top: ["Vanilla", "Almond"],
      middle: ["Caramel", "Cinnamon"],
      base: ["Amber", "Sandalwood", "Musk"],
    },
  },
  {
    id: "17",
    slug: "formula-acqua",
    name: "Formula Acqua",
    description:
      "Inspired by Acqua di Gio. Fresh, aquatic notes of calabrian bergamot and neroli.",
    price: 18.75,
    images: [
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80",
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&q=80",
    ],
    category: "inspired",
    collection: "Inspired Collection",
    inspiredBy: "Acqua di Gio",
    rating: 4.8,
    reviewCount: 234,
    inStock: true,
    tags: ["fresh", "aquatic", "classic"],
    scentNotes: {
      top: ["Bergamot", "Neroli", "Green Tangerine"],
      middle: ["Marine Accord", "Jasmine", "Rosemary"],
      base: ["White Musk", "Cedar", "Amber"],
    },
  },
  {
    id: "18",
    slug: "leather-luxe",
    name: "Leather Luxe",
    description:
      "The smell of a new car interior. Premium leather meets subtle oud for a truly luxurious experience.",
    price: 17.99,
    images: [
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80",
    ],
    category: "luxury",
    collection: "Luxury Collection",
    rating: 4.7,
    reviewCount: 98,
    inStock: true,
    tags: ["leather", "luxury", "masculine"],
    scentNotes: {
      top: ["Saffron", "Juniper"],
      middle: ["Leather", "Iris"],
      base: ["Oud", "Sandalwood", "Amber"],
    },
  },
  {
    id: "19",
    slug: "fresh-linen",
    name: "Fresh Linen",
    description:
      "Clean, crisp, and inviting. Like freshly washed sheets on a sunny day.",
    price: 14.99,
    images: [
      "https://images.unsplash.com/photo-1595535873420-a599195b3f4a?w=800&q=80",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
    ],
    category: "synthetic",
    collection: "Synthetic+ Series",
    rating: 4.5,
    reviewCount: 87,
    inStock: true,
    tags: ["clean", "fresh", "light"],
    scentNotes: {
      top: ["Ozone", "Green Notes"],
      middle: ["Lily", "Cotton Flower"],
      base: ["White Musk", "Cedar", "Sandalwood"],
    },
  },
  {
    id: "20",
    slug: "formula-spice",
    name: "Formula Spice",
    description:
      "Inspired by Spicebomb. An explosive spicy-fresh scent with chili pepper, tobacco, and leather.",
    price: 18.75,
    images: [
      "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&q=80",
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
    ],
    category: "inspired",
    collection: "Inspired Collection",
    inspiredBy: "Viktor & Rolf Spicebomb",
    rating: 4.6,
    reviewCount: 145,
    inStock: true,
    tags: ["spicy", "bold", "explosive"],
    scentNotes: {
      top: ["Chili Pepper", "Bergamot", "Grapefruit"],
      middle: ["Cinnamon", "Saffron"],
      base: ["Tobacco", "Leather", "Vetiver"],
    },
  },
];

export const bundles: Bundle[] = [
  {
    id: "b1",
    slug: "nitroscent-bundle",
    name: "Nitroscent Bundle",
    description:
      "Our complete Nitroscent collection. 4 signature scents for the ultimate driving experience.",
    price: 58.0,
    originalPrice: 77.5,
    products: ["1", "7", "10", "12"],
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
    savings: 19.5,
  },
  {
    id: "b2",
    slug: "inspired-bundle",
    name: "Inspired Bundle",
    description:
      "Experience our full Inspired collection. 5 designer-inspired scents at an unbeatable price.",
    price: 84.5,
    originalPrice: 112.5,
    products: ["2", "3", "5", "6", "15"],
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80",
    savings: 28.0,
  },
  {
    id: "b3",
    slug: "luxury-bundle",
    name: "Luxury Bundle",
    description:
      "Indulge in luxury. 4 premium scents from our exclusive Luxury Collection.",
    price: 75.0,
    originalPrice: 100.0,
    products: ["9", "11", "13", "18"],
    image:
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80",
    savings: 25.0,
  },
  {
    id: "b4",
    slug: "the-formula-bundle",
    name: "The Formula Bundle",
    description:
      "The ultimate collection. All 20 Formula Scents products at a massive discount.",
    price: 180.0,
    originalPrice: 270.0,
    products: products.map((p) => p.id),
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80",
    savings: 90.0,
  },
];

export const collections: Collection[] = [
  {
    id: "c1",
    slug: "luxury-collection",
    name: "Luxury Collection",
    description:
      "Step into the lap of luxury with our thoughtfully chosen lineup, crafted for those who appreciate the finer things in life.",
    image:
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80",
    productCount: 5,
  },
  {
    id: "c2",
    slug: "inspired-collection",
    name: "Inspired Collection",
    description:
      "Introducing the Inspired Collection from Formula Scents – a premium line of car air fresheners inspired by the world's most iconic designer fragrances.",
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80",
    productCount: 8,
  },
  {
    id: "c3",
    slug: "synthetic-series",
    name: "Synthetic+ Series",
    description:
      "This isn't just a collection—it's a statement. The Synthetic+ Series was built for those who want something unique.",
    image:
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=800&q=80",
    productCount: 6,
  },
  {
    id: "c4",
    slug: "nitroscent-collection",
    name: "Nitroscent Collection",
    description:
      "For those who live life in the fast lane, the Nitroscent collection delivers bold, unforgettable scents.",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
    productCount: 4,
  },
  {
    id: "c5",
    slug: "formula-bundles",
    name: "Formula Bundles",
    description:
      "A range of discounted bundles around our top rated collections.",
    image:
      "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=800&q=80",
    productCount: 4,
  },
];

export const reviews: Review[] = [
  {
    id: "r1",
    author: "Sarah",
    rating: 5,
    content:
      "smells good and lasts a good amount of time before having to add more",
    productName: "Carbon Ice",
    productSlug: "carbon-ice",
    date: "2025-08-29",
    verified: true,
  },
  {
    id: "r2",
    author: "Tony",
    rating: 5,
    content: "I like it smell exactly cologne",
    productName: "Formula Million",
    productSlug: "formula-million",
    date: "2025-08-31",
    verified: true,
  },
  {
    id: "r3",
    author: "Anonymous",
    rating: 5,
    content:
      "I wanted to try something other then the trees. I saw these and figured why not give them a try. Best decision I made. Every time I get in my car, it smells amazing! I will definitely be buying more!!",
    productName: "Formula Savage",
    productSlug: "formula-savage",
    date: "2025-09-02",
    verified: true,
  },
  {
    id: "r4",
    author: "Anonymous",
    rating: 5,
    content: "Great scent, good price, and is not overbearing.",
    productName: "Garden of Eden",
    productSlug: "garden-of-eden",
    date: "2025-08-29",
    verified: true,
  },
  {
    id: "r5",
    author: "Malachi",
    rating: 5,
    content: "Smells amazing",
    productName: "Carbon Ice",
    productSlug: "carbon-ice",
    date: "2025-08-28",
    verified: true,
  },
  {
    id: "r6",
    author: "Angel",
    rating: 5,
    content: "Love it! Will buy again!",
    productName: "Formula Bleu",
    productSlug: "formula-bleu",
    date: "2025-08-28",
    verified: true,
  },
  {
    id: "r7",
    author: "Mike",
    rating: 5,
    content:
      "This is hands down the best car freshener I have ever used. The scent lasts for weeks!",
    productName: "Formula Creed",
    productSlug: "formula-creed",
    date: "2025-08-25",
    verified: true,
  },
  {
    id: "r8",
    author: "Jessica",
    rating: 4,
    content: "Really nice scent, my car smells like a luxury boutique now.",
    productName: "Formula Oud",
    productSlug: "formula-oud",
    date: "2025-08-22",
    verified: true,
  },
];

export const faqItems = [
  {
    question: "How long does each scent last?",
    answer:
      "Each Formula Scents air freshener typically lasts 4-6 weeks depending on usage and climate conditions. You can control the intensity by adjusting the vent opening.",
  },
  {
    question: "Are these safe for my car interior?",
    answer:
      "Absolutely! Our products are designed specifically for automotive use. They won't damage dashboards, leather, or any interior surfaces when used as directed.",
  },
  {
    question: "How do I use the refill kits?",
    answer:
      "Simply open the cap of your existing Formula Scents bottle and add the refill oil. Each refill kit extends the life of your scent by another 4-6 weeks.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes! We ship worldwide. International shipping rates and delivery times vary by location. Free shipping is available on US orders over $30.",
  },
  {
    question: "What makes Formula Scents different from other air fresheners?",
    answer:
      "We use premium fragrance oils inspired by luxury designer scents. Our products are stronger, longer-lasting, and more sophisticated than typical car fresheners.",
  },
  {
    question: "Can I return or exchange products?",
    answer:
      "We offer a 30-day satisfaction guarantee. If you're not happy with your purchase, contact us for a full refund or exchange.",
  },
];

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCollection(collection: string): Product[] {
  return products.filter(
    (p) => p.collection.toLowerCase() === collection.toLowerCase()
  );
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.tags.includes("best-seller"));
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowercaseQuery) ||
      p.description.toLowerCase().includes(lowercaseQuery) ||
      p.tags.some((t) => t.toLowerCase().includes(lowercaseQuery)) ||
      (p.inspiredBy && p.inspiredBy.toLowerCase().includes(lowercaseQuery))
  );
}

export function getRelatedProducts(
  productId: string,
  limit: number = 4
): Product[] {
  const product = products.find((p) => p.id === productId);
  if (!product) return [];

  return products
    .filter(
      (p) =>
        p.id !== productId &&
        (p.category === product.category ||
          p.collection === product.collection)
    )
    .slice(0, limit);
}
