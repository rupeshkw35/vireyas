"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { reviews } from "@/data/resort";
import { TextLink } from "./sections";

export function Reviews() {
  const [index, setIndex] = useState(0);
  const [quote, name, room] = reviews[index];
  return (
    <section className="reviews space">
      <div className="container">
        <div className="eyebrow">Guest stories</div>
        <div key={index} className="fade" aria-live="polite">
          <blockquote>“{quote}”</blockquote>
          <p>
            {name} · {room}
          </p>
        </div>
        <div className="review-controls">
          <button
            className="round"
            aria-label="Previous review"
            onClick={() => setIndex((index + reviews.length - 1) % reviews.length)}
          >
            <ArrowLeft />
          </button>
          <TextLink href="/testimonials">All guest stories</TextLink>
          <button
            className="round"
            aria-label="Next review"
            onClick={() => setIndex((index + 1) % reviews.length)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
