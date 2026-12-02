import { images } from "@/data/images";
import type { Product, ProductCategory } from "@/types";

export const products: Product[] = [
  {
    slug: "a2-gir-cow-ghee",
    name: "A2 Gir Cow Ghee",
    category: "Ghee & Dairy",
    tagline: "Slow-churned, hand-filtered, from our own Gir cows",
    description:
      "Made in small batches using the traditional bilona method, our ghee comes from the milk of cows who graze freely on the goshala's fodder fields. It is golden, deeply aromatic and made without preservatives. Every jar directly funds the care of retired and rescued cows.",
    price: 850,
    unit: "500 ml glass jar",
    image: {
      ...images.ghee,
      alt: "A glass jar of golden A2 Gir cow ghee made at the goshala",
    },
    benefits: [
      "Traditional bilona method",
      "No preservatives or colour",
      "Made from free-grazing Gir cow milk",
      "Reusable glass packaging",
    ],
    ingredients: "100% pure cow ghee from milk of Gir cows at the goshala.",
    usage: "Use for tempering, on rotis, or in traditional preparation. Store in a cool, dry place.",
    badge: "Bestseller",
  },
  {
    slug: "cow-dung-dhoop",
    name: "Cow Dung Dhoop Sticks",
    category: "Dhoop & Incense",
    tagline: "Hand-rolled dhoop with a grounding, earthy stillness",
    description:
      "Our dhoop is hand-rolled by women from nearby villages using dried cow dung, natural gums and a gentle blend of sandalwood and sacred herbs. It burns slowly without charcoal, releasing a warm, grounding fragrance for prayer and quiet evenings.",
    price: 220,
    unit: "20 sticks",
    image: {
      ...images.incense,
      alt: "Hand-rolled cow dung dhoop sticks with a gentle curl of smoke",
    },
    benefits: [
      "Handmade by local women's collective",
      "Charcoal-free, slow-burning",
      "Natural sandalwood fragrance",
      "Packaging made from recycled paper",
    ],
    ingredients: "Dried cow dung, sandalwood powder, natural gum, camphor (trace), herbs.",
    usage: "Light one end, place in a heatproof holder, and let it glow. Never leave burning dhoop unattended.",
  },
  {
    slug: "cow-dung-diyas",
    name: "Hand-pressed Cow Dung Diyas",
    category: "Diyas & Puja",
    tagline: "A small lamp that returns to the earth",
    description:
      "Each diya is shaped by hand from cow dung and river clay, then sun-dried and finished with a cotton wick. They burn cleanly for the evening aarti and can be composted after use. A set of twelve, packed in a recycled kraft box.",
    price: 149,
    unit: "Pack of 12",
    image: {
      ...images.diya,
      alt: "A row of hand-pressed cow dung diyas lit for evening prayer",
    },
    benefits: [
      "Hand-pressed, sun-dried and compostable",
      "Supports women's livelihoods",
      "No plastic or glitter",
      "Ideal for Gopashtami, Diwali and daily puja",
    ],
    ingredients: "Cow dung, natural clay, cotton wick. Ghee or oil sold separately.",
    usage: "Place on a heatproof surface, add a little ghee or mustard oil and light the wick.",
    badge: "Festive favourite",
  },
  {
    slug: "gomutra-ark",
    name: "Gomutra Ark",
    category: "Wellness",
    tagline: "Traditionally distilled, carefully handled",
    description:
      "A traditional panchagavya preparation made in small batches under hygienic conditions. Our ark is distilled rather than raw, then bottled in amber glass. Traditionally used in Ayurvedic practice; not intended to diagnose, treat or cure any condition.",
    price: 180,
    unit: "200 ml amber bottle",
    image: {
      ...images.bottles,
      alt: "An amber bottle of Gomutra Ark prepared at the goshala",
    },
    benefits: [
      "Small-batch traditional distillation",
      "Hygienically bottled",
      "Amber glass protects the preparation",
      "Part of the panchagavya circular-economy programme",
    ],
    ingredients: "Distilled cow urine (gomutra), filtered water.",
    usage: "Use only under guidance from an Ayurvedic practitioner. Not for children or pregnant women. This is not a medicine.",
  },
  {
    slug: "vibhuti-bhasma",
    name: "Goshala Vibhuti",
    category: "Diyas & Puja",
    tagline: "Sacred ash prepared for daily prayer",
    description:
      "Vibhuti prepared in the traditional manner from the goshala's sacred fire, cooled, sieved and packed in a small brass-lidded jar. A simple, considered offering for daily puja, abhishekam or meditation.",
    price: 90,
    unit: "50 g glass jar",
    image: {
      ...images.temple,
      alt: "A small jar of sacred vibhuti beside a lit lamp",
    },
    benefits: [
      "Prepared on the goshala premises",
      "Fine-sieved and hygienically packed",
      "Reusable brass-lidded jar",
      "A portion supports the shelter's firewood",
    ],
    ingredients: "Sacred ash, filtered and sieved. No synthetic fragrance.",
    usage: "For personal prayer and traditional ritual use. Keep dry and closed.",
  },
  {
    slug: "gau-organic-manure",
    name: "Gau Organic Manure",
    category: "Soil & Farming",
    tagline: "Cured cow compost for living soil",
    description:
      "A slow-cured blend of cow dung, straw bedding and carbon-rich dry leaves from the goshala. It is sieved, matured for ninety days and packed in a breathable sack. The same compost that feeds our fodder fields can now feed your balcony or farm.",
    price: 299,
    unit: "5 kg sack",
    image: {
      ...images.garden,
      alt: "Rich organic cow manure being worked into garden soil by hand",
    },
    benefits: [
      "Ninety-day slow curing",
      "Improves soil structure and water retention",
      "No chemical additives",
      "Made from the shelter's own bedding cycle",
    ],
    ingredients: "Cow dung, straw bedding, leaf litter, natural soil microbes.",
    usage: "Mix with soil before planting or top-dress established plants. Keep dry until use.",
  },
  {
    slug: "cow-milk-soap",
    name: "Cow Milk & Neem Soap",
    category: "Personal Care",
    tagline: "Cold-process soap with milk and neem",
    description:
      "A gentle cold-process bar made with fresh cow milk, neem powder and coconut oil. Cured for six weeks and cut by hand. The milk comes from cows on our goshala; the neem grows along the western boundary.",
    price: 180,
    unit: "100 g bar",
    image: {
      ...images.soap,
      alt: "Handmade cow milk and neem soap bars stacked with dried flowers",
    },
    benefits: [
      "Cold-process, hand-cut bars",
      "No palm oil or synthetic fragrance",
      "Cured for six weeks",
      "Packaged in seed paper",
    ],
    ingredients: "Fresh cow milk, coconut oil, neem powder, lye (fully saponified), essential oil.",
    usage: "Keep on a draining soap dish between uses. For external use only; patch-test first.",
  },
];

export const productCategories: Array<ProductCategory | "All"> = [
  "All",
  "Ghee & Dairy",
  "Dhoop & Incense",
  "Diyas & Puja",
  "Wellness",
  "Soil & Farming",
  "Personal Care",
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}