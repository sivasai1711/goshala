import { images } from "@/data/images";
import type { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "We sponsor Nandini every month from Singapore. The team sends a photograph and a small note, always written with the kind of detail you cannot fake. It has become the most grounding part of our family's month.",
    name: "Priya Raman",
    role: "Monthly sponsor since 2022",
    location: "Singapore",
    image: {
      ...images.portraits.meera,
      alt: "Priya Raman, a monthly sponsor of Nandini",
    },
  },
  {
    id: "t2",
    quote:
      "I visited expecting a small shed and found a working shelter with records, a vet register, and caretakers who know every cow by name. The transparency is not a page on their website — it is how the place runs.",
    name: "Rahul Mehta",
    role: "Volunteer and donor",
    location: "Hyderabad",
    image: {
      ...images.portraits.vikram,
      alt: "Rahul Mehta, a volunteer and donor",
    },
  },
  {
    id: "t3",
    quote:
      "Our CSR team wanted a measurable animal welfare partner. Gau Seva showed us fodder costs, medical schedules and quarterly outcomes. We funded the new senior-cow shed and received photographs of every stage.",
    name: "Neha Kulkarni",
    role: "CSR lead, manufacturing company",
    location: "Pune",
    image: {
      ...images.portraits.kavita,
      alt: "Neha Kulkarni, a corporate CSR partner",
    },
  },
  {
    id: "t4",
    quote:
      "My children learned more in one morning at the goshala than in a month of screen time. The caretakers let them help with the calves and answered every impossible question with patience.",
    name: "Anita Joseph",
    role: "Weekend visitor",
    location: "Bengaluru",
    image: {
      ...images.portraits.ananya,
      alt: "Anita Joseph, a visitor with her family",
    },
  },
  {
    id: "t5",
    quote:
      "I give because the money is used carefully. The annual report explains the shortfall, the plan and the parts that did not go perfectly. That honesty makes me trust the work more, not less.",
    name: "Suresh Rao",
    role: "80G donor",
    location: "Chennai",
    image: {
      ...images.portraits.arjun,
      alt: "Suresh Rao, a regular 80G donor",
    },
  },
];