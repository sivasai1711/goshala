import { images } from "@/data/images";
import type { Milestone, Partner, TeamMember } from "@/types";

export const values = [
  {
    title: "Care before optics",
    description:
      "We will not move a frightened animal for a photograph or promise a rescue we cannot fund. The cow's safety outranks the story.",
  },
  {
    title: "Ordinary consistency",
    description:
      "A feeding schedule kept every day is worth more than a dramatic campaign. We measure our work in mornings, not moments.",
  },
  {
    title: "Open books",
    description:
      "Donors deserve to know what a bucket of fodder costs and where the shortfall sits. Reports are public; awkward questions are welcome.",
  },
  {
    title: "Dignity in old age",
    description:
      "A cow who can no longer give milk still deserves soft bedding, pain relief and a quiet place to rest. Utility is not the price of care.",
  },
  {
    title: "Local first",
    description:
      "Fodder is bought from farmers nearby, jobs are given to village residents, and workshops source from local craftspeople.",
  },
  {
    title: "Seva without coercion",
    description:
      "No one is forced to give or volunteer. Faith inspires us, but compassion, not fear, is what brings people through the gate.",
  },
] as const;

export const milestones: Milestone[] = [
  {
    year: "2014",
    title: "A gate, six cows and a borrowed field",
    description:
      "Meera Krishnan and four neighbours leased one acre near Moinalabad and took in six abandoned cows. The first milking shed became the first shelter bay.",
  },
  {
    year: "2016",
    title: "First veterinary partnership",
    description:
      "A local clinic began fortnightly visits. Together we set up the animal health register that still guides daily care.",
  },
  {
    year: "2018",
    title: "The senior barn opens",
    description:
      "Two covered bays designed specifically for elderly and partially blind cows opened with funding from 43 individual donors.",
  },
  {
    year: "2020",
    title: "Twenty-three cows during lockdown",
    description:
      "When markets closed, cow owners in surrounding villages could not afford fodder. We took in 23 animals and delivered fodder to 11 households that kept their cows.",
  },
  {
    year: "2022",
    title: "Fodder fields and biogas",
    description:
      "A five-acre lease and a small biogas plant reduced outside fodder purchases and started our circular soil programme.",
  },
  {
    year: "2024",
    title: "Panchagavya workshop",
    description:
      "Women from the village began making ghee, dhoop and diyas on site, creating a modest independent income stream for the shelter.",
  },
  {
    year: "2026",
    title: "124 cows, 214 volunteers",
    description:
      "The herd reaches 124. New non-slip flooring is installed in the senior barn and a school outreach programme begins in ten government schools.",
  },
] as const;

export const team: TeamMember[] = [
  {
    name: "Meera Krishnan",
    role: "Founder & Managing Trustee",
    bio: "A former schoolteacher who started the goshala after caring for a blind cow abandoned near her street. Meera still handles the morning rounds three days a week.",
    image: {
      ...images.portraits.meera,
      alt: "Portrait of Meera Krishnan, founder and managing trustee",
    },
    location: "Shamshabad, Telangana",
  },
  {
    name: "Ananya Rao",
    role: "Head of Shelter Operations",
    bio: "Runs the daily care register, the fodder supply chain and the shelter's growing team of caretakers. Twelve years in animal husbandry.",
    image: {
      ...images.portraits.ananya,
      alt: "Portrait of Ananya Rao, head of shelter operations",
    },
    location: "Hyderabad, Telangana",
  },
  {
    name: "Dr Rajesh Iyer",
    role: "Consulting Veterinarian",
    bio: "Leads clinical care for the herd and coordinates the monsoon veterinary camp. Special interest in geriatric cattle and mobility.",
    image: {
      ...images.portraits.rajesh,
      alt: "Portrait of Dr Rajesh Iyer, consulting veterinarian",
    },
    location: "Hyderabad, Telangana",
  },
  {
    name: "Kavita Menon",
    role: "Volunteer & Community Lead",
    bio: "Coordinates volunteer inductions, school visits and the connection between city supporters and the village team.",
    image: {
      ...images.portraits.kavita,
      alt: "Portrait of Kavita Menon, volunteer and community lead",
    },
    location: "Bengaluru, Karnataka",
  },
  {
    name: "Sunita Devi",
    role: "Senior Caretaker",
    bio: "With the herd since 2017. Knows every senior cow's habits, especially Surabhi, who will only take her evening mash from Sunita.",
    image: {
      ...images.portraits.sunita,
      alt: "Portrait of Sunita Devi, senior caretaker",
    },
    location: "Moinalabad, Telangana",
  },
  {
    name: "Farhan Ali",
    role: "Partnerships & CSR",
    bio: "Works with companies that want measurable, transparent animal welfare partnerships. Former sustainability consultant.",
    image: {
      ...images.portraits.farhan,
      alt: "Portrait of Farhan Ali, partnerships and CSR lead",
    },
    location: "Hyderabad, Telangana",
  },
];

export const trustees: TeamMember[] = [
  {
    name: "Vikram Singh",
    role: "Chairperson",
    bio: "A retired civil servant and long-time animal welfare advocate. Chairs the trust's quarterly review and audit committee.",
    image: {
      ...images.portraits.vikram,
      alt: "Portrait of Vikram Singh, chairperson of the trust",
    },
    location: "Hyderabad, Telangana",
  },
  {
    name: "Anand Kulkarni",
    role: "Treasurer",
    bio: "A chartered accountant who has built small-business finance systems and advises the trust on capital planning and compliance.",
    image: {
      ...images.portraits.anand,
      alt: "Portrait of Anand Kulkarni, treasurer",
    },
    location: "Pune, Maharashtra",
  },
  {
    name: "Arjun Reddy",
    role: "Trustee — Veterinary",
    bio: "A large-animal veterinarian who helped design the senior barn and advises on nutrition and quality-of-life reviews.",
    image: {
      ...images.portraits.arjun,
      alt: "Portrait of Arjun Reddy, veterinary trustee",
    },
    location: "Hyderabad, Telangana",
  },
  {
    name: "Meera Krishnan",
    role: "Founder & Managing Trustee",
    bio: "Represents the founding family and remains accountable for day-to-day operations and the herd's welfare standards.",
    image: {
      ...images.portraits.meera,
      alt: "Portrait of Meera Krishnan, founder and managing trustee",
    },
    location: "Shamshabad, Telangana",
  },
];

export const partners: Partner[] = [
  { name: "Deccan Vet Collective", type: "Veterinary partner", note: "Fortnightly herd visits and the annual monsoon camp." },
  { name: "Greenfields Fodder Co-op", type: "Fodder supplier", note: "Fair-price green fodder from 22 local farmers." },
  { name: "Sattva Foundation", type: "CSR partner", note: "Funded the senior-barn flooring and accessible walkway." },
  { name: "Mitti Organics", type: "Soil partner", note: "Compost quality testing and farmer training." },
  { name: "Hyderabad Rotaract", type: "Volunteer partner", note: "Monthly volunteer teams and event logistics." },
  { name: "Telangana Animal Welfare Network", type: "Advocacy network", note: "Rescue coordination and district-level referrals." },
] as const;

export const registrations = [
  {
    label: "Public charitable trust",
    number: "Trust Reg. No. 1234/2014 (placeholder)",
    note: "Registered under the Indian Trusts Act, 1882.",
  },
  {
    label: "80G tax exemption",
    number: "80G Certificate No. 80G/12345/2023-24 (placeholder)",
    note: "Donations by eligible Indian taxpayers may qualify for deduction.",
  },
  {
    label: "12A registration",
    number: "12A Registration No. 12A/6789/2023-24 (placeholder)",
    note: "Income-tax exemption for the trust's charitable activities.",
  },
  {
    label: "FCRA",
    number: "Application pending (placeholder)",
    note: "Please contact us before making a foreign contribution.",
  },
] as const;