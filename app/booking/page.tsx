import { Suspense } from "react";
import { Banner } from "@/components/sections";
import { Booking } from "@/components/booking";

export const metadata = {
  title: "Book a Stay",
  description:
    "Check availability, compare rates and reserve a room, suite or villa at Vireya Resort & Spa.",
};

export default function Reservations() {
  return (
    <>
      <Banner image="suite" title="Book a Stay" label="Reservations" />
      <Suspense fallback={<p className="container space">Loading reservations…</p>}>
        <Booking />
      </Suspense>
    </>
  );
}
