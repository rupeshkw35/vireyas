"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { type Photo, photos } from "@/data/resort";
import { Picture } from "./photo";

const sets: Record<string, Photo[]> = {
  Resort: ["horizon", "aerial", "coast", "wedding"],
  Stay: ["garden", "suite", "villa", "residence"],
  Dining: ["dining", "food", "supper", "kitchen"],
  Experiences: ["yoga", "sail", "spa"],
};

export function Gallery() {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const images = filter === "All" ? Object.values(sets).flat() : sets[filter];
  const move = (step: number) => setIndex((i) => (i + step + images.length) % images.length);
  return (
    <section className="container space">
      <div className="filters">
        {["All", ...Object.keys(sets)].map((key) => (
          <button
            key={key}
            onClick={() => {
              setIndex(0);
              setFilter(key);
            }}
            aria-pressed={filter === key}
          >
            {key}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {images.map((name, i) => (
          <button
            key={name}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Picture name={name} />
            <Expand size={19} />
          </button>
        ))}
      </div>
      <dialog
        className="lightbox"
        ref={dialog}
        aria-label="Gallery viewer"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <button className="close" aria-label="Close viewer" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <button className="round prev" aria-label="Previous photo" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <figure>
          <div>
            <Picture name={images[index]} sizes="100vw" />
          </div>
          <figcaption aria-live="polite">
            {photos[images[index]]} · {index + 1} / {images.length}
          </figcaption>
        </figure>
        <button className="round next" aria-label="Next photo" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </dialog>
    </section>
  );
}
