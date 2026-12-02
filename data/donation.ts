import { images } from "@/data/images";
import type { DonationPreset, ImpactStat, SevaPackage, SponsorshipPlan } from "@/types";

export const impactStats: ImpactStat[] = [
  {
    label: "Cows rescued",
    value: 386,
    suffix: "+",
    detail: "Since our first rescue in 2014",
  },
  {
    label: "Cows currently sheltered",
    value: 124,
    detail: "Across three shelter yards",
  },
  {
    label: "Fodder days provided",
    value: 245000,
    suffix: "+",
    detail: "One meal counted as one cow-day",
  },
  {
    label: "Volunteers",
    value: 214,
    suffix: "+",
    detail: "Caretakers, students and professionals",
  },
  {
    label: "Years of service",
    value: 12,
    detail: "Rooted in the same village since 2014",
  },
];

export const donationPresets: DonationPreset[] = [
  {
    amount: 500,
    impact: "Feeds 5 cows for a day",
    detail: "Green fodder, dry fodder and clean water for five cows.",
  },
  {
    amount: 1500,
    impact: "One week of fodder for a cow",
    detail: "Covers a full week of balanced green and dry fodder for one cow.",
    popular: true,
  },
  {
    amount: 3200,
    impact: "One month of care for Nandini",
    detail: "Fodder, bedding, water and routine care for a healthy adult cow.",
  },
  {
    amount: 4500,
    impact: "One month of senior care",
    detail: "Special nutrition, joint support and extra bedding for a senior cow.",
  },
  {
    amount: 8000,
    impact: "A rescue response kit",
    detail: "Transport, first aid, dressing material and initial veterinary assessment.",
  },
  {
    amount: 25000,
    impact: "Repair one shelter bay",
    detail: "Fresh roofing, non-slip flooring and dry bedding for ten cows.",
  },
];

export const monthlyImpact = [
  { amount: 500, label: "feeds the herd's morning greens for a day" },
  { amount: 1500, label: "covers weekly fodder for one cow" },
  { amount: 3200, label: "sponsors a full month of adult cow care" },
  { amount: 7500, label: "supports a special-needs cow for a month" },
];

export const sevaPackages: SevaPackage[] = [
  {
    slug: "feed-a-cow",
    title: "Feed a Cow for a Day",
    amount: 251,
    cadence: "one-time",
    description:
      "Give one cow a day of balanced green fodder, dry fodder, clean water and a little jaggery at sundown.",
    includes: ["One full day of fodder", "Clean drinking water", "Evening jaggery treat"],
    image: {
      ...images.fodder,
      alt: "Fresh green fodder grown for the cows at Gau Seva Goshala",
    },
  },
  {
    slug: "weekly-fodder",
    title: "Sponsor a Week of Fodder",
    amount: 1501,
    cadence: "one-time",
    description:
      "A week's fodder for one cow, sourced from local farmers and delivered fresh each morning.",
    includes: ["Seven days of fodder", "Mineral supplementation", "A photo update from the barn"],
    image: {
      ...images.farmer,
      alt: "A local farmer cutting fodder for the shelter",
    },
    popular: true,
  },
  {
    slug: "monthly-care",
    title: "One Month of Complete Care",
    amount: 3001,
    cadence: "one-time",
    description:
      "Fodder, water, bedding, hoof care and routine veterinary monitoring for one healthy adult cow.",
    includes: ["30 days of feed", "Fresh bedding", "Routine vet visit", "Named cow update"],
    image: {
      ...images.shelter,
      alt: "Cows resting in a clean, well-bedded shelter",
    },
  },
  {
    slug: "medical-care",
    title: "Medical Care Fund",
    amount: 5001,
    cadence: "one-time",
    description:
      "Supports a month of medicines, dressings and veterinary visits for a cow under active treatment.",
    includes: ["Consultation and medicines", "Dressing supplies", "Pain management", "Recovery monitoring"],
    image: {
      ...images.vet,
      alt: "A veterinary caretaker attending to a cow at the shelter",
    },
  },
  {
    slug: "shelter-bay",
    title: "Adopt a Shelter Bay",
    amount: 25000,
    cadence: "one-time",
    description:
      "Repair and maintain one shelter bay — roofing, non-slip flooring and dry bedding for ten cows.",
    includes: ["Roof repair", "Non-slip flooring", "Bedding for one season", "A plaque in your name"],
    image: {
      ...images.rescue,
      alt: "A rescued cow standing safely inside the shelter",
    },
  },
];

export const sponsorshipPlans: SponsorshipPlan[] = [
  {
    slug: "friend-of-the-herd",
    name: "Friend of the Herd",
    price: 1000,
    period: "month",
    description:
      "A shared-care plan that supports fodder, water and bedding for the whole herd.",
    benefits: [
      "Monthly impact note",
      "Herd-wide fodder contribution",
      "Digital thank-you certificate",
      "Invitation to open days",
    ],
  },
  {
    slug: "adopt-a-cow",
    name: "Adopt a Cow",
    price: 3000,
    period: "month",
    description:
      "Choose a named cow and cover her complete monthly care, from fodder to hoof checks.",
    benefits: [
      "A named cow of your choice",
      "Monthly photograph and barn note",
      "80G receipt on eligible donations",
      "Two guided visits a year",
      "Certificate of sponsorship",
    ],
    popular: true,
  },
  {
    slug: "guardian-angel",
    name: "Guardian Angel",
    price: 4500,
    period: "month",
    description:
      "Sponsor a senior or special-needs cow who needs extra nutrition, medication and hands-on care.",
    benefits: [
      "Sponsorship of a special-needs cow",
      "Detailed monthly health update",
      "Personal call with the care team",
      "All-adoption benefits",
    ],
  },
];