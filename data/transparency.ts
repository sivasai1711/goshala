import type { Certificate, FundSlice, Report } from "@/types";

export const reports: Report[] = [
  {
    year: "2025–26",
    title: "Annual Report 2025–26",
    description:
      "Rescue outcomes, herd health, fodder costs, senior-barn improvements and the audited income-and-expenditure statement.",
    fileSize: "PDF · placeholder",
    href: "/reports/annual-report-2025-26.pdf",
    highlights: ["124 cows in care", "94% funds to programmes", "Audited accounts"],
  },
  {
    year: "2024–25",
    title: "Annual Report 2024–25",
    description:
      "The year the panchagavya workshop opened, plus the full veterinary register summary and fund flow statement.",
    fileSize: "PDF · placeholder",
    href: "/reports/annual-report-2024-25.pdf",
    highlights: ["107 cows in care", "Workshop launched", "46 new sponsors"],
  },
  {
    year: "2023–24",
    title: "Annual Report 2023–24",
    description:
      "A difficult drought year, the fodder reserve we built afterwards, and the first external programme audit.",
    fileSize: "PDF · placeholder",
    href: "/reports/annual-report-2023-24.pdf",
    highlights: ["Drought response", "First programme audit", "18 volunteers onboarded"],
  },
];

export const fundUsage: FundSlice[] = [
  { name: "Fodder & water", value: 48, color: "#2F5D3A" },
  { name: "Veterinary care", value: 20, color: "#E8872B" },
  { name: "Caretaker wages", value: 16, color: "#C7A86A" },
  { name: "Shelter & utilities", value: 10, color: "#6B4423" },
  { name: "Rescue transport", value: 4, color: "#8DA57A" },
  { name: "Administration", value: 2, color: "#D9CBB4" },
];

export const certificates: Certificate[] = [
  {
    label: "80G tax exemption",
    number: "80G/12345/2023-24 (placeholder)",
    note: "Certificate to be uploaded after trust verification.",
  },
  {
    label: "12A registration",
    number: "12A/6789/2023-24 (placeholder)",
    note: "Certificate to be uploaded after trust verification.",
  },
  {
    label: "Trust registration",
    number: "1234/2014 (placeholder)",
    note: "Registered under the Indian Trusts Act, 1882.",
  },
  {
    label: "CSR-1 registration",
    number: "CSR00000000 (placeholder)",
    note: "Required for corporate CSR contributions.",
  },
];

export const fundPolicy = [
  {
    title: "Restricted and unrestricted funds",
    description:
      "Donations given for a named purpose — a cow's sponsorship, the medical fund or a shelter bay — are tracked separately from general funds. We do not move restricted money to cover unrelated costs without donor consent.",
  },
  {
    title: "Fodder is the first bill",
    description:
      "Fodder and water are paid before almost everything else because a missed week cannot be recovered later. If income falls short, we reduce non-urgent maintenance and publicly flag the gap.",
  },
  {
    title: "Reserves policy",
    description:
      "The trust aims to hold three months of core fodder and caretaker costs as a safety reserve. At present, the reserve covers approximately seven weeks.",
  },
  {
    title: "How to ask for detail",
    description:
      "Donors can request a fund-flow statement for any period by emailing give@gausevagoshala.org. We aim to respond within five working days.",
  },
] as const;

export const accountabilityStats = [
  { value: "94%", label: "of funds go directly to animal programmes" },
  { value: "₹6.8L", label: "annual fodder shortfall (placeholder)" },
  { value: "3 months", label: "reserve target; 7 weeks currently held" },
  { value: "₹42L", label: "total programme spend last year (placeholder)" },
] as const;