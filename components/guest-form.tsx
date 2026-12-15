"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { services, experiences } from "@/data/resort";
import type { Stay } from "@/lib/stay";

const topics = [
  { slug: "general", title: "General enquiry" },
  { slug: "booking", title: "Existing reservation" },
  { slug: "sela", title: "Table at Sela" },
  { slug: "spa", title: "Spa treatment" },
  ...services,
  ...experiences,
];

type Receipt = { reference: string; total?: number };
type Reservation = Stay & { room: string };

export function GuestForm({
  reservation,
  onConfirm,
  onBack,
}: {
  reservation?: Reservation;
  onConfirm?: (receipt: Receipt) => void;
  onBack?: () => void;
}) {
  const search = useSearchParams();
  const topic = topics.find((item) => item.slug === search.get("topic"))?.title || topics[0].title;
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, ...reservation, kind: reservation ? "booking" : "contact" }),
      });
      const result = await response.json();
      if (!response.ok) setError(result.error);
      else if (onConfirm) onConfirm(result);
      else setSaved(result.reference);
    } catch {
      setError("Unable to connect. Please check your connection and try again.");
    } finally {
      setPending(false);
    }
  }
  if (saved)
    return (
      <div className="notice" role="status">
        <CircleCheck />
        <h2>Message received</h2>
        <p>
          Thank you for getting in touch. Your enquiry reference is <strong>{saved}</strong>.
        </p>
        <button className="text-link" onClick={() => setSaved("")}>
          Send another message <ArrowRight size={18} />
        </button>
      </div>
    );
  return (
    <form onSubmit={submit} className="guest-form">
      <h2>{reservation ? "Guest details" : "Send a message"}</h2>
      <label>
        Full name
        <input autoComplete="name" name="name" required maxLength={120} />
      </label>
      <label>
        Email address
        <input type="email" autoComplete="email" name="email" required maxLength={254} />
      </label>
      {!reservation && (
        <label>
          Enquiry about
          <select name="topic" defaultValue={topic}>
            {topics.map(({ title }) => (
              <option key={title}>{title}</option>
            ))}
          </select>
        </label>
      )}
      <label>
        {reservation ? "Special requests (optional)" : "Message"}
        <textarea name="message" rows={4} required={!reservation} maxLength={2000} />
      </label>
      {reservation && (
        <p>
          Pay at the resort. Free cancellation until 48 hours before check-in. After that, the first
          night is chargeable.
        </p>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div className="form-actions">
        <button className="btn" disabled={pending} type="submit">
          {pending ? "Saving…" : reservation ? "Confirm reservation" : "Send message"}{" "}
          <ArrowRight size={18} />
        </button>
        {onBack && (
          <button type="button" disabled={pending} className="text-link" onClick={onBack}>
            Back to rooms
          </button>
        )}
      </div>
    </form>
  );
}
