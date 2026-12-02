import type { LegalSection } from "@/types";

export const legalUpdated = "2 December 2026";

export const privacySections: LegalSection[] = [
  {
    title: "Who we are",
    paragraphs: [
      "This website is operated by Gau Seva Goshala, a public charitable trust based near Shamshabad, Hyderabad, Telangana. In this policy, “we”, “us” and “our” refer to the trust. “You” refers to anyone visiting the website, submitting an enquiry or supporting the goshala.",
      "This is a demonstration website. The organisation name, registration numbers, phone numbers and email addresses shown are placeholders. The privacy principles described here are the ones a live site should adopt.",
    ],
  },
  {
    title: "Information this website collects",
    paragraphs: [
      "The forms on this website — donate, contact, volunteer, adoption and visit — are client-side demonstrations. They validate your input in your browser and then show a success state. No form data is transmitted to a server, stored in a database or forwarded to a mailing provider.",
      "A production version of the site would collect only the information needed to respond to your enquiry: name, email, phone number, city, the nature of your request and any details you choose to provide. Donor forms would additionally collect the information required for an 80G receipt.",
    ],
  },
  {
    title: "How information would be used",
    paragraphs: [
      "Contact and visit details would be used to respond to your message and arrange the requested visit. Volunteer details would be used for induction, scheduling and safety. Adoption enquiries would be used to discuss sponsorship and provide updates about the cow you choose.",
      "Donation details would be used to process the payment, issue a receipt, maintain statutory financial records and, where you opt in, send updates. We would not sell your personal information or use it for unrelated advertising.",
    ],
  },
  {
    title: "Donor information and 80G records",
    paragraphs: [
      "Indian tax law may require the trust to retain donor name, address, PAN (where provided) and donation details for a specified period. Receipts would be issued by email. Donation data would be handled by a payment processor and the trust's accounting system, not by this frontend application.",
      "If you choose to donate anonymously, the trust may still be legally required to retain minimum transaction records. You would be told at the point of payment what is collected and why.",
    ],
  },
  {
    title: "Cookies and analytics",
    paragraphs: [
      "This demonstration site does not set advertising cookies and does not include a third-party analytics script. Your browser may store local preferences, such as dismissed interface states, but no personal profile is created.",
      "If analytics are added in production, this policy must be updated to name the provider, explain the data collected, state the retention period and offer a consent choice where required.",
    ],
  },
  {
    title: "Sharing and third parties",
    paragraphs: [
      "Personal information would be shared only with service providers necessary to operate the site and the trust: a payment gateway, email provider, accountant, auditor or IT support. Each would receive only the information needed for that service and would be bound by confidentiality.",
      "We would disclose information if required by law, a court order or a statutory authority, or where necessary to protect a person from serious harm.",
    ],
  },
  {
    title: "Retention and security",
    paragraphs: [
      "Enquiries would be retained for as long as needed to resolve them and for a reasonable record-keeping period. Donation and receipt records would be retained for the period required by tax law. Volunteer records would be reviewed annually.",
      "A production site should use encrypted connections, access controls, data minimisation and secure backups. No system is perfectly secure, and the trust should maintain an incident response process for unauthorised access.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: [
      "You can ask to see, correct or delete personal information we hold about you, subject to legal retention obligations. You can unsubscribe from updates at any time. To make a request, contact hello@gausevagoshala.org.",
      "If you are in a jurisdiction with additional privacy rights, the trust should assess those rights before launching a live service in that region.",
    ],
  },
  {
    title: "Children and changes",
    paragraphs: [
      "The website is not directed at children under 13. We do not knowingly collect their personal information. Children may visit with a parent or guardian, whose details are used for the booking.",
      "We may update this policy as the website or the law changes. The updated date will be shown on this page. Material changes should be highlighted in the site footer or by email to subscribers.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "Questions about this policy can be sent to hello@gausevagoshala.org or by post to the address on the Contact page. This is placeholder legal text and must be reviewed by qualified counsel before launch.",
    ],
  },
];

export const termsSections: LegalSection[] = [
  {
    title: "Using this website",
    paragraphs: [
      "By accessing this website, you agree to these terms. If you do not agree, please do not use the site. These terms are governed by the laws of India, with courts in Hyderabad, Telangana having jurisdiction.",
      "This is a demonstration website created to show a possible frontend for a cow shelter. All names, photographs, financial figures, registrations, phone numbers and addresses are illustrative placeholders.",
    ],
  },
  {
    title: "No payments are processed",
    paragraphs: [
      "The donation interface is UI only. No payment gateway is connected, no card or UPI details are collected, and no money is transferred. Any confirmation shown after submitting a form is a demonstration state.",
      "Adoption, volunteer and visit forms are also client-side demonstrations. No submission reaches the trust. Do not rely on this site to make an actual rescue request or a time-critical animal welfare report.",
    ],
  },
  {
    title: "Donations",
    paragraphs: [
      "A production version of this site must display the trust's verified legal name, registration numbers, 80G status and refund policy before accepting donations. Donations would be voluntary and non-refundable except where required by law or where a duplicate or erroneous transaction is proven.",
      "A donation does not create an ownership interest in any cow, land or asset of the trust. Donations do not entitle a donor to direct how the trust manages an animal's clinical care.",
    ],
  },
  {
    title: "Adoption and sponsorship",
    paragraphs: [
      "Adoption on this site means a sponsorship contribution; the cow remains at the goshala under the care of the trust and its veterinary team. Sponsorship does not transfer ownership, custody or decision-making authority over the animal.",
      "If a sponsored cow dies, is transferred for specialist care, or requires a changed care plan, the trust would communicate this promptly and discuss how the remaining sponsorship is used. No guarantee is made about an animal's lifespan or health outcome.",
    ],
  },
  {
    title: "Visits and animal safety",
    paragraphs: [
      "Visitors must follow the visitor guidelines, staff instructions and all biosecurity signage. Children must be supervised. The trust may refuse entry or end a visit where an animal's welfare or visitor safety is at risk.",
      "Visiting hours may change because of weather, veterinary emergencies, festivals or construction. The trust does not guarantee that a particular cow will be visible during a visit.",
    ],
  },
  {
    title: "Product enquiries",
    paragraphs: [
      "Product prices and descriptions on this site are indicative and do not constitute a binding offer. There is no cart and no online checkout. Availability, delivery and payment terms must be confirmed directly with the goshala on WhatsApp or by phone.",
      "Panchagavya products are described as traditional preparations, not medicines. Nothing on this site is medical advice. Consult a qualified practitioner before using any traditional wellness product.",
    ],
  },
  {
    title: "Intellectual property",
    paragraphs: [
      "The design, written content and code of this demonstration site are provided for evaluation and may be customised by the commissioning organisation. Placeholder photographs are sourced from Unsplash under its free-use licence and must be reviewed before commercial launch.",
      "You may not scrape, republish or misrepresent the site content as belonging to another organisation. Logos and photographs supplied by the trust remain the property of their respective rights holders.",
    ],
  },
  {
    title: "Third-party links",
    paragraphs: [
      "The site links to WhatsApp, social media and mapping services. Those services have their own terms and privacy practices, which we do not control. A link does not imply endorsement of every third-party practice.",
    ],
  },
  {
    title: "Disclaimers and limitation",
    paragraphs: [
      "The website is provided “as is” for demonstration purposes. To the maximum extent permitted by law, the trust and the site authors disclaim liability for any loss arising from reliance on illustrative content, a form that does not submit, or a third-party link.",
      "Nothing in these terms limits liability that cannot lawfully be limited, including liability for fraud or wilful misconduct.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update these terms as the project moves from demonstration to production. Continued use after changes means acceptance of the revised terms. Questions can be sent to hello@gausevagoshala.org.",
    ],
  },
];

export const refundSections: LegalSection[] = [
  {
    title: "This demo does not accept payments",
    paragraphs: [
      "The donation interface on this website is a frontend demonstration. No payment gateway is connected, no money is collected and no refund can be due because no transaction is possible here.",
      "If you have reached this page through a live deployment, verify the domain with the goshala before sending money. This project uses placeholder contact and bank details.",
    ],
  },
  {
    title: "Production refund principles",
    paragraphs: [
      "A live donation system should publish a clear refund policy before accepting gifts. As a proposed starting point: donations are voluntary and generally non-refundable once received and allocated, but the trust may consider a refund where there is a proven duplicate payment, a technical error, or an unauthorised transaction.",
      "Any refund must be made to the original payment method and reconciled against the original receipt. Statutory record-keeping obligations continue to apply.",
    ],
  },
  {
    title: "Duplicate and failed payments",
    paragraphs: [
      "If a supporter is charged twice for the same intended donation, they should email give@gausevagoshala.org with the transaction references and dates. The trust should verify the duplicate with the payment gateway and process a refund or credit within seven to ten working days of confirmation.",
      "If a payment fails but money is debited, the bank or payment gateway normally reverses the hold automatically. Contact the gateway first, then the trust with the reference.",
    ],
  },
  {
    title: "Monthly giving",
    paragraphs: [
      "Monthly sponsorship is a recurring commitment, not an indefinite lock-in. A donor should be able to pause or cancel by emailing or calling the trust. Cancellation should take effect before the next billing cycle; already-processed months are not retroactively refundable unless required by law.",
    ],
  },
  {
    title: "Adoption sponsorship",
    paragraphs: [
      "Sponsorship contributions cover ongoing care and are generally non-refundable once the care has been provided. If a sponsored cow dies or is moved to specialist care, the trust should contact the sponsor and agree whether the remaining contribution is redirected to another cow, held for general care, or refunded pro rata.",
    ],
  },
  {
    title: "Product returns",
    paragraphs: [
      "There is no online shop on this site, so no product returns process operates here. In a production shop, food, ghee and personal-care items would generally be non-returnable once opened, unless the item is damaged or incorrect. Unopened goods might be returnable within a stated window.",
      "The trust should publish a separate shipping and returns policy before selling products online.",
    ],
  },
  {
    title: "How to raise a concern",
    paragraphs: [
      "Email give@gausevagoshala.org with your name, the date and amount, the payment reference and a short description of the issue. Do not send full card numbers or UPI PINs by email. The trust should acknowledge the request within three working days.",
    ],
  },
  {
    title: "Governing law",
    paragraphs: [
      "Any dispute relating to a live payment would be governed by Indian law, with courts in Hyderabad, Telangana having jurisdiction, subject to any mandatory consumer protection rights. This is placeholder legal content and not legal advice.",
    ],
  },
];