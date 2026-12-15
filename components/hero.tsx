"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { resort, slides } from "@/data/resort";
import { Picture } from "./photo";
import { StaySearch } from "./stay-search";

export function Hero() {
  const [active, setActive] = useState(0);
  const start = useRef(0);
  const slide = slides[active];
  function move(step: number) {
    setActive((i) => (i + step + slides.length) % slides.length);
  }
  return (
    <section className="hero" aria-label="Discover Vireya" aria-roledescription="carousel">
      <div className="hero-images">
        {slides.map(({ photo }, i) => (
          <div key={photo} className={active === i ? "current" : ""} aria-hidden={active !== i}>
            {i === 0 ? (
              <picture>
                <source media="(max-aspect-ratio: 4/5)" srcSet="/images/mobile.webp" />
                <Picture name={photo} hero />
              </picture>
            ) : (
              <Picture name={photo} sizes="100vw" />
            )}
          </div>
        ))}
      </div>
      <div
        className="hero-main"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = start.current - e.changedTouches[0].clientX;
          if (Math.abs(d) > 60) move(d > 0 ? 1 : -1);
        }}
      >
        <button className="round prev" onClick={() => move(-1)} aria-label="Previous slide">
          <ArrowLeft />
        </button>
        <div className="hero-copy" aria-live="polite">
          <div className="eyebrow decorated">{resort.location}</div>
          <div key={active} className="fade">
            <h1>
              {slide.title} <em>{slide.accent}</em>
            </h1>
            <p>{slide.tagline}</p>
          </div>
          <div className="indicators">
            {slides.map((s, i) => (
              <button
                key={s.photo}
                onClick={() => setActive(i)}
                aria-label={"Show slide " + (i + 1)}
                aria-pressed={active === i}
              />
            ))}
          </div>
        </div>
        <button className="round next" onClick={() => move(1)} aria-label="Next slide">
          <ArrowRight />
        </button>
      </div>
      <StaySearch />
      <a href="#welcome" className="scroll-link">
        <ArrowDown size={17} /> Scroll to explore
      </a>
    </section>
  );
}
