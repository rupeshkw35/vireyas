"use client";

import { useState } from "react";
import { Picture } from "./photo";
import { TextLink } from "./sections";

const facilities = [
  {
    title: "Dining at Sela",
    image: "dining",
    copy: "Pull up a chair beneath the lanterns. Our chefs cook over coconut charcoal, pairing the day’s catch with herbs from the garden and sambal made every morning.",
    href: "/dining",
    action: "Explore dining",
  },
  {
    title: "Garden spa",
    image: "spa",
    copy: "A path through the frangipani leads to our treatment rooms. Slow down with a Balinese massage or settle into a pavilion for two.",
    href: "/wellness",
    action: "View treatments",
  },
  {
    title: "Infinity pool",
    image: "horizon",
    copy: "Start the day with laps along the cliff edge. Come back in the late afternoon for a shady lounger and a view of the sun slipping into the sea.",
    href: "/amenities",
    action: "View amenities",
  },
  {
    title: "Weddings & events",
    image: "wedding",
    copy: "Say your vows above the ocean, then gather your favourite people for dinner under the lights at Sela. Our planner will help with every detail.",
    href: "/services/weddings",
    action: "Plan an event",
  },
] as const;

export function Facilities() {
  const [active, setActive] = useState(0);
  return (
    <section className="container space split flip facilities">
      <div className="split-photo">
        <Picture name={facilities[active].image} key={active} sizes="(max-width: 1050px) 110vw, 80vw" />
      </div>
      <div className="prose">
        <div className="eyebrow">Around the resort</div>
        <h2>
          Life at <em>Vireya</em>
        </h2>
        {facilities.map((item, i) => (
          <div key={item.title} className="facility">
            <h3>
              <button
                aria-expanded={active === i}
                aria-controls={"facility-" + i}
                disabled={i === active}
                onClick={() => setActive(i)}
              >
                <span>0{i + 1}</span>
                {item.title}
                <span aria-hidden="true">{i === active ? "−" : "+"}</span>
              </button>
            </h3>
            <div className="fade" id={"facility-" + i} hidden={active !== i}>
              <p>{item.copy}</p>
              <TextLink href={item.href}>{item.action}</TextLink>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
