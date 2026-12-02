import { images } from "@/data/images";
import type { Event } from "@/types";

export const events: Event[] = [
  {
    slug: "makar-sankranti-go-puja-2027",
    title: "Makar Sankranti Go Puja",
    startDate: "2027-01-14",
    time: "7:00 am – 12:30 pm",
    venue: "Main shelter courtyard",
    city: "Shamshabad, Hyderabad",
    category: "Festival",
    summary:
      "Our first festival of the year: a sunrise go puja, til-gul sharing and a community lunch under the neem trees.",
    description: [
      "Makar Sankranti at the goshala begins before sunrise. The herd is bathed, their foreheads marked with kumkum and turmeric, and a small puja is offered for their health and for the year ahead. Families are welcome to join the caretakers for the first feeding round.",
      "At 10:00 am we share til-gul and a simple vegetarian lunch cooked on site. The afternoon includes a children's drawing corner, a short guided walk through the fodder fields and an open conversation about the real cost of caring for an ageing cow.",
      "Please carry a reusable water bottle and wear footwear you do not mind getting dusty. The event is free; donations towards the festival meal are welcome but never required.",
    ],
    highlights: [
      "Sunrise go puja and first feeding",
      "Til-gul sharing and community lunch",
      "Children's drawing corner",
      "Guided walk through the fodder fields",
    ],
    image: {
      ...images.festival,
      alt: "Oil lamps glowing at the goshala's Makar Sankranti celebration",
    },
    registrationNote:
      "No booking needed for individuals. Families travelling from outside Hyderabad should email us so we can reserve parking.",
  },
  {
    slug: "monthly-open-day-february-2027",
    title: "Open Day: Meet the Herd",
    startDate: "2027-02-21",
    time: "8:00 am – 12:00 pm",
    venue: "Visitor pavilion and barns",
    city: "Shamshabad, Hyderabad",
    category: "Open Day",
    summary:
      "A relaxed monthly morning to meet the cows, ask the caretakers anything and see how the shelter actually runs.",
    description: [
      "Open Day is for anyone curious about the goshala, from first-time visitors to long-distance donors. A caretaker leads a one-hour walk through the fodder store, the veterinary room and the senior cow bays, with plenty of time to stop and meet the animals.",
      "This is not a petting zoo. Some cows are shy, some are elderly, and all of them are individuals. We will show you how to approach calmly, when to keep your distance and why a cow's trust is earned over months, not minutes.",
      "The last entry is at 11:15 am. Accessibility: the main walkway is level and wheel-chair friendly; some older barn bays have a small step that staff can help with. Please write to us in advance for specific accessibility needs.",
    ],
    highlights: [
      "Guided barn walk with a senior caretaker",
      "Chat with the veterinary coordinator",
      "Chai and snacks under the neem trees",
      "Adoption and sponsorship desk",
    ],
    image: {
      ...images.cowForest,
      alt: "A calm cow at the goshala during an Open Day visit",
    },
    registrationNote:
      "Register through the Visit Us form. Drop-ins are welcome until 11:15 am if there is space.",
  },
  {
    slug: "spring-volunteer-seva-day-2027",
    title: "Spring Volunteer Seva Day",
    startDate: "2027-03-14",
    time: "7:00 am – 2:00 pm",
    venue: "Fodder fields and shelter bays",
    city: "Shamshabad, Hyderabad",
    category: "Seva Drive",
    summary:
      "A hands-on day of fodder cutting, pen repairs, calf enrichment and a shared lunch for new and returning volunteers.",
    description: [
      "Spring is when the fodder fields need attention and the shelter bays need a deep clean. We invite volunteers to join one of four teams: fodder and fields, pen care, calf enrichment, or repair and paint. No prior experience is needed for the first three teams.",
      "All volunteers must attend a 20-minute safety induction at 7:00 am. Work clothes, closed shoes and a willingness to get dirty are essential. We provide gloves, masks, drinking water and lunch.",
      "Please note that the animal-handling team is limited to six volunteers with prior induction. Most tasks are physical but every contribution matters, including serving tea and photographing the day for our records.",
    ],
    highlights: [
      "Fodder cutting and field preparation",
      "Deep-clean of two senior cow bays",
      "Calf enrichment toys and straw play",
      "Shared vegetarian lunch",
    ],
    image: {
      ...images.volunteersGroup,
      alt: "A group of smiling volunteers at the goshala",
    },
    registrationNote:
      "Volunteer applications close on 10 March 2027 or earlier if teams fill up. Apply through the Volunteer page.",
  },
  {
    slug: "gopashtami-2027",
    title: "Gopashtami 2027",
    startDate: "2027-11-08",
    time: "6:30 am – 5:00 pm",
    venue: "All shelter grounds",
    city: "Shamshabad, Hyderabad",
    category: "Festival",
    summary:
      "Our biggest day of the year: a full go puja, decoration of the herd, cultural performances and open households.",
    description: [
      "Gopashtami honours the sacred relationship between cows and the communities who care for them. Our herd is decorated with marigolds and turmeric, and the day begins with a full go puja led by village elders and the care team.",
      "From 10:00 am the gates open to visitors. There will be a story circle for children, a short performance of traditional folk songs, and an exhibition of our panchagavya products made on site. The afternoon includes the annual thank-you ceremony for volunteers and sponsors.",
      "This is a large event with limited parking. We strongly recommend carpooling or taking the shuttle from the village bus stop. Please leave pets at home: the herd is calm but not every cow is comfortable with dogs.",
    ],
    highlights: [
      "Traditional go puja and decoration",
      "Children's story circle",
      "Folk music and community meal",
      "Volunteer and sponsor felicitation",
      "Panchagavya products on display",
    ],
    image: {
      ...images.cowSunset,
      alt: "A cow silhouette at golden hour during the goshala's Gopashtami celebrations",
    },
    registrationNote:
      "Free entry. Large groups and media should pre-register. Shuttle service from the village bus stop every 20 minutes.",
  },
  {
    slug: "diwali-at-the-goshala-2026",
    title: "Diwali at the Goshala",
    startDate: "2026-11-08",
    time: "5:30 pm – 8:00 pm",
    venue: "Main shelter courtyard",
    city: "Shamshabad, Hyderabad",
    category: "Festival",
    summary:
      "A quiet, animal-safe Diwali with handmade cow dung diyas, a simple aarti and no firecrackers.",
    description: [
      "We mark Diwali without noise. The cows remain in their calmer evening routine while volunteers light handmade cow dung diyas along the walkways. A short aarti is offered at the shelter's small altar, followed by a shared dinner.",
      "No firecrackers, no loud music, no plastic decorations. This is an invitation to the kind of festival our animals can actually rest through — and a reminder that care is a practice, not a performance.",
      "This event has passed in 2026. Photographs from the evening are available on our gallery page.",
    ],
    highlights: [
      "Handmade cow dung diyas",
      "Simple courtyard aarti",
      "Quiet shared dinner",
      "No firecrackers",
    ],
    image: {
      ...images.diya,
      alt: "Handmade clay diyas lit for a quiet Diwali at the goshala",
    },
    registrationNote: "This event has concluded.",
  },
  {
    slug: "gopashtami-2026",
    title: "Gopashtami 2026",
    startDate: "2026-10-18",
    time: "6:30 am – 5:00 pm",
    venue: "All shelter grounds",
    city: "Shamshabad, Hyderabad",
    category: "Festival",
    summary:
      "Our 2026 Gopashtami drew more than 300 visitors, raised ₹4.2 lakh for the senior-cow shed and filled the courtyard with marigold.",
    description: [
      "The 2026 Gopashtami celebration was the largest in our history. The herd was decorated with marigolds, the courtyard filled with songs, and more than 300 visitors walked through the barns over the course of the day.",
      "The event raised ₹4.2 lakh towards the senior-cow shed, including a generous contribution from five NRI families and one local manufacturer. Work began on the new non-slip flooring in November.",
      "Our deepest thanks to the 46 volunteers who gave their day, the village cooks who fed us, and every child who asked a difficult and excellent question.",
    ],
    highlights: [
      "300+ visitors",
      "₹4.2 lakh raised for the senior-cow shed",
      "46 volunteers",
      "New non-slip flooring funded",
    ],
    image: {
      ...images.festivalAlt,
      alt: "Incense and festivity at the goshala's 2026 Gopashtami",
    },
    registrationNote: "This event has concluded.",
  },
  {
    slug: "monsoon-veterinary-camp-2026",
    title: "Monsoon Veterinary Camp",
    startDate: "2026-09-06",
    time: "8:00 am – 3:00 pm",
    venue: "Veterinary room",
    city: "Shamshabad, Hyderabad",
    category: "Community",
    summary:
      "A free preventive-health camp for the goshala herd and 38 cattle from nearby farming households.",
    description: [
      "Each monsoon, hoof rot and skin infections become a serious risk for working cattle in the surrounding villages. Our veterinary camp offered free check-ups, deworming, hoof care and wound dressing to 38 animals from neighbouring households.",
      "Our herd received its seasonal vaccinations and a full body-condition review. Two elderly cows were placed on a revised diet, and one young bull was referred to the district veterinary hospital for a persistent limp.",
      "The camp was supported by the Deccan Vet Collective and local volunteers who managed registration and animal handling. Follow-up visits are scheduled through September.",
    ],
    highlights: [
      "38 neighbouring cattle treated",
      "Full herd seasonal vaccination",
      "Hoof care and wound dressing",
      "One specialist referral completed",
    ],
    image: {
      ...images.vet,
      alt: "A veterinarian examining a cow during the monsoon veterinary camp",
    },
    registrationNote: "This event has concluded.",
  },
];

export function getEvent(slug: string): Event | undefined {
  return events.find((event) => event.slug === slug);
}

export const upcomingEvents = events
  .filter((event) => event.startDate >= "2027-01-01")
  .sort((a, b) => a.startDate.localeCompare(b.startDate));

export const pastEvents = events
  .filter((event) => event.startDate < "2027-01-01")
  .sort((a, b) => b.startDate.localeCompare(a.startDate));