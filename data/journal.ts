import type { Feature, Photo } from "./resort";

export interface Story extends Feature {
  category: string;
  date: string;
  second: Photo;
  sections: [string, string][];
  link: [string, string];
}

export const stories: Story[] = [
  {
    slug: "a-day-in-uluwatu",
    title: "A slow day in Uluwatu",
    photo: "coast",
    second: "sail",
    category: "Island guide",
    date: "10 October 2026",
    intro:
      "Leave a little space in the itinerary. Some of the best hours on this stretch of coast happen between plans.",
    sections: [
      [
        "Before the beach wakes up",
        "At first light, the only footprints in the sand are usually those of surfers. Start with coffee on the terrace and watch the horizon turn from grey to pearl. Ask your host about the tide before heading down to Suluban. At low water, the narrow opening between the rocks gives way to a surprisingly wide patch of sand.",
      ],
      [
        "A long lunch in the shade",
        "On the way back, stop for a cold coconut at a roadside stall. Take the seat nearest the kitchen at a small warung and order the nasi campur. A scoop of rice arrives surrounded by a little of whatever the cook made that morning. Leave time for a swim and an hour on the daybed when you get back.",
      ],
      [
        "Look back at the land",
        "By mid-afternoon, head across to the harbour for the sunset sail. From a distance the stone walls look like folds in a bolt of cream fabric. Try to pick out your room among the trees. Chances are you’ll spot the long blue line of the pool first.",
      ],
    ],
    link: ["Explore the sunset sail", "/experiences/sunset-sail"],
  },
  {
    slug: "at-the-sambal-table",
    title: "At the sambal table",
    photo: "kitchen",
    second: "food",
    category: "Food & culture",
    date: "22 August 2026",
    intro: "A stone mortar, a basket of aromatics and the small bowl that disappears first at Sela.",
    sections: [
      [
        "The first sound of the kitchen",
        "Long before the first breakfast order, there’s a steady scrape coming from the open kitchen. Our cooks are crushing chillies against a wide stone mortar. The stone catches the skins and tears them into small, uneven pieces. In those rough edges there’s room for the lime juice to settle.",
      ],
      [
        "Something bright beside the fire",
        "For fish straight off the grill, the team makes sambal matah. Here the mortar stays on the shelf. Shallots, lemongrass and lime leaves are cut as thinly as possible, then tossed with chilli and fragrant coconut oil. The bowl goes straight to the table while the shallots still have a little bite.",
      ],
      [
        "Make it yours",
        "In the garden kitchen class we set out three small bowls for each cook. Try a little more lime in one and an extra pinch of salt in another. Taste each with a spoon of plain rice. By lunch, even guests who started with the same basket of ingredients have made something different.",
      ],
    ],
    link: ["Join the kitchen class", "/experiences/balinese-kitchen"],
  },
  {
    slug: "morning-rituals",
    title: "The first hour of the day",
    photo: "yoga",
    second: "spa",
    category: "Wellness",
    date: "16 June 2026",
    intro:
      "Our yoga host shares a morning routine that travels home with you, even when the sea is a long way away.",
    sections: [
      [
        "Start with a sound",
        "In the pavilion there’s a moment before class when everyone is finding a mat and the sea is just audible over the rustle of leaves. Sit down for a minute and listen for the sound furthest away from you. Then listen for the closest one. At home it might be a passing train and the click of a kettle.",
      ],
      [
        "A short walk",
        "There are two ways back from the deck. Take the garden path. A fine mist often clings to the leaves at this hour, and if the wind is right you can smell ginger before you see it. We like to make the same small journey each day and notice one thing that has changed.",
      ],
      [
        "Breakfast without a clock",
        "Our favourite table is at the far end of Sela, where a frangipani branch reaches over the balustrade. Order a pot of tea and leave the phone in your room. The ritual to take home is simple. Give one part of the morning your full attention before opening the day to everyone else.",
      ],
    ],
    link: ["Visit the spa", "/wellness"],
  },
];
