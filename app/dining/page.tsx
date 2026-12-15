import { Banner, Split, TextLink } from "@/components/sections";

export const metadata = {
  title: "Dining at Sela",
  description:
    "Breakfast, lunch and dinner overlooking the Indian Ocean at Sela, our open-air restaurant in Uluwatu.",
};

const menu = [
  [
    "Breakfast",
    "7–11 am",
    "Black rice pudding, coconut cream, mango",
    "Garden omelette, sourdough, chilli butter",
    "Bubur ayam with ginger and crisp shallots",
  ],
  [
    "Lunch",
    "Noon–3 pm",
    "Green papaya salad with toasted peanuts",
    "Chicken satay, rice cakes, cucumber",
    "Banana leaf tofu with lemon basil",
  ],
  [
    "Dinner",
    "6–10 pm",
    "Charcoal snapper with sambal matah",
    "Slow-cooked duck, urap and turmeric rice",
    "Pandan custard, palm sugar and lime",
  ],
];

export default function Dining() {
  return (
    <>
      <Banner image="dining" title="Dining at Sela" label="The clifftop restaurant" />
      <Split image="food" label="From our kitchen" title="The catch of the day">
        <p>
          The boats come in at Jimbaran each morning. By lunch, fresh fish is on the grill at Sela,
          served with a spoonful of sharp shallot sambal and a wedge of lime.
        </p>
        <p>
          Our open-air terrace welcomes hotel guests and visitors. For a seat at the edge of the cliff at
          sunset, reserve a table in advance.
        </p>
        <TextLink href="/contact?topic=sela">Request a table</TextLink>
      </Split>
      <section className="sand space">
        <div className="container">
          <div className="section-head">
            <h2>A taste of the menu</h2>
          </div>
          <div className="features">
            {menu.map(([meal, time, ...dishes]) => (
              <div key={meal}>
                <div className="eyebrow">{time}</div>
                <h3>{meal}</h3>
                <ul className="menu-list">
                  {dishes.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Split image="supper" label="Private dining" title="Just the two of you" flip>
        <p>
          A table beneath the trees, your own four-course menu and the last light of the day on the
          water. Choose a garden setting or dine in your villa.
        </p>
        <TextLink href="/services/private-dining">Plan a private dinner</TextLink>
      </Split>
    </>
  );
}
