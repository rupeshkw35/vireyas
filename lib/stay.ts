export interface Stay {
  arrival: string;
  departure: string;
  adults: number;
  children: number;
}

export const emptyStay: Stay = { arrival: "", departure: "", adults: 2, children: 0 };
export const maxGuests = 6;

export function today() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Makassar" }).format(new Date());
}

export function shiftDate(date: string, offset: number) {
  const day = new Date(date + "T00:00:00Z");
  day.setUTCDate(day.getUTCDate() + offset);
  return day.toISOString().slice(0, 10);
}

export function formatDate(date: string, long = false) {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: long ? "long" : "short",
    year: "numeric",
  });
}

export function nights(stay: Stay) {
  return (Date.parse(stay.departure) - Date.parse(stay.arrival)) / 86400000;
}

export function validDate(date: unknown): date is string {
  return (
    typeof date === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(date) &&
    Number.isFinite(Date.parse(date)) &&
    shiftDate(date, 0) === date
  );
}

export function validStay(stay: Stay) {
  return (
    validDate(stay.arrival) &&
    validDate(stay.departure) &&
    stay.arrival >= today() &&
    stay.departure > stay.arrival &&
    Number.isInteger(stay.adults) &&
    stay.adults >= 1 &&
    Number.isInteger(stay.children) &&
    stay.children >= 0 &&
    stay.children + stay.adults <= maxGuests
  );
}

export function fromQuery(query: Pick<URLSearchParams, "get">): Stay {
  const arrival = query.get("arrival") || "";
  const departure = query.get("departure") || "";
  const stay = {
    arrival,
    departure,
    adults: Number(query.get("adults") ?? 2),
    children: Number(query.get("children") ?? 0),
  };
  return stay;
}

export function toQuery(stay: Stay) {
  return new URLSearchParams({
    arrival: stay.arrival,
    departure: stay.departure,
    adults: String(stay.adults),
    children: String(stay.children),
  }).toString();
}

export function quote(stay: Stay, rate: number) {
  const length = nights(stay);
  const subtotal = length * rate;
  const discount = length >= 5 ? Math.round(subtotal * 0.15) : 0;
  return { subtotal, discount, total: subtotal - discount };
}
