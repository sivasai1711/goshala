import type { Faq, FaqCategory } from "@/types";

export const faqCategories: FaqCategory[] = [
  "General",
  "Donations & Tax",
  "Adoption",
  "Volunteering",
  "Visiting",
  "Products",
  "Transparency",
];

export const faqs: Faq[] = [
  {
    id: "general-1",
    category: "General",
    question: "What is a goshala?",
    answer:
      "A goshala (or gaushala) is a sanctuary for cows. Traditionally it is a place of shelter, care and service where cows who are elderly, injured, abandoned or no longer productive can live safely for the rest of their lives. At Gau Seva Goshala, that means daily fodder, clean water, veterinary care, shelter and a lot of individual attention.",
  },
  {
    id: "general-2",
    category: "General",
    question: "Where is Gau Seva Goshala located?",
    answer:
      "We are near Moinalabad village in Shamshabad Mandal, on the southern edge of Hyderabad, Telangana. The exact address and directions are on our Visit Us page. Please contact us before travelling so a caretaker can meet you at the gate.",
  },
  {
    id: "general-3",
    category: "General",
    question: "How many cows live at the shelter?",
    answer:
      "The herd changes as rescues arrive and as our senior cows pass on. Our public impact counters show the current figures. Please note that all figures and stories on this demonstration site are illustrative until verified by the trust.",
  },
  {
    id: "donations-1",
    category: "Donations & Tax",
    question: "Will I get an 80G tax exemption receipt?",
    answer:
      "Yes — eligible Indian donors can receive an 80G receipt for donations. After the payment gateway is connected, receipts will be issued automatically to the email address you provide. The registration number on this site is a placeholder and must be confirmed with the trust before claiming any exemption.",
  },
  {
    id: "donations-2",
    category: "Donations & Tax",
    question: "Is my donation secure?",
    answer:
      "On this demonstration site, the donation form does not process money. It validates your details and shows a confirmation state only. A production build must connect a PCI-compliant Indian payment gateway, server-side verification and a receipt workflow before accepting real donations.",
  },
  {
    id: "donations-3",
    category: "Donations & Tax",
    question: "How is my donation used?",
    answer:
      "Approximately half of every rupee goes to fodder and water; about a fifth to veterinary care and medicines; the rest supports caretaker wages, shelter maintenance, rescue transport and administration. Our Transparency page shows the detailed allocation and downloadable annual reports.",
  },
  {
    id: "donations-4",
    category: "Donations & Tax",
    question: "Can I donate monthly instead of once?",
    answer:
      "Yes. Our donation widget supports a monthly option. Monthly giving helps us plan fodder purchases and veterinary schedules with a reliable budget. You can cancel or change your monthly donation by contacting us.",
  },
  {
    id: "donations-5",
    category: "Donations & Tax",
    question: "Can NRIs donate?",
    answer:
      "Yes. NRIs and foreign nationals can support the shelter. Foreign contributions may require FCRA compliance, which is currently marked as pending on this site. Please contact us before making an international transfer so we can guide you correctly.",
  },
  {
    id: "adoption-1",
    category: "Adoption",
    question: "Do I take the cow home?",
    answer:
      "No. Our adoption programme is a sponsorship model: the cow continues to live at the goshala with her herd, where she has veterinary care and secure shelter. You become her named guardian and receive updates, photographs and an invitation to visit.",
  },
  {
    id: "adoption-2",
    category: "Adoption",
    question: "How much does adoption cost?",
    answer:
      "Plans start at ₹1,000 per month for shared herd support. Naming a specific cow starts at ₹3,000 per month, and special-needs seniors can be sponsored from ₹4,500 per month. These contributions cover fodder, water, bedding, veterinary care and caretaking.",
  },
  {
    id: "adoption-3",
    category: "Adoption",
    question: "Can I choose a specific cow?",
    answer:
      "Yes. Browse Our Cows and submit the adoption form with your preferred cow. If she is already sponsored, we will offer a related cow or place you on a waiting list. We prioritise the best match for the animal, especially for seniors with special needs.",
  },
  {
    id: "adoption-4",
    category: "Adoption",
    question: "Can I visit the cow I sponsor?",
    answer:
      "Absolutely. Sponsors are welcome during public visiting hours. We ask for at least two days' notice so a caretaker can accompany you. Children are welcome under supervision, and we ask visitors not to bring plastic bags or loud speakers into the pens.",
  },
  {
    id: "volunteer-1",
    category: "Volunteering",
    question: "What can I do as a volunteer?",
    answer:
      "Volunteers help with fodder preparation, grooming, pen cleaning, calf care, event support, photography, translation, accounting and digital outreach. We match tasks to your comfort level and experience. No prior animal-handling experience is needed for most roles.",
  },
  {
    id: "volunteer-2",
    category: "Volunteering",
    question: "How old do I need to be?",
    answer:
      "Volunteers under 16 must be accompanied by a parent or guardian. Veterinary and animal-handling roles require adult supervision and an induction. Corporate groups and school groups are welcome by prior arrangement.",
  },
  {
    id: "volunteer-3",
    category: "Volunteering",
    question: "Do I need to commit to a fixed schedule?",
    answer:
      "Most volunteers commit to one morning or afternoon shift per week for at least a month. Event volunteers can help for a single day. We ask for punctuality because the cows' feeding schedule is fixed.",
  },
  {
    id: "visit-1",
    category: "Visiting",
    question: "When can I visit?",
    answer:
      "Public visiting hours are 7:00–11:00 am and 4:00–6:30 pm every day. Please arrive at least 30 minutes before the session ends. Large groups and school visits need advance booking.",
  },
  {
    id: "visit-2",
    category: "Visiting",
    question: "Are children allowed?",
    answer:
      "Yes, children are very welcome. They must be supervised at all times, should wear closed shoes, and should not run or shout inside the pens. We have a short child-friendly tour for families and school groups.",
  },
  {
    id: "visit-3",
    category: "Visiting",
    question: "What should I bring?",
    answer:
      "Bring drinking water, closed walking shoes, a hat and sun protection. If you would like to offer fodder, please ask us first — some cows are on restricted diets. Please avoid plastic bags, balloons and outside food for the animals.",
  },
  {
    id: "products-1",
    category: "Products",
    question: "Can I buy products online?",
    answer:
      "This website does not have a cart or online checkout. You can enquire about any product on WhatsApp, and our team will confirm availability, delivery charges and payment options directly. Product prices shown are indicative.",
  },
  {
    id: "products-2",
    category: "Products",
    question: "Where does the money from product sales go?",
    answer:
      "Surplus from our panchagavya products supports fodder, medical care and women's livelihoods in nearby villages. Our annual report accounts for product revenue separately from donations.",
  },
  {
    id: "products-3",
    category: "Products",
    question: "Are the products certified?",
    answer:
      "This demonstration site does not display real certifications. In a production site, the trust should publish its FSSAI licence, GMP or organic certificates and batch details. The products shown are illustrative and not currently for sale through this website.",
  },
  {
    id: "transparency-1",
    category: "Transparency",
    question: "Are the numbers on this site real?",
    answer:
      "No — this is a frontend demonstration. Story, photo, impact, financial and registration content is illustrative placeholder material. Before launch, every figure must be replaced with audited, verified information and the trust's actual certificates.",
  },
  {
    id: "transparency-2",
    category: "Transparency",
    question: "How can I get the annual report?",
    answer:
      "The Transparency page has report cards with PDF download placeholders. Once the trust uploads its audited reports, those cards will link directly to the files. Our public email address is also available for any specific question.",
  },
  {
    id: "transparency-3",
    category: "Transparency",
    question: "Who audits the accounts?",
    answer:
      "The trust's independent auditor details will be published here before launch. The financial statements, fund-flow statement and utilisation certificates should be uploaded alongside the annual reports. This site does not display a live account audit.",
  },
];

export function faqsByCategory(category: FaqCategory): Faq[] {
  return faqs.filter((faq) => faq.category === category);
}

export function faqsFor(categories: FaqCategory[]): Faq[] {
  return faqs.filter((faq) => categories.includes(faq.category));
}