import { images } from "@/data/images";
import type { Post } from "@/types";

export const posts: Post[] = [
  {
    slug: "a-day-in-the-life-of-the-shelter",
    title: "What a cow really needs: a day inside our shelter",
    excerpt:
      "Before sunrise, the fodder is already being cut. A look at the ordinary, exacting rhythm that keeps 124 rescued cows healthy.",
    category: "Life at the Goshala",
    date: "2026-11-24",
    author: "Ananya Rao",
    readTime: "6 min read",
    image: {
      ...images.cowForest,
      alt: "A rescued cow standing in the morning light at Gau Seva Goshala",
    },
    sections: [
      {
        paragraphs: [
          "The first thing you learn at a goshala is that cows are creatures of rhythm. At 5:15 am, while the city is still deciding whether to wake, our night caretaker has already checked the water troughs and counted the herd. By 5:45, the fodder team is cutting green grass brought in from the fields behind the shelter.",
          "The gate opens at seven. Visitors often arrive expecting to see something romantic — cows in soft light, perhaps a gentle aarti. What they actually see first is work: wheelbarrows, hoses, a veterinary chart clipped to a door, someone carrying a bucket of warm mash across the yard.",
        ],
      },
      {
        heading: "One cow, many hands",
        paragraphs: [
          "A healthy adult cow at our shelter costs roughly ₹3,200 a month to care for. That is not a single expense but a web of small ones: green fodder, dry fodder, mineral supplements, water, bedding, hoof trimming, vaccines, deworming, electricity, and the wages of the people who notice when something is wrong.",
          "We keep a simple daily sheet for every animal. Appetite, rumination, water intake, manure consistency, gait, any wound or swelling. The sheet is not bureaucracy. It is how a caretaker can tell a veterinarian, six hours later, exactly when a cow stopped eating.",
        ],
      },
      {
        heading: "The work nobody photographs",
        paragraphs: [
          "The most important care is unglamorous. It is changing wet straw in the rain. It is sitting beside a frightened cow until she takes food from your hand. It is coaxing a blind senior along the same path she has walked for years, and noticing that today she is a little slower.",
          "We are often asked why we do not simply release rescued cows into a larger field. The answer is that most of our animals cannot survive there. They are old, injured, blind, or were raised in stalls and have never learned to find water or protect themselves. The shelter is not a cage; for them, it is a carefully built second chance.",
        ],
      },
      {
        heading: "What you can do",
        paragraphs: [
          "If you take one thing from a visit, let it be this: consistent care is made of ordinary mornings. Sponsoring a cow or contributing fodder does not create a moment of drama. It quietly buys another month of clean water, dry bedding and someone paying attention.",
          "That is the whole miracle, really. A group of people showing up, at the same time, for animals who cannot ask.",
        ],
        quote: "The shelter is not a cage; for these cows, it is a carefully built second chance.",
      },
    ],
  },
  {
    slug: "why-gau-seva-is-climate-care",
    title: "Why Gau Seva is climate care, not just kindness",
    excerpt:
      "Cow dung fuels our biogas, bedding returns to the fields, and a herd in good health is part of a functioning local ecology.",
    category: "Sustainability",
    date: "2026-11-08",
    author: "Arjun Reddy",
    readTime: "5 min read",
    image: {
      ...images.field,
      alt: "Green crops growing on the goshala's fodder fields",
    },
    sections: [
      {
        paragraphs: [
          "An animal sanctuary is often framed as a place of sentiment. In practice, a well-run goshala is a small circular economy. Fodder comes from fields, cows process it, dung and urine return to the soil, and the cycle begins again. The better the cycle works, the less the shelter needs to buy in from outside.",
          "At Gau Seva, we grow roughly 60% of the green fodder we need on leased farmland. The remaining 40% comes from local farmers at a fair price, which also helps keep their cropping patterns stable through a difficult season.",
        ],
      },
      {
        heading: "From dung to fuel and soil",
        paragraphs: [
          "The biogas plant behind the eastern yard processes around 180 kilograms of dung each day. It supplies a portion of the kitchen's cooking gas and produces a nutrient-rich slurry used on the fodder fields. The cycle reduces both waste disposal costs and our dependence on purchased fertiliser.",
          "Dry bedding that cannot go to the biogas digester is composted for ninety days and sold as Gau Organic Manure. We are careful about the word “organic”: our inputs are controlled, but the product is not certified organic. What we can say honestly is that it contains no synthetic additives.",
        ],
      },
      {
        heading: "The climate argument is not the whole argument",
        paragraphs: [
          "There is a temptation to justify every cow's life through its utility: milk, dung, biogas, soil. We resist that. A rescued cow who gives nothing at all still deserves clean water and shade. The environmental benefit is real, but it is not the reason she is allowed to live.",
          "The two arguments can sit together. Care for the animal is the centre; the circular practices are how we make that care sustainable at scale.",
        ],
        quote: "Care for the animal is the centre. Sustainability is how we keep that care possible.",
      },
    ],
  },
  {
    slug: "meet-the-monsoon-calves",
    title: "Meet the three calves who changed our monsoon",
    excerpt:
      "Chinni, Ganga and Tinku arrived within eleven days of each other. Here is what the first weeks of a rescued calf actually look like.",
    category: "Rescue Stories",
    date: "2026-10-14",
    author: "Sunita Devi",
    readTime: "4 min read",
    image: {
      ...images.calves,
      alt: "A young rescued calf resting on clean straw bedding",
    },
    sections: [
      {
        paragraphs: [
          "A rescued calf is not a smaller version of a rescued cow. She is a different animal: fragile, easily dehydrated, and entirely dependent on someone noticing small changes early. This monsoon, three calves came to us within eleven days. Each needed a different plan.",
          "Chinni, now ten months old, arrived as a two-day-old without her mother. She was warm, alert and hungry — the best possible signs. Ganga was older but exhausted, brought in after being found beside a construction site. Tinku was the most fragile of the three: low weight, weak suckle reflex and a chest infection that we caught on the second day.",
        ],
      },
      {
        heading: "Warmth, milk and a very careful scale",
        paragraphs: [
          "Newborn calves need warmth before food. We use deep straw, a heat lamp during cold nights and a strict bedding change. Milk is warmed and measured by body weight, then fed at intervals through a clean bottle. Every calf is weighed daily for the first fortnight — the scale notices what the eye misses.",
          "Tinku's infection required antibiotics and closer monitoring, but his appetite returned on day four. By the end of the month, all three were moving to a group pen during the day and returned to individual bedding at night.",
        ],
      },
      {
        heading: "The long shape of their lives",
        paragraphs: [
          "A calf rescued today will live with us for fifteen years or more. That is the commitment our donors make possible: not just the urgent work of keeping her alive this week, but the unglamorous decades of care that follow.",
          "You can visit Chinni, Ganga and Tinku during public visiting hours. They are still shy, still learning that hands bring food rather than fright, and still entirely worth the effort.",
        ],
      },
    ],
  },
  {
    slug: "quiet-chemistry-of-panchagavya",
    title: "The quiet chemistry of Panchagavya",
    excerpt:
      "Five gifts, one tradition. What the panchagavya products at our goshala are, how they are made, and what they are not.",
    category: "Living Traditions",
    date: "2026-09-29",
    author: "Dr Rajesh Iyer",
    readTime: "5 min read",
    image: {
      ...images.ghee,
      alt: "A jar of traditional ghee made in small batches at the goshala",
    },
    sections: [
      {
        paragraphs: [
          "Panchagavya means five substances that come from the cow: milk, curd, ghee, dung and urine. The word also carries a longer intellectual tradition — of Ayurvedic practice, of soil care and of a household economy that treated the cow as part of the family's material and spiritual life.",
          "At the goshala, we make a small range of products for practical and financial reasons. The milk of our cows is used to make ghee and soap. Dung is pressed into diyas, cured into compost and fed to the biogas plant. These products generate revenue that supports the animals, and they give local women a craft-based income.",
        ],
      },
      {
        heading: "Slow, small and documented",
        paragraphs: [
          "Our ghee is made by the bilona method in batches of about twelve litres. The milk is boiled, cooled, cultured overnight, churned the next morning, and the resulting butter is slow-simmered. It takes more time than the industrial process. We think it tastes better, and it gives us a direct relationship with every batch.",
          "Dhoop and soap are made in a clean, separate workshop. We record ingredient lots, curing dates and batch numbers. This is not glamorous work, and it matters: the moment you sell something to the public, care and documentation are inseparable from care for the animals.",
        ],
      },
      {
        heading: "What these products are not",
        paragraphs: [
          "They are not medicines. Gomutra ark and vibhuti are offered as traditional preparations, not as treatments for any disease. We do not make therapeutic claims, and we will always tell a customer to consult a qualified practitioner.",
          "They are also not certified organic at present. We control our own inputs, but certification is expensive and would need regular third-party inspection. We would rather say that plainly than borrow a label we have not earned.",
        ],
        quote: "We would rather say what our products are not than borrow a label we have not earned.",
      },
    ],
  },
  {
    slug: "first-week-as-a-volunteer",
    title: "A volunteer's first week: mud, cows and a better kind of tired",
    excerpt:
      "No romantic montage. A clear-eyed account of what new volunteers actually do, and why they keep coming back.",
    category: "Volunteering",
    date: "2026-08-21",
    author: "Kavita Menon",
    readTime: "4 min read",
    image: {
      ...images.volunteers,
      alt: "Volunteers working together at a community project",
    },
    sections: [
      {
        paragraphs: [
          "On a first day, volunteers usually expect the cows. What they get first is orientation: where to walk, how to approach a blind animal, why we do not feed the cows random snacks, where the first-aid kit lives. The rules are not there to spoil the fun. They are there because a 400-kilogram animal deserves a predictable human.",
          "The first task is almost always fodder. Green cut, dry cut, wheelbarrows, troughs, water. You will be muddy within twenty minutes. Your arms will ache by lunch. Somewhere in the middle, a cow will look up at you with an expression of complete indifference, and you will find it unreasonably funny.",
        ],
      },
      {
        heading: "The moment it clicks",
        paragraphs: [
          "By day three, if you are lucky, comes a small recognition. A calf who would not let you near now takes a leaf from your hand. A senior cow turns toward your voice before you touch her. You have not won her trust in the way a film would show; you have simply been the person with food at the same time each morning until your presence became part of the day.",
          "We ask volunteers for one shift a week over at least a month because that is the smallest unit in which a cow can begin to know you. Single-day volunteers are welcome and useful, but they usually leave with a different kind of experience: a glimpse rather than a relationship.",
        ],
      },
      {
        heading: "What we ask",
        paragraphs: [
          "Come on time. Wear closed shoes. Leave your phone in your pocket unless you are on the photography team. Tell a caretaker if you feel unwell. Do not enter a pen alone. Do not feed anything without asking. These rules are the reason our volunteers stay safe and our cows stay calm.",
          "And come back. The work is repetitive by design. That is where the value is.",
        ],
      },
    ],
  },
  {
    slug: "what-we-cook-for-a-senior-cow",
    title: "What we cook for a senior cow at 6 in the morning",
    excerpt:
      "Kamadhenu gets a warm mash, softened fibre and a supplement schedule. A small window into the kitchen that keeps our seniors eating.",
    category: "Cow Care",
    date: "2026-07-30",
    author: "Sunita Devi",
    readTime: "4 min read",
    image: {
      ...images.cowBlueSky,
      alt: "An older cow standing calmly in the morning sun",
    },
    sections: [
      {
        paragraphs: [
          "There is a small kitchen at the back of the senior barn, with two gas burners that are older than most of our volunteers. By six in the morning, it smells of warm mash: cracked maize, wheat bran, softened dry fodder, a little jaggery for palatability and a mineral mix prescribed for the cow in question.",
          "The recipe is not fixed. Kamadhenu, eleven, needs a softer mix and extra calcium. Surabhi, thirteen, eats very slowly and has to be fed in a quiet part of the yard. A sick cow may need smaller meals more often. The kitchen is not decoration; it is how older animals continue to thrive on a diet that a young cow could eat without help.",
        ],
      },
      {
        heading: "Why eating is a medical event",
        paragraphs: [
          "A cow's own metabolism is tuned to regular intake. If she stops eating for more than a day, rumen function suffers, and the problem can compound quickly. So appetite is our canary: the first thing we check, the first thing we record, and the first thing we call a veterinarian about if it changes.",
          "For senior cows, smaller, more frequent meals are gentler. We also add warm water to soften the fibre and keep water intake stable. None of this is exotic medicine. It is consistent, patient husbandry.",
        ],
      },
      {
        heading: "The people behind the mash",
        paragraphs: [
          "Our kitchen team is three women from Moinalabad village who have worked here between four and eight years. They know each cow's preferences and quirks. The animals know the sound of their voices. This is not incidental: it is the actual practice of care.",
          "Supporting a senior cow costs more than a young one, and the details are not dramatic. It is the cost of extra labour, extra bedding, extra vet visits and better ingredients. If you sponsor a senior, you are funding a very dedicated kitchen.",
        ],
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function relatedPosts(slug: string, limit = 3): Post[] {
  return posts.filter((post) => post.slug !== slug).slice(0, limit);
}

export const postCategories: string[] = [
  "All",
  ...Array.from(new Set(posts.map((post) => post.category))),
];