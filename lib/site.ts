/**
 * SINGLE SOURCE OF TRUTH for organisation details.
 * Replace every "PLACEHOLDER" value before going live.
 */
export const siteConfig = {
  name: "Gau Seva Goshala",
  nameHindi: "गौ सेवा गोशाला",
  legalName: "Gau Seva Goshala Trust (placeholder)",
  shortName: "Gau Seva",
  tagline: "Every cow deserves love, shelter and care.",
  description:
    "Gau Seva Goshala rescues abandoned, injured and elderly cows in Telangana and gives them lifelong shelter, medical care and daily Gau Seva.",
  url: "https://www.gausevagoshala.org",
  locale: "en_IN",
  foundingYear: 2014,
  contact: {
    phoneDisplay: "+91 98765 43210",
    phoneHref: "+919876543210",
    whatsappDisplay: "+91 98765 43210",
    whatsappNumber: "919876543210",
    email: "hello@gausevagoshala.org",
    donorEmail: "give@gausevagoshala.org",
    address: {
      line1: "Gau Seva Goshala, Survey No. 42/1",
      line2: "Moinalabad Village, Shamshabad Mandal",
      city: "Hyderabad",
      state: "Telangana",
      postalCode: "501218",
      country: "India",
    },
    timings: [
      { days: "Every day", hours: "7:00 am – 11:00 am" },
      { days: "Every day", hours: "4:00 pm – 6:30 pm" },
    ],
    coordinates: { lat: 17.2045, lng: 78.4343 },
  },
  registration: {
    trust: "Trust Reg. No. 1234/2014 (placeholder)",
    pan: "AAATG0000P (placeholder)",
    eightyG: "80G Certificate No. 80G/12345/2023-24 (placeholder)",
    twelveA: "12A Registration No. 12A/6789/2023-24 (placeholder)",
    fcra: "FCRA registration pending (placeholder)",
  },
  bank: {
    accountName: "Gau Seva Goshala Trust (placeholder)",
    accountNumber: "01234567890123 (placeholder)",
    ifsc: "HDFC0001234 (placeholder)",
    bankName: "HDFC Bank",
    branch: "Shamshabad Branch, Hyderabad",
  },
  upi: {
    id: "gausevagoshala@okhdfcbank (placeholder)",
    qrImage: "/images/upi-qr-placeholder.svg",
  },
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
    linkedin: "https://www.linkedin.com/",
  },
  newsletter: {
    note: "Not yet wired to a mailing provider.",
  },
} as const;

export const fullAddress = `${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}, ${siteConfig.contact.address.city}, ${siteConfig.contact.address.state} ${siteConfig.contact.address.postalCode}, ${siteConfig.contact.address.country}`;

export function whatsappHref(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const formatINR = (amount: number): string =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export const formatDate = (isoDate: string, options?: Intl.DateTimeFormatOptions): string =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
    ...options,
  }).format(new Date(`${isoDate}T09:00:00+05:30`));