import type { VolunteerRole } from "@/types";

export const volunteerRoles: VolunteerRole[] = [
  {
    slug: "community-feeding",
    title: "Community Feeding",
    commitment: "One morning or evening shift per week",
    description:
      "Help cut and carry green fodder, fill water troughs and serve the evening mash. The most direct way to learn the herd's routine.",
    requirements: ["Closed shoes", "Comfortable work clothes", "16+ or accompanied by a guardian"],
  },
  {
    slug: "barn-care",
    title: "Barn Care & Grooming",
    commitment: "Two hours, twice a month",
    description:
      "Brush cows, change bedding and help keep the senior barn dry and comfortable. Calm, repetitive work with visible results.",
    requirements: ["Barn induction", "No mobility restrictions", "Comfortable close to large animals"],
  },
  {
    slug: "vet-support",
    title: "Veterinary Support",
    commitment: "Fortnightly vet visit, 3–4 hours",
    description:
      "Assist the veterinary team with restraint, record keeping and post-visit monitoring. For students and practitioners with animal-handling experience.",
    requirements: ["Prior animal-handling experience", "Adult only", "Conflict-of-interest declaration"],
  },
  {
    slug: "photography",
    title: "Photography & Storytelling",
    commitment: "Flexible; monthly content brief",
    description:
      "Photograph the herd, document rescues and help tell the shelter's story honestly. Work is credited and approved before publication.",
    requirements: ["Own camera", "Consent for image use", "Respect animal comfort at all times"],
  },
  {
    slug: "events",
    title: "Event Seva",
    commitment: "Single days, as scheduled",
    description:
      "Help with visitor registration, parking, food service and the children's corner at Gopashtami and open days. Ideal for groups.",
    requirements: ["Group induction", "Comfortable with crowds", "Any age with supervision"],
  },
  {
    slug: "digital",
    title: "Digital & Professional Skills",
    commitment: "Project-based, 4–6 hours a month",
    description:
      "Offer translation, accounting, design, web support or grant research from wherever you are. Remote volunteers are essential.",
    requirements: ["Relevant skill", "Confidentiality agreement", "Monthly check-in"],
  },
];

export const volunteerSchedule = [
  { day: "Monday – Friday", time: "7:00 am – 10:30 am", activity: "Feeding, barn care and grooming" },
  { day: "Monday – Friday", time: "4:30 pm – 6:30 pm", activity: "Evening fodder and senior-cow rounds" },
  { day: "Saturday", time: "7:00 am – 1:00 pm", activity: "Community seva day and farm work" },
  { day: "Sunday", time: "8:00 am – 11:00 am", activity: "Family-friendly visitor support" },
] as const;

export const safetyGuidelines = [
  "Attend the 20-minute induction before entering any animal enclosure.",
  "Never approach a cow from behind or enter a pen alone.",
  "Do not feed cows without asking a caretaker; some are on restricted diets.",
  "Wear closed shoes and tie back long hair near the feeding areas.",
  "Leave plastic bags, balloons and loud speakers at the gate.",
  "Wash your hands after handling animals and before eating.",
  "If you feel unwell, step out and tell the duty caretaker.",
  "Photography is welcome, but never use flash inside the barns.",
] as const;