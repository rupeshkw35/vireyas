export const photos = {
  horizon: "Lanterns by the infinity pool at sunset",
  suite: "The Ocean Suite looking out to sea",
  dining: "The terrace at Sela after sunset",
  aerial: "The resort above the limestone cliffs of Uluwatu",
  garden: "Sunlight through the Garden Room canopy",
  villa: "Private pool and pavilion at the Pool Villa",
  residence: "The open lounge of the Cliff Residence",
  spa: "Twin treatment beds in the garden spa",
  sail: "A wooden sailing boat off the Bukit coast",
  kitchen: "Grinding fresh spices for Balinese sambal",
  yoga: "Morning meditation in the ocean pavilion",
  wedding: "The cliff lawn dressed for a wedding",
  car: "A private car at the arrival pavilion",
  supper: "A private table for two overlooking the sea",
  food: "Grilled fish with fresh sambal at Sela",
  coast: "A quiet morning on the beach in Uluwatu",
};

export type Photo = keyof typeof photos;

export const resort = {
  name: "Vireya Resort & Spa",
  location: "Uluwatu, Bali",
  office: "US reservations office",
  address: "1840 Palm Cove Lane, Miami Beach, FL 33139, USA",
  email: "info@xyz.com",
  phone: "+1 000-000-000",
};

export const phoneHref = "tel:" + resort.phone.replace(/[^+\d]/g, "");

export const slides = [
  {
    photo: "horizon",
    title: "Where Time",
    accent: "Slows",
    tagline: "A secluded clifftop sanctuary above the Indian Ocean.",
  },
  {
    photo: "suite",
    title: "Wake to the",
    accent: "Ocean",
    tagline: "Sunlit suites and private villas on the edge of Uluwatu.",
  },
  {
    photo: "dining",
    title: "A Taste of",
    accent: "Bali",
    tagline: "Fresh island produce, a wood fire and a table by the sea.",
  },
  {
    photo: "aerial",
    title: "Beyond the",
    accent: "Palms",
    tagline: "Discover quiet coves and the wild beauty of the Bukit coast.",
  },
] as const;

export interface Feature {
  title: string;
  photo: Photo;
  slug: string;
  intro: string;
}

export interface Room extends Feature {
  capacity: number;
  size: number;
  bed: string;
  rate: number;
  stock: number;
  story: string;
  features: string[];
}

export const rooms: Room[] = [
  {
    title: "Garden Room",
    photo: "garden",
    slug: "garden-room",
    capacity: 2,
    size: 54,
    bed: "1 king bed",
    rate: 265,
    stock: 12,
    intro: "A four-poster bed and a leafy terrace hidden among the palms.",
    story:
      "Tucked behind a low stone wall, each room opens onto a pocket of tropical garden. Take your first coffee outside, just a short walk from breakfast at Sela. A canopy of fine cotton hangs over the bed, and the bathroom opens to a private rain shower.",
    features: [
      "Enclosed garden terrace",
      "Outdoor rain shower",
      "Four-poster bed",
      "Step-free rooms on request",
    ],
  },
  {
    title: "Ocean Suite",
    photo: "suite",
    slug: "ocean-suite",
    capacity: 3,
    size: 86,
    bed: "1 king bed + daybed",
    rate: 395,
    stock: 8,
    intro: "Open the doors to an uninterrupted sweep of sea and sky.",
    story:
      "The suite occupies the upper terrace, high enough to see the fishing boats come in over the tops of the trees. An airy sitting area leads to a private balcony and plunge pool. We can turn the daybed into a third bed while you’re out at dinner.",
    features: ["Ocean-facing balcony", "Plunge pool", "Deep soaking tub", "Convertible daybed"],
  },
  {
    title: "Pool Villa",
    photo: "villa",
    slug: "pool-villa",
    capacity: 2,
    size: 142,
    bed: "1 king bed",
    rate: 585,
    stock: 6,
    intro: "A private pool, shaded daybed and a pavilion for two.",
    story:
      "Follow a path of hand-cut stone to your own courtyard. Swim from the bedroom to the shade of a frangipani tree, then spend the afternoon reading under the pavilion roof. Ask your host to set breakfast beside the water.",
    features: [
      "Eight-metre private pool",
      "Poolside breakfast",
      "Open-air lounge",
      "Personal villa host",
    ],
  },
  {
    title: "Cliff Residence",
    photo: "residence",
    slug: "cliff-residence",
    capacity: 6,
    size: 280,
    bed: "2 king beds + 2 singles",
    rate: 965,
    stock: 2,
    intro: "Two generous bedrooms and a shared terrace right above the surf.",
    story:
      "Designed for families and friends, the residence brings everyone together around a long timber dining table. Both bedrooms have their own bathroom and room for a single bed. Your host can arrange a cook for a long lunch or a car for an afternoon on the peninsula.",
    features: [
      "Two en-suite bedrooms",
      "Private infinity pool",
      "Dining terrace for six",
      "Personal villa host",
    ],
  },
];

export interface Activity extends Feature {
  detail: string;
  facts: [string, string][];
  second: Photo;
  include: string[];
}

export const services: Activity[] = [
  {
    title: "Airport Transfers",
    photo: "car",
    slug: "airport-transfers",
    second: "aerial",
    intro: "A private car and a familiar face at the arrivals gate.",
    detail:
      "Send your flight number and arrival time to our hosts before you travel. Your driver will follow your flight and meet you outside arrivals at Denpasar airport. For the journey home, we’ll suggest a departure time based on traffic and help with luggage.",
    facts: [
      ["Journey", "Approximately 60–90 minutes"],
      ["Rate", "$55 per car, each way"],
      ["Capacity", "Up to four guests"],
    ],
    include: [
      "Flight monitoring",
      "Chilled water on board",
      "Child seats on request",
      "Larger vehicles by arrangement",
    ],
  },
  {
    title: "Private Dining",
    photo: "supper",
    slug: "private-dining",
    second: "food",
    intro: "An evening for two, with a table set wherever the view takes you.",
    detail:
      "Choose the cliff garden or your villa terrace. Over four courses, our chef pairs local seafood with produce from the highlands. Let us know what you love to eat and which ingredients to leave out. When it rains, dinner moves to a covered pavilion.",
    facts: [
      ["Seating", "6 pm or 7.30 pm"],
      ["Rate", "$145 per guest"],
      ["Notice", "48 hours ahead"],
    ],
    include: [
      "A seasonal four-course menu",
      "A dedicated server",
      "Candlelight and fresh flowers",
      "Vegetarian menus on request",
    ],
  },
  {
    title: "Weddings & Events",
    photo: "wedding",
    slug: "weddings",
    second: "dining",
    intro: "Gather on the cliff lawn for a ceremony with the ocean behind you.",
    detail:
      "From the first walk through the grounds to the last dance, one planner stays with you. Begin with vows under a floral arch and move into the restaurant for a long table dinner. We also host family milestones, retreats and intimate celebrations.",
    facts: [
      ["Guests", "Up to 60"],
      ["Venues", "Cliff lawn and Sela"],
      ["Rates", "Tailored proposal"],
    ],
    include: [
      "Dedicated planner",
      "Menu tasting for two",
      "Local floral design",
      "Covered reception space",
    ],
  },
];

export const experiences: Activity[] = [
  {
    title: "Sunset Sail",
    photo: "sail",
    slug: "sunset-sail",
    second: "coast",
    intro: "See the limestone headlands of the Bukit Peninsula from the water.",
    detail:
      "Step aboard a wooden sailing boat in Jimbaran and follow the curve of the coast with a local skipper. Hand around small plates of fruit and grilled corn as the sun drops low. Your car will be waiting at the harbour for the return to Vireya.",
    facts: [
      ["Departure", "3.30 pm from reception"],
      ["Duration", "Four hours with transfers"],
      ["Rate", "$120 per person"],
    ],
    include: [
      "Return car to the harbour",
      "Local skipper and crew",
      "Snacks and soft drinks",
      "Weather-dependent departures",
    ],
  },
  {
    title: "Balinese Kitchen",
    photo: "kitchen",
    slug: "balinese-kitchen",
    second: "food",
    intro: "Make a spice paste by hand and sit down to a lunch you’ve cooked.",
    detail:
      "Join a Sela chef in the garden kitchen to smell, taste and grind the aromatics that go into a base genep spice paste. Wrap fish or tofu in a banana leaf and fold coconut through greens for a warm salad. Finish at the communal table with a plate of everything.",
    facts: [
      ["When", "Tuesday and Friday, 10 am"],
      ["Duration", "Three hours"],
      ["Rate", "$65 per person"],
    ],
    include: [
      "Hands-on cooking lesson",
      "All ingredients and equipment",
      "Lunch at the garden table",
      "A recipe booklet to take home",
    ],
  },
  {
    title: "Morning Yoga",
    photo: "yoga",
    slug: "morning-yoga",
    second: "spa",
    intro: "Find a place on the teak deck as the first light reaches the sea.",
    detail:
      "Start with a few minutes of seated breathing before moving through a gentle sequence of standing and floor poses. The class is small enough for our teacher to offer individual variations. Stay on the deck afterwards for ginger tea.",
    facts: [
      ["When", "Daily at 7 am"],
      ["Duration", "60 minutes"],
      ["Rate", "Included in your stay"],
    ],
    include: [
      "All levels welcome",
      "Mats, blocks and straps",
      "Small group of eight",
      "Fresh ginger tea",
    ],
  },
];

export const amenities: [string, string][] = [
  [
    "Infinity pool",
    "Swim above the surf from 7 am to 7 pm. Towels and shaded loungers are waiting on the deck.",
  ],
  ["Garden spa", "Book a single or couples treatment between 9 am and 8 pm in our garden pavilions."],
  ["Breakfast at Sela", "A choice of Indonesian and continental plates is included from 7 to 11 am."],
  ["Fitness studio", "Free weights, cardio machines and space to stretch, open from 6 am to 10 pm."],
  ["Resort Wi-Fi", "Connect in every room, on the restaurant terrace and by the pool at no extra cost."],
  [
    "Guest hosts",
    "Reach the front desk around the clock for transfers, local advice or in-room dining.",
  ],
];

export const reviews = [
  [
    "We had plans for every day of the week. By Tuesday we’d traded most of them for long breakfasts on the terrace and one more swim before sunset.",
    "Elena & James",
    "Pool Villa",
  ],
  [
    "Our host remembered which fruit our daughter loved. On our last morning there was a little bag of mangosteens for the road.",
    "Priya Raman",
    "Cliff Residence",
  ],
  [
    "I woke early enough to watch the fishing boats from bed. The morning class on the deck was the highlight of my trip.",
    "Mia Chen",
    "Ocean Suite",
  ],
  [
    "A stone path, a wooden door and our own small jungle. We could hear birds in the courtyard even with the curtains closed.",
    "Theo Martin",
    "Garden Room",
  ],
  [
    "The chef joined us at dinner to explain the spices we’d bought in the market. We still make her sambal on Sundays.",
    "Sophie & Anna",
    "Ocean Suite",
  ],
];

export const faq = [
  [
    "When can I check in and check out?",
    "Check-in begins at 3 pm and check-out is by noon, Bali time. You’re welcome to leave your luggage with our hosts and enjoy the pool if you arrive early.",
  ],
  [
    "Is breakfast included in my stay?",
    "Yes. Daily breakfast at Sela is included for all registered guests. Villa and residence guests may also have it served on their terrace.",
  ],
  [
    "Can you arrange airport transfers?",
    "Yes, we offer private transfers from Ngurah Rai International Airport for $55 per car each way. Please share your flight details at least 24 hours before arrival.",
  ],
  [
    "How can I change or cancel a booking?",
    "Send your reservation reference through the contact page. Flexible bookings may be changed or cancelled without charge up to 48 hours before check-in. Later cancellations incur the first night’s rate.",
  ],
  [
    "Which rooms are best for families?",
    "The Ocean Suite sleeps three with a daybed. The two-bedroom Cliff Residence sleeps up to six. Include children in your guest count and let us know if you need a cot.",
  ],
  [
    "Is there step-free access?",
    "Step-free routes connect reception, Sela and selected Garden Rooms. Some cliff paths and the yoga deck have stairs. Please contact us before booking so we can plan a suitable route with you.",
  ],
  [
    "Can the kitchen accommodate dietary requests?",
    "Share preferences or allergies before you arrive so a chef can discuss ingredients and preparation with you. Vegetarian and plant-based dishes are available at every meal.",
  ],
  [
    "Do I pay when I book?",
    "There is no advance payment for direct reservations. Rates are shown in US dollars with taxes and service included. Settle your account at the resort in Indonesian rupiah.",
  ],
];
