import { images } from "@/data/images";
import type { AgeGroup, Cow, CowHealthStatus } from "@/types";

export const cows: Cow[] = [
  {
    slug: "nandini",
    name: "Nandini",
    breed: "Gir",
    ageYears: 7,
    ageLabel: "7 years",
    ageGroup: "Adult",
    gender: "Cow",
    healthStatus: "Healthy",
    adoptionStatus: "Available",
    monthlyCareCost: 3200,
    rescuedOn: "2021-08-12",
    story:
      "Nandini came to us from a small city dairy after she could no longer calve. She arrived thin, frightened of hands and unwilling to leave the corner of her pen. For three weeks, our caretakers simply sat nearby with fresh green fodder and quiet conversation. The morning she took a chapatti from Sunita's palm, everyone at the goshala breathed a little easier. Today Nandini is the calm centre of the herd. She stands beside new calves during their first health check and seems to know, before we do, which of them is scared.",
    personality: "Motherly, patient, deeply fond of jaggery and forehead scratches.",
    healthNotes: [
      "Fully vaccinated and dewormed on schedule",
      "Mild age-related stiffness in the left hind leg, managed with oil massage",
      "Monthly veterinary check; normal rumination and appetite",
    ],
    images: [
      {
        ...images.cowForest,
        alt: "Nandini, a brown Indian cow, standing in the shade of green trees",
      },
      {
        ...images.cowPortrait,
        alt: "Close-up of Nandini's gentle brown face",
      },
      {
        ...images.pasture,
        alt: "The pasture where Nandini spends her mornings",
      },
    ],
    featured: true,
  },
  {
    slug: "kamadhenu",
    name: "Kamadhenu",
    breed: "Sahiwal",
    ageYears: 11,
    ageLabel: "11 years",
    ageGroup: "Senior",
    gender: "Cow",
    healthStatus: "Under care",
    adoptionStatus: "Available",
    monthlyCareCost: 4200,
    rescuedOn: "2020-06-03",
    story:
      "Kamadhenu was found during the first lockdown, tethered near an empty market with no water and a rope burn around her neck. She was elderly then, and we knew she would never be sold again. Her joints ache in the monsoon, so her bedding is changed twice a day and her feed is softened into a warm mash. She has a way of leaning her head against your shoulder that makes volunteers forget what they came to do. Her sponsors receive a short note from the barn every month, written by whoever brushed her that morning.",
    personality: "Gentle, affectionate and particular about her evening mash.",
    healthNotes: [
      "Osteoarthritis in both knees — anti-inflammatory protocol under veterinary supervision",
      "Soft mash and split feeding to support digestion",
      "Daily joint massage and deep, dry bedding",
    ],
    images: [
      {
        ...images.cowBlueSky,
        alt: "Kamadhenu, an older brown Sahiwal cow, in the open shelter yard",
      },
      {
        ...images.care,
        alt: "Kamadhenu resting comfortably on fresh bedding",
      },
      {
        ...images.cowField,
        alt: "The green meadow beside Kamadhenu's shelter",
      },
    ],
    featured: true,
  },
  {
    slug: "chinni",
    name: "Chinni",
    breed: "Gir",
    ageYears: 0.8,
    ageLabel: "10 months",
    ageGroup: "Calf",
    gender: "Calf",
    healthStatus: "Healthy",
    adoptionStatus: "Available",
    monthlyCareCost: 1800,
    rescuedOn: "2026-02-21",
    story:
      "Chinni was born in a roadside heap of dry grass, a few hundred metres from our gate. Her mother, a working cow from the nearby colony, had been moved on before we reached them. Chinni was barely two days old and still unsteady. For six weeks she shared a pen with our night caretaker, waking for warm milk four times a day. She now spends her mornings chasing the donated football she has claimed as her own, and her afternoons asleep under Nandini's neck. She is small, loud and completely convinced that she runs the shelter.",
    personality: "Mischievous, fearless in daylight and deeply cuddly at dusk.",
    healthNotes: [
      "Colostrum substitute and gradual calf-starter weaning completed",
      "Growing well on weight-for-age chart",
      "First hoof trim completed; next vaccination due in spring",
    ],
    images: [
      {
        ...images.calves,
        alt: "Chinni the calf, young and resting on a bed of straw",
      },
      {
        ...images.cowSunset,
        alt: "The village road where Chinni was found",
      },
      {
        ...images.cowForest,
        alt: "Chinni exploring the green edge of the shelter grounds",
      },
    ],
    featured: true,
  },
  {
    slug: "gauri",
    name: "Gauri",
    breed: "Tharparkar",
    ageYears: 9,
    ageLabel: "9 years",
    ageGroup: "Adult",
    gender: "Cow",
    healthStatus: "Healthy",
    adoptionStatus: "Sponsored",
    monthlyCareCost: 3200,
    rescuedOn: "2019-11-14",
    story:
      "Gauri's owner, a widow in her seventies, asked us to take her when she could no longer afford the fodder. What was meant to be a temporary arrangement became permanent after the old woman passed away a year later. Gauri is a quiet, watchful cow who likes routine. She walks the same perimeter of the shelter every morning, stops at the feeding trough and waits for the first bucket of green grass. She has been sponsored by a family in Dubai since 2022, who visit her once a year and bring photographs from the children.",
    personality: "Quiet, ritual-loving and incredibly steady with strangers.",
    healthNotes: [
      "Routine care only — no chronic conditions",
      "Cow comfort checks twice daily",
      "Annual dental and teat examination",
    ],
    images: [
      {
        ...images.cowField,
        alt: "Gauri, a pale Tharparkar cow, in a sunny green field",
      },
      {
        ...images.pasture,
        alt: "The perimeter path Gauri walks every morning",
      },
      {
        ...images.shelter,
        alt: "Gauri resting with the wider herd",
      },
    ],
    featured: false,
  },
  {
    slug: "shyama",
    name: "Shyama",
    breed: "Kankrej",
    ageYears: 6,
    ageLabel: "6 years",
    ageGroup: "Young",
    gender: "Cow",
    healthStatus: "Recovering",
    adoptionStatus: "Available",
    monthlyCareCost: 3800,
    rescuedOn: "2026-09-09",
    story:
      "Shyama arrived after a road accident with a deep wound on her left flank and a fear of moving vehicles that made her refuse to walk. Our team treated the wound for eleven weeks and rebuilt her confidence in the small training yard, one gentle step at a time. This is the most expensive kind of rescue: not the dramatic arrival, but the long, unglamorous middle. She is now walking again and has begun to sniff at the gate when the evening herd goes out. She still startles at the sound of a horn, but less each week.",
    personality: "Curious under her caution; loves neem leaves and gentle brushing.",
    healthNotes: [
      "Wound healed; sutures removed. Scar monitored weekly",
      "Physiotherapy walking plan, five days a week",
      "Mild anaemia recovering under prescribed nutrition plan",
    ],
    images: [
      {
        ...images.rescue,
        alt: "Shyama the white cow recovering in a calm shelter yard",
      },
      {
        ...images.vet,
        alt: "A caretaker checking Shyama's recovery progress",
      },
      {
        ...images.cowDry,
        alt: "Shyama taking a short walk near the shelter",
      },
    ],
    featured: false,
  },
  {
    slug: "bhola",
    name: "Bhola",
    breed: "Kankrej",
    ageYears: 8,
    ageLabel: "8 years",
    ageGroup: "Adult",
    gender: "Bull",
    healthStatus: "Healthy",
    adoptionStatus: "Available",
    monthlyCareCost: 3600,
    rescuedOn: "2018-03-11",
    story:
      "Bhola is a retired bull cart animal who was left at our gate on a summer afternoon with a handwritten note: “Please keep him safe.” He is enormous, mild and slightly vain about being brushed. Because he was handled for work, he carries old pressure marks on his shoulders, and our team uses a padded harness whenever he needs to be led. Bhola has the run of the eastern yard in the mornings, where he supervises the younger calves from a respectful distance. He has never missed a meal or an opinion.",
    personality: "Dignified, food-motivated and the undisputed morning supervisor.",
    healthNotes: [
      "Old yoke pressure points monitored and padded",
      "Hooves trimmed every eight weeks",
      "No active medical concerns",
    ],
    images: [
      {
        ...images.cowPortrait,
        alt: "Bhola the Kankrej bull in the eastern shelter yard",
      },
      {
        ...images.cowSunset,
        alt: "The lane where Bhola arrived at the goshala",
      },
      {
        ...images.fodder,
        alt: "Green fodder grown for Bhola and the herd",
      },
    ],
    featured: false,
  },
  {
    slug: "lakshmi",
    name: "Lakshmi",
    breed: "Gir",
    ageYears: 4,
    ageLabel: "4 years",
    ageGroup: "Young",
    gender: "Cow",
    healthStatus: "Healthy",
    adoptionStatus: "Available",
    monthlyCareCost: 3000,
    rescuedOn: "2024-12-05",
    story:
      "Lakshmi is our youngest adult cow and the one most likely to steal a visitor's dupatta. She was rescued as a yearling from a dairy that kept her permanently tied in a concrete stall. The first time we led her into the grazing enclosure, she did not know what the grass was for. She now has a favourite corner under the tamarind tree and a habit of following the volunteers who carry the mineral lick. She is proof that a cow does not forget how to be curious — she just needs the room to remember.",
    personality: "Bold, playful and convinced every visitor has been sent for her.",
    healthNotes: [
      "Healthy young adult; regular vaccination schedule",
      "Mineral supplement and clean water available at all times",
      "Enrichment: daily grazing time with the herd",
    ],
    images: [
      {
        ...images.hero,
        alt: "Lakshmi exploring the green edge of the pasture",
      },
      {
        ...images.cowForest,
        alt: "Lakshmi grazing beneath the tamarind tree",
      },
      {
        ...images.festival,
        alt: "An evening lamp at the goshala where Lakshmi's donors first met her",
      },
    ],
    featured: false,
  },
  {
    slug: "surabhi",
    name: "Surabhi",
    breed: "Red Sindhi",
    ageYears: 13,
    ageLabel: "13 years",
    ageGroup: "Senior",
    gender: "Cow",
    healthStatus: "Special needs",
    adoptionStatus: "Available",
    monthlyCareCost: 4500,
    rescuedOn: "2017-01-19",
    story:
      "Surabhi is our oldest resident and a founding member of the herd. She came from a neighbour who was moving away and could not take her. Over the years she has become partially blind and prefers not to be walked in the dark. She knows her pen by touch, her feed by smell and the sound of our night caretaker's bicycle by heart. The veterinary team reviews her quality of life every month. She spends most sunny afternoons near the east wall and refuses, with great dignity, to move for anyone except Sunita.",
    personality: "Grand, particular and quietly devoted to her morning routine.",
    healthNotes: [
      "Progressive vision loss — stable, adapted enclosure",
      "Senior nutrition and joint supplement plan",
      "Monthly quality-of-life review with consulting veterinarian",
    ],
    images: [
      {
        ...images.cowWhite,
        alt: "Surabhi, the herd's oldest cow, in her familiar east-wall corner",
      },
      {
        ...images.care,
        alt: "Sunita caring for Surabhi in the senior cow pen",
      },
      {
        ...images.calves,
        alt: "Straw bedding prepared for the shelter's senior cows",
      },
    ],
    featured: false,
  },
];

export const featuredCows = cows.filter((cow) => cow.featured);
export const ageGroups: AgeGroup[] = ["Calf", "Young", "Adult", "Senior"];
export const healthStatuses: CowHealthStatus[] = [
  "Healthy",
  "Under care",
  "Recovering",
  "Special needs",
];
export const cowBreeds: string[] = Array.from(new Set(cows.map((cow) => cow.breed))).sort();

export function getCow(slug: string): Cow | undefined {
  return cows.find((cow) => cow.slug === slug);
}

export function getRelatedCows(slug: string, limit = 3): Cow[] {
  return cows.filter((cow) => cow.slug !== slug).slice(0, limit);
}