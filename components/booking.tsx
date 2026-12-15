"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { rooms, type Room } from "@/data/resort";
import {
  emptyStay,
  formatDate,
  fromQuery,
  nights,
  quote,
  toQuery,
  validStay,
  type Stay,
} from "@/lib/stay";
import { GuestForm } from "./guest-form";
import { Picture } from "./photo";
import { StaySearch, guestLabel } from "./stay-search";

function Summary({ stay, room }: { stay: Stay; room: Room }) {
  const { discount, subtotal, total } = quote(stay, room.rate);
  return (
    <aside className="facts summary">
      <div className="summary-photo">
        <Picture name={room.photo} />
      </div>
      <h3>{room.title}</h3>
      <p>
        {formatDate(stay.arrival)} – {formatDate(stay.departure)}
      </p>
      <p>{guestLabel(stay)}</p>
      <dl>
        <div>
          <dt>
            {nights(stay)} × ${room.rate}
          </dt>
          <dd>${subtotal}</dd>
        </div>
        {discount > 0 && (
          <div>
            <dt>Long stay · 15%</dt>
            <dd>−${discount}</dd>
          </div>
        )}
        <div>
          <dt>Total (USD)</dt>
          <dd>
            <strong>${total}</strong>
          </dd>
        </div>
      </dl>
      <small>Includes daily breakfast, taxes and service.</small>
    </aside>
  );
}

function Availability({ stay, preferred }: { stay: Stay; preferred?: Room }) {
  const [options, setOptions] = useState<string[]>();
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<Room>();
  const [receipt, setReceipt] = useState("");
  const [revision, setRevision] = useState(0);
  const query = toQuery(stay);
  useEffect(() => {
    const abort = new AbortController();
    fetch("/api/availability?" + query, { signal: abort.signal })
      .then((response) => {
        if (!response.ok) throw Error();
        return response.json();
      })
      .then((data) => setOptions(data.rooms))
      .catch(() => {
        if (!abort.signal.aborted) setFailed(true);
      });
    return () => abort.abort();
  }, [query, revision]);

  function refresh() {
    setFailed(false);
    setSelected(undefined);
    setOptions(undefined);
    setRevision((n) => n + 1);
  }
  function focusResults() {
    requestAnimationFrame(() => document.getElementById("results")?.scrollIntoView({ block: "start" }));
  }
  if (selected)
    return (
      <div className="detail checkout">
        {receipt ? (
          <div className="notice" role="status">
            <CircleCheck />
            <h2>Reservation confirmed</h2>
            <p>
              Your reference is <strong>{receipt}</strong>. Save it for your arrival or any changes.
            </p>
            <p>Check-in is from 3 pm, and check-out is by noon. No payment has been collected.</p>
            <Link href="/contact?topic=booking" className="text-link">
              Contact the resort <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <GuestForm
            reservation={{ ...stay, room: selected.slug }}
            onConfirm={({ reference }) => {
              setReceipt(reference);
              focusResults();
            }}
            onBack={() => {
              refresh();
              focusResults();
            }}
          />
        )}
        <Summary stay={stay} room={selected} />
      </div>
    );
  if (failed)
    return (
      <div role="alert">
        We couldn’t check availability.{" "}
        <button className="text-link" onClick={refresh}>
          Try again
        </button>
      </div>
    );
  if (!options) return <p role="status">Checking available rooms…</p>;
  const available = rooms
    .filter((r) => options.includes(r.slug))
    .sort((a, b) => Number(b === preferred) - Number(a === preferred));
  const length = nights(stay);
  return (
    <>
      <h2>{available.length ? "Available stays" : "No matching stays"}</h2>
      <p>
        {formatDate(stay.arrival)} – {formatDate(stay.departure)} · {length}{" "}
        {length === 1 ? "night" : "nights"} · {guestLabel(stay)}
      </p>
      {preferred && !options.includes(preferred.slug) && (
        <p>The {preferred.title} is unavailable for these dates and guests.</p>
      )}
      {!available.length && (
        <p>
          Please try different dates or{" "}
          <Link className="text-link" href="/contact">
            contact us
          </Link>{" "}
          for help.
        </p>
      )}
      {available.map((r) => (
        <div key={r.slug} className="result">
          <div className="result-photo">
            <Picture name={r.photo} sizes="(max-width:720px) 90vw, 340px" />
          </div>
          <div>
            <h3>{r.title}</h3>
            <p>
              {r.size} m² · Up to {r.capacity} guests · {r.bed}
            </p>
            <p>{r.intro}</p>
            <Link className="text-link" href={"/rooms/" + r.slug}>
              Room details <ArrowRight size={16} />
            </Link>
          </div>
          <div className="price">
            <h3>${quote(stay, r.rate).total}</h3>
            <small>USD total · Tax included</small>
            {length >= 5 && <small>15% saving applied</small>}
            <button
              className="btn"
              onClick={() => {
                setSelected(r);
                focusResults();
              }}
            >
              Select room <ArrowRight size={17} />
            </button>
          </div>
        </div>
      ))}
    </>
  );
}

export function Booking() {
  const search = useSearchParams();
  const router = useRouter();
  const query = fromQuery(search);
  const ready = validStay(query);
  const preferred = rooms.find((r) => r.slug === search.get("room"));
  const [version, setVersion] = useState(0);
  const [changed, setChanged] = useState(false);
  function check(stay: Stay) {
    setVersion((n) => n + 1);
    setChanged(false);
    router.replace("/booking?" + toQuery(stay) + (preferred ? "&room=" + preferred.slug : ""), {
      scroll: false,
    });
  }
  return (
    <section className="container space booking">
      <StaySearch
        key={search.toString()}
        initial={ready ? query : emptyStay}
        onSearch={check}
        onEdit={() => setChanged(true)}
      />
      <div id="results" key={search.toString() + ":" + version}>
        {ready && !changed ? (
          <Availability stay={query} preferred={preferred} />
        ) : (
          <div className="booking-help">
            <h2>{changed ? "Check your new dates" : preferred ? preferred.title : "Plan your stay"}</h2>
            <p>
              Choose your dates and guests, then check availability for a single room or villa. For
              multiple rooms, please <Link href="/contact">contact our hosts</Link>.
            </p>
            <p>Daily breakfast is included. Stay five nights or more to save 15%.</p>
          </div>
        )}
      </div>
    </section>
  );
}
