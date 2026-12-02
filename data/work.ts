import { images } from "@/data/images";
import type { WorkArea } from "@/types";

export const workAreas: WorkArea[] = [
  {
    slug: "rescue",
    title: "Rescue & rehabilitation",
    eyebrow: "A safe arrival",
    description:
      "We respond to abandoned, injured and elderly cattle across southern Hyderabad, working with local veterinarians and animal welfare networks. Every rescue begins with a health assessment and a quiet place to settle.",
    details: [
      "24-hour helpline for urgent cases within 40 km",
      "Rescue transport with padded flooring and trained handlers",
      "A 21-day observation and settling period before joining the herd",
      "Follow-up with the rescuers, farmers or municipal teams involved",
    ],
    stat: "386",
    statLabel: "rescues since 2014",
    image: {
      ...images.rescue,
      alt: "A rescued white cow standing safely in a shelter yard",
    },
  },
  {
    slug: "shelter",
    title: "Shelter infrastructure",
    eyebrow: "A place to live",
    description:
      "Three shelter yards, a senior barn, a maternity pen and a fodder store sit on 2.4 acres. Our buildings are designed for cow comfort first: dry floors, deep bedding, shade and easy access to clean water.",
    details: [
      "Non-slip flooring in the senior barn",
      "Deep straw bedding changed twice daily",
      "Maternity pen with 24-hour observation",
      "Rainwater harvesting and shaded walkways",
    ],
    stat: "124",
    statLabel: "cows currently at home",
    image: {
      ...images.shelter,
      alt: "Cows resting together under the shelter's open sheds",
    },
  },
  {
    slug: "veterinary",
    title: "Veterinary & preventive care",
    eyebrow: "Health you can count on",
    description:
      "A consulting veterinarian visits every two weeks, and an on-call vet is available for emergencies. We treat the ordinary and the complicated: hoof care, wounds, mastitis, arthritis, blindness and age-related decline.",
    details: [
      "Daily health register for every animal",
      "Quarterly vaccination and deworming schedule",
      "Senior quality-of-life reviews every month",
      "Free monsoon camp for neighbouring farmers' cattle",
    ],
    stat: "2x",
    statLabel: "veterinary visits each month",
    image: {
      ...images.vet,
      alt: "A veterinarian checking a cow at the goshala",
    },
  },
  {
    slug: "fodder",
    title: "Fodder & Gau Grass Seva",
    eyebrow: "The daily green",
    description:
      "Fodder is our largest recurring expense. We grow around 60% of our green fodder on leased land and buy the rest at fair prices from local farmers. In a drought year, the shortfall can double overnight.",
    details: [
      "Five acres under fodder cultivation",
      "Silage and dry-fodder reserves for summer",
      "Mineral and jaggery supplementation",
      "Farmer support during local fodder shortages",
    ],
    stat: "1.2t",
    statLabel: "of fodder needed every day",
    image: {
      ...images.fodder,
      alt: "Rows of green fodder growing on the goshala's leased farmland",
    },
  },
  {
    slug: "circular",
    title: "Biogas & gobar initiatives",
    eyebrow: "Waste as a resource",
    description:
      "A small biogas plant turns dung into cooking fuel and slurry, while surplus bedding is composted into Gau Organic Manure. The circular programme lowers disposal costs and returns nutrients to our fields.",
    details: [
      "Biogas supports a portion of kitchen cooking",
      "Ninety-day compost curing and sieving",
      "Compost sold to local farmers and home gardeners",
      "Women's collective makes dhoop and diyas from dung",
    ],
    stat: "180kg",
    statLabel: "of dung processed each day",
    image: {
      ...images.garden,
      alt: "Rich compost from the goshala being worked into soil",
    },
  },
  {
    slug: "education",
    title: "Education & awareness",
    eyebrow: "The next generation",
    description:
      "We host school visits, teacher workshops and community conversations about animal welfare, responsible pet ownership and the actual economics of cow care. No romantic myths; no guilt.",
    details: [
      "School visits tailored to ages 8–16",
      "Teacher resource pack on animal welfare",
      "Monthly volunteer induction and safety session",
      "Community talks on gau seva and sustainability",
    ],
    stat: "10",
    statLabel: "government schools in outreach",
    image: {
      ...images.volunteers,
      alt: "Children and volunteers learning together at the shelter",
    },
  },
];

export function getWorkArea(slug: string): WorkArea | undefined {
  return workAreas.find((work) => work.slug === slug);
}