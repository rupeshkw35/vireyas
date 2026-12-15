import { Banner, Questions, Invitation } from "@/components/sections";

export const metadata = {
  title: "Frequently Asked Questions",
  description: "Plan check-in, transfers, dining, family accommodation and flexible cancellations.",
};

export default function FAQs() {
  return (
    <>
      <Banner image="garden" label="Before your stay" title="Frequently Asked Questions" />
      <section className="space container faq-layout">
        <div>
          <div className="eyebrow">Guest information</div>
          <h2>Planning a visit</h2>
        </div>
        <Questions all />
      </section>
      <Invitation contact />
    </>
  );
}
