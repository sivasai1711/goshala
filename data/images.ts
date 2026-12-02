import type { ImageAsset } from "@/types";

/**
 * CENTRAL IMAGE REGISTRY
 * Every photograph on the site comes from here. Swap a `src` and the whole
 * site updates. Images are free-to-use Unsplash photos. `alt` text is written
 * for the context in which the image is used.
 */
const WARM_BLUR =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSIzMCI+PHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjMwIiBmaWxsPSIjRkZGOEVDIi8+PHJlY3QgeT0iMTgiIHdpZHRoPSI0MCIgaGVpZ2h0PSIxMiIgZmlsbD0iI0U4RTBEMCIvPjwvc3ZnPg==";

const unsplash = (id: string, width = 1600): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=82`;

const asset = (id: string, alt: string, width = 1600): ImageAsset => ({
  src: unsplash(id, width),
  alt,
  blurDataURL: WARM_BLUR,
});

export const images = {
  hero: asset(
    "1710757254069-7bf28adb62e6",
    "A gentle brown and white Indian cow standing among green trees at the goshala",
    2200,
  ),
  heroDetail: asset(
    "1673229266917-89abfa3ebc58",
    "A sacred Indian cow with curved horns and a calm expression",
    1200,
  ),
  about: asset(
    "1762070329830-0fb07d6937b8",
    "Two cows walking together on a quiet village road near the shelter",
    1800,
  ),
  aboutStory: asset(
    "1500595046743-cd271d694d30",
    "Cows grazing in an open green pasture",
    1600,
  ),
  rescue: asset(
    "1592174868460-904a3aaafb21",
    "A white cow standing in warm afternoon light after being rescued",
    1600,
  ),
  shelter: asset(
    "1570042225831-d98fa7577f1e",
    "A herd of cows resting together in a green field",
    1600,
  ),
  care: asset(
    "1673229266917-89abfa3ebc58",
    "A caretaker's view of a calm Indian cow in the shelter",
    1600,
  ),
  fodder: asset(
    "1464226184884-fa280b87c399",
    "Rows of green fodder growing in the goshala's fields",
    1600,
  ),
  farmer: asset(
    "1592982537447-7440770cbfc9",
    "A farmer walking through a green field at sunrise",
    1600,
  ),
  volunteers: asset(
    "1559027615-cd4628902d4a",
    "Volunteers working together at a community service project",
    1600,
  ),
  volunteersGroup: asset(
    "1582213782179-e0d53f98f2ca",
    "A group of smiling volunteers in matching t-shirts",
    1600,
  ),
  community: asset(
    "1469571486292-0ba58a3f068b",
    "A community gathering outdoors under warm evening light",
    1600,
  ),
  festival: asset(
    "1574269909862-7e1d70bb8078",
    "Clay diyas glowing warmly during an Indian festival",
    1600,
  ),
  festivalAlt: asset(
    "1603006905003-be475563bc59",
    "Incense smoke curling upward in soft temple light",
    1400,
  ),
  pasture: asset(
    "1500382017468-9049fed747ef",
    "A wide green pasture at golden hour",
    1800,
  ),
  field: asset(
    "1500076656116-558758c991c1",
    "Young green crops growing in neat rows",
    1600,
  ),
  garden: asset(
    "1416879595882-3373a0480b5b",
    "Hands potting a young plant in rich organic soil",
    1400,
  ),
  milk: asset(
    "1550583724-b2692b85b150",
    "Cows grazing on a small family farm",
    1600,
  ),
  ghee: asset(
    "1584305574647-0cc949a2bb9f",
    "A jar of golden ghee with a wooden spoon",
    1200,
  ),
  kitchen: asset(
    "1474979266404-7eaacbcd87c5",
    "A warm kitchen scene with jars of preserved food",
    1200,
  ),
  soap: asset(
    "1600857544200-b2f666a9a2ec",
    "Handmade natural soap bars stacked with dried flowers",
    1200,
  ),
  bottles: asset(
    "1608571423902-eed4a5ad8108",
    "Amber glass bottles of herbal wellness oil",
    1200,
  ),
  incense: asset(
    "1603006905003-be475563bc59",
    "Fragrant dhoop incense sticks resting in a brass holder",
    1200,
  ),
  diya: asset(
    "1574269909862-7e1d70bb8078",
    "A row of handmade clay diyas lit for evening prayer",
    1200,
  ),
  temple: asset(
    "1574269909862-7e1d70bb8078",
    "Warm lamps glowing at a small altar",
    1200,
  ),
  calves: asset(
    "1548550023-2bdb3c5beed7",
    "Two young calves resting close together in a straw bed",
    1400,
  ),
  cowPortrait: asset(
    "1527153857715-3908f2bae5e8",
    "Close portrait of a brown cow looking toward the camera",
    1400,
  ),
  cowField: asset(
    "1516467508483-a7212febe31a",
    "A cow standing peacefully in a broad green meadow",
    1600,
  ),
  cowBlueSky: asset(
    "1595664652035-0956d50e0311",
    "A brown cow under a wide blue sky",
    1400,
  ),
  cowForest: asset(
    "1710757254069-7bf28adb62e6",
    "An Indian cow framed by leafy green trees",
    1400,
  ),
  cowWhite: asset(
    "1592174868460-904a3aaafb21",
    "A white cow with soft eyes standing in a field",
    1400,
  ),
  cowSunset: asset(
    "1772223767076-c2bb2b1e8422",
    "Cows walking home on a dusty road at sunset",
    1800,
  ),
  cowDry: asset(
    "1760630101435-edfebd1f197c",
    "A single cow standing in a dry landscape",
    1400,
  ),
  crisis: asset(
    "1546445317-29f4545e9d53",
    "A cow resting in a sun-warmed meadow",
    1400,
  ),
  pastures: asset(
    "1516467508483-a7212febe31a",
    "Cattle grazing in a peaceful green pasture",
    1800,
  ),
  vet: asset(
    "1584553421349-3557471bed79",
    "A cow receiving attentive care from shelter staff",
    1600,
  ),
  indianFarmer: asset(
    "1592982537447-7440770cbfc9",
    "A farmer tending crops in rural India",
    1600,
  ),
  portraits: {
    meera: asset(
      "1494790108377-be9c29b29330",
      "Portrait of Meera Krishnan, founder of Gau Seva Goshala",
      800,
    ),
    arjun: asset(
      "1500648767791-00dcc994a43e",
      "Portrait of Arjun Reddy, trustee and veterinary advisor",
      800,
    ),
    ananya: asset(
      "1534528741775-53994a69daeb",
      "Portrait of Ananya Rao, head of shelter operations",
      800,
    ),
    vikram: asset(
      "1507003211169-0a1dd7228f2d",
      "Portrait of Vikram Singh, trustee",
      800,
    ),
    kavita: asset(
      "1573496359142-b8d87734a5a2",
      "Portrait of Kavita Menon, volunteer coordinator",
      800,
    ),
    rajesh: asset(
      "1519085360753-af0119f7cbe7",
      "Portrait of Dr Rajesh Iyer, consulting veterinarian",
      800,
    ),
    sunita: asset(
      "1580489944761-15a19d654956",
      "Portrait of Sunita Devi, goshala caretaker",
      800,
    ),
    anand: asset(
      "1506794778202-cad84cf45f1d",
      "Portrait of Anand Kulkarni, trustee",
      800,
    ),
    farhan: asset(
      "1560250097-0b93528c311a",
      "Portrait of Farhan Ali, CSR partnerships lead",
      800,
    ),
  },
  og: asset(
    "1710757254069-7bf28adb62e6",
    "A rescued Indian cow standing in the green grounds of Gau Seva Goshala",
    1200,
  ),
  qr: {
    src: "/images/upi-qr-placeholder.svg",
    alt: "Placeholder UPI QR code for donations to Gau Seva Goshala",
    blurDataURL: WARM_BLUR,
  },
  map: {
    src: "/images/map-placeholder.svg",
    alt: "Stylised placeholder map showing the location of Gau Seva Goshala near Shamshabad, Hyderabad",
    blurDataURL: WARM_BLUR,
  },
} as const;

export type Images = typeof images;