import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { amenities, faq, rooms, type Feature, type Photo, type Room } from "@/data/resort";
import { Picture } from "./photo";

export function Banner({
  title,
  image,
  label = "Vireya Resort & Spa",
}: {
  title: string;
  image: Photo;
  label?: string;
}) {
  return (
    <section className="banner">
      <Picture name={image} hero />
      <div>
        <div className="eyebrow decorated">{label}</div>
        <h1>{title}</h1>
      </div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="text-link" href={href}>
      {children} <ArrowRight size={19} />
    </Link>
  );
}

export function Intro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="intro">
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

export function Split({
  image,
  label,
  title,
  children,
  flip = false,
}: {
  image: Photo;
  label: string;
  title: React.ReactNode;
  children: React.ReactNode;
  flip?: boolean;
}) {
  return (
    <section className={"split container space" + (flip ? " flip" : "")}>
      <div className="split-photo">
        <Picture name={image} sizes="(max-width: 970px) 110vw, 74vw" />
      </div>
      <div className="prose">
        <div className="eyebrow">{label}</div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function FeatureCards({ items, path }: { items: Feature[]; path: string }) {
  return (
    <div className="features">
      {items.map((item) => (
        <Link key={item.slug} className="card" href={path + "/" + item.slug}>
          <div className="card-image">
            <Picture name={item.photo} sizes="(max-width: 720px) 115vw, 46vw" />
          </div>
          <div className="card-title">
            <h3>{item.title}</h3>
            <ArrowUpRight />
          </div>
          <p>{item.intro}</p>
        </Link>
      ))}
    </div>
  );
}

export function RoomCards({ items = rooms }: { items?: Room[] }) {
  return (
    <div className="room-grid">
      {items.map((room) => (
        <Link className="card" href={"/rooms/" + room.slug} key={room.slug}>
          <div className="card-image">
            <Picture name={room.photo} />
          </div>
          <div className="card-title">
            <h3>{room.title}</h3>
            <ArrowUpRight />
          </div>
          <div className="room-facts">
            {room.size} m² <span /> Up to {room.capacity} guests <span /> From ${room.rate} per night
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="checklist">
      {items.map((item) => (
        <li key={item}>
          <Check size={17} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function AmenitiesList() {
  return (
    <div className="amenity-list">
      {amenities.map(([title, text], i) => (
        <div key={title}>
          <div className="eyebrow">0{i + 1}</div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export function Questions({ all = false }: { all?: boolean }) {
  return (
    <div className="questions">
      {faq.slice(0, all ? faq.length : 4).map(([question, answer]) => (
        <details key={question} name="questions">
          <summary>
            {question}
            <Plus size={20} />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Invitation({ contact = false }: { contact?: boolean }) {
  return (
    <aside className="invite">
      <h2>{contact ? "How can we help?" : "Your stay at Vireya"}</h2>
      <Link className="btn" href={contact ? "/contact" : "/booking"}>
        {contact ? "Contact us" : "Book a Stay"} <ArrowUpRight size={18} />
      </Link>
    </aside>
  );
}
