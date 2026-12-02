export interface ImageAsset {
  src: string;
  alt: string;
  blurDataURL?: string;
}

export type AgeGroup = "Calf" | "Young" | "Adult" | "Senior";
export type CowHealthStatus = "Healthy" | "Under care" | "Recovering" | "Special needs";
export type AdoptionStatus = "Available" | "Reserved" | "Sponsored";

export interface Cow {
  slug: string;
  name: string;
  breed: string;
  ageYears: number;
  ageLabel: string;
  ageGroup: AgeGroup;
  gender: "Cow" | "Calf" | "Bull";
  healthStatus: CowHealthStatus;
  adoptionStatus: AdoptionStatus;
  monthlyCareCost: number;
  rescuedOn: string;
  story: string;
  personality: string;
  healthNotes: string[];
  images: ImageAsset[];
  featured: boolean;
}

export type ProductCategory =
  | "Ghee & Dairy"
  | "Dhoop & Incense"
  | "Diyas & Puja"
  | "Wellness"
  | "Soil & Farming"
  | "Personal Care";

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  tagline: string;
  description: string;
  price: number;
  unit: string;
  image: ImageAsset;
  benefits: string[];
  ingredients: string;
  usage: string;
  badge?: string;
}

export type EventCategory = "Festival" | "Open Day" | "Seva Drive" | "Community";

export interface Event {
  slug: string;
  title: string;
  startDate: string;
  endDate?: string;
  time: string;
  venue: string;
  city: string;
  category: EventCategory;
  summary: string;
  description: string[];
  highlights: string[];
  image: ImageAsset;
  registrationNote: string;
}

export interface PostSection {
  heading?: string;
  paragraphs: string[];
  quote?: string;
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  image: ImageAsset;
  sections: PostSection[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  location: string;
  image: ImageAsset;
}

export type FaqCategory =
  | "General"
  | "Donations & Tax"
  | "Adoption"
  | "Volunteering"
  | "Visiting"
  | "Products"
  | "Transparency";

export interface Faq {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export interface DonationPreset {
  amount: number;
  impact: string;
  detail: string;
  popular?: boolean;
}

export interface SevaPackage {
  slug: string;
  title: string;
  amount: number;
  cadence: string;
  description: string;
  includes: string[];
  image: ImageAsset;
  popular?: boolean;
}

export interface SponsorshipPlan {
  slug: string;
  name: string;
  price: number;
  period: "month" | "quarter";
  description: string;
  benefits: string[];
  popular?: boolean;
}

export interface ImpactStat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  detail: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: ImageAsset;
  location: string;
}

export interface Partner {
  name: string;
  type: string;
  note: string;
}

export interface WorkArea {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  details: string[];
  stat: string;
  statLabel: string;
  image: ImageAsset;
}

export type GalleryCategory = "Rescue" | "Daily Life" | "Festivals" | "Volunteers";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title: string;
  image: ImageAsset;
  aspect: "portrait" | "landscape" | "square";
}

export interface VolunteerRole {
  slug: string;
  title: string;
  commitment: string;
  description: string;
  requirements: string[];
}

export interface Report {
  year: string;
  title: string;
  description: string;
  fileSize: string;
  href: string;
  highlights: string[];
}

export interface FundSlice {
  name: string;
  value: number;
  color: string;
}

export interface Certificate {
  label: string;
  number: string;
  note: string;
}

export interface LegalSection {
  title: string;
  paragraphs: string[];
}