export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  href?: string;
  children?: NavLink[];
}

export const primaryNav: NavGroup[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Our Work",
    href: "/our-work",
    children: [
      { label: "Our Work", href: "/our-work", description: "Rescue, shelter, medical care and more" },
      { label: "Transparency", href: "/transparency", description: "Reports, certificates and fund usage" },
      { label: "Gallery", href: "/gallery", description: "Life at the goshala" },
    ],
  },
  {
    label: "Get Involved",
    children: [
      { label: "Donate", href: "/donate", description: "Fund daily fodder and medical care" },
      { label: "Adopt a Cow", href: "/adopt", description: "Sponsor a cow's lifelong care" },
      { label: "Volunteer", href: "/volunteer", description: "Offer your time and skills" },
      { label: "Visit Us", href: "/visit", description: "Plan a family or school visit" },
      { label: "Events", href: "/events", description: "Festivals and community days" },
    ],
  },
  {
    label: "Explore",
    children: [
      { label: "Our Cows", href: "/cows", description: "Meet the herd" },
      { label: "Panchagavya Products", href: "/products", description: "Ghee, dhoop, diyas and more" },
      { label: "Blog & News", href: "/blog", description: "Stories from the shelter" },
      { label: "FAQs", href: "/faq", description: "Answers to common questions" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  explore: [
    { label: "Our story", href: "/about" },
    { label: "Our work", href: "/our-work" },
    { label: "Our cows", href: "/cows" },
    { label: "Gallery", href: "/gallery" },
    { label: "Events", href: "/events" },
    { label: "Blog", href: "/blog" },
  ],
  support: [
    { label: "Donate", href: "/donate" },
    { label: "Adopt a cow", href: "/adopt" },
    { label: "Volunteer", href: "/volunteer" },
    { label: "Panchagavya products", href: "/products" },
    { label: "Visit us", href: "/visit" },
    { label: "Contact", href: "/contact" },
  ],
  trust: [
    { label: "Transparency & reports", href: "/transparency" },
    { label: "FAQs", href: "/faq" },
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms of use", href: "/terms" },
    { label: "Refund policy", href: "/refund-policy" },
  ],
} as const;