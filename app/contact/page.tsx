import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { resort } from "@/data/resort";
import { GuestForm } from "@/components/guest-form";
import { Banner, TextLink } from "@/components/sections";

export const metadata = {
  title: "Contact",
  description:
    "Contact Vireya for room enquiries, reservations, airport transfers, dining and spa appointments.",
};

export default function Contact() {
  return (
    <>
      <Banner image="villa" title="Contact Us" label="Vireya Resort & Spa" />
      <section className="container space contact">
        <div className="prose">
          <div className="eyebrow">Uluwatu, Indonesia</div>
          <h2>Get in touch</h2>
          <p>
            Our hosts can help you plan a stay, book a table or arrange an experience. For a change to an
            existing booking, please include your reference.
          </p>
          <address>
            <span>
              <MapPin />
              {resort.address}
            </span>
            <a href={"mailto:" + resort.email}>
              <Mail />
              {resort.email}
            </a>
            <a href={"tel:" + resort.phone.replaceAll(" ", "")}>
              <Phone />
              {resort.phone}
            </a>
          </address>
          <TextLink href="/faqs">Frequently asked questions</TextLink>
        </div>
        <Suspense fallback={<p>Loading enquiry form…</p>}>
          <GuestForm />
        </Suspense>
      </section>
    </>
  );
}
