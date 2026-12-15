"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  UsersRound,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { emptyStay, formatDate, maxGuests, shiftDate, today, toQuery, type Stay } from "@/lib/stay";

type Field = "arrival" | "departure" | "guests";
const fields = [
  ["arrival", "Check-in", CalendarDays],
  ["departure", "Check-out", CalendarDays],
  ["guests", "Guests", UsersRound],
] as const;

function Calendar({
  field,
  stay,
  choose,
}: {
  field: "arrival" | "departure";
  stay: Stay;
  choose: (d: string) => void;
}) {
  const first = field === "departure" && stay.arrival ? shiftDate(stay.arrival, 1) : today();
  const [page, setPage] = useState((stay[field] || first).slice(0, 7) + "-01");
  const start = new Date(page + "T00:00:00Z");
  const next = shiftDate(page, 32).slice(0, 7) + "-01";
  const days = new Date(shiftDate(next, -1)).getUTCDate();
  return (
    <>
      <div className="calendar-heading">
        <button
          aria-label="Previous month"
          disabled={page.slice(0, 7) <= first.slice(0, 7)}
          onClick={() => setPage(shiftDate(page, -1).slice(0, 7) + "-01")}
        >
          <ChevronLeft />
        </button>
        <strong aria-live="polite">
          {start.toLocaleString("en-GB", { timeZone: "UTC", month: "long", year: "numeric" })}
        </strong>
        <button aria-label="Next month" onClick={() => setPage(next)}>
          <ChevronRight />
        </button>
      </div>
      <div className="calendar-days">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <span key={d}>{d}</span>
        ))}
        {Array.from({ length: days }, (_, i) => {
          const date = shiftDate(page, i);
          return (
            <button
              key={date}
              style={i === 0 ? { gridColumnStart: start.getUTCDay() + 1 } : undefined}
              disabled={date < first}
              aria-pressed={stay.arrival === date || stay.departure === date}
              className={date > stay.arrival && date < stay.departure && stay.arrival ? "between" : ""}
              onClick={() => choose(date)}
              aria-label={formatDate(date, true)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </>
  );
}

export function guestLabel({ adults, children }: Stay) {
  return (
    adults +
    " Adult" +
    (adults > 1 ? "s" : "") +
    (children ? ", " + children + (children > 1 ? " Children" : " Child") : "")
  );
}

export function StaySearch({
  initial = emptyStay,
  room,
  onSearch,
  onEdit,
}: {
  initial?: Stay;
  room?: string;
  onSearch?: (s: Stay) => void;
  onEdit?: () => void;
}) {
  const [stay, update] = useState(initial);
  function setStay(next: Stay) {
    update(next);
    onEdit?.();
  }
  const [open, setOpen] = useState<Field | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useEffect(() => {
    if (!open) return;
    const popup = root.current?.querySelector<HTMLElement>(".picker");
    if (popup && getComputedStyle(popup).position !== "fixed") {
      popup.scrollIntoView({ block: "nearest" });
    }
  }, [open]);
  useEffect(() => {
    const dismiss = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);
  function choose(date: string) {
    if (open === "arrival") {
      setStay({ ...stay, arrival: date, departure: stay.departure > date ? stay.departure : "" });
      setOpen("departure");
    } else {
      setStay({ ...stay, departure: date });
      setOpen(stay.arrival ? null : "arrival");
    }
  }
  function submit() {
    if (!stay.arrival || stay.arrival < today()) return setOpen("arrival");
    if (!stay.departure) return setOpen("departure");
    setOpen(null);
    if (onSearch) onSearch(stay);
    else router.push("/booking?" + toQuery(stay) + (room ? "&room=" + room : ""));
  }
  return (
    <div
      className="stay-search"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(null);
      }}
    >
      {fields.map(([key, label, Icon]) => (
        <div key={key} className={"stay-field " + key}>
          <button
            className="field-toggle"
            onClick={() => setOpen(open === key ? null : key)}
            aria-expanded={open === key}
          >
            <Icon className="field-icon" />
            <span>
              <span className="field-label">{label}</span>
              <span className="value">
                {key === "guests" ? guestLabel(stay) : stay[key] ? formatDate(stay[key]) : "Select date"}
              </span>
            </span>
            <ChevronDown size={16} className="field-chevron" />
          </button>
          {open === key && (
            <div className="picker fade" role="group" aria-label={label}>
              <div className="picker-title">
                {label}
                <button onClick={() => setOpen(null)} aria-label="Close">
                  <X size={19} />
                </button>
              </div>
              {key !== "guests" ? (
                <Calendar field={key} stay={stay} choose={choose} />
              ) : (
                <>
                  {(["adults", "children"] as const).map((person) => (
                    <div className="stepper" key={person}>
                      <span>
                        {person === "adults" ? "Adults" : "Children"}
                        <small>{person === "adults" ? "Ages 13+" : "Ages 0–12"}</small>
                      </span>
                      <button
                        aria-label={"Fewer " + person}
                        disabled={stay[person] === (person === "adults" ? 1 : 0)}
                        onClick={() => setStay({ ...stay, [person]: stay[person] - 1 })}
                      >
                        <Minus size={15} />
                      </button>
                      {stay[person]}
                      <button
                        aria-label={"More " + person}
                        disabled={stay.adults + stay.children >= maxGuests}
                        onClick={() => setStay({ ...stay, [person]: stay[person] + 1 })}
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  ))}
                  <p>Up to six guests per reservation.</p>
                  <button className="btn" onClick={() => setOpen(null)}>
                    Done
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      ))}
      <button className="btn check-btn" onClick={submit}>
        Check Availability <ArrowRight size={21} />
      </button>
    </div>
  );
}
