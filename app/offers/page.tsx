import { Banner, Split, TextLink } from "@/components/sections";

export const metadata = {
  title: "Special Offers",
  description:
    "Stay five nights for a lower rate or explore complimentary inclusions when you book directly.",
};

export default function Offers() {
  return (
    <>
      <Banner image="villa" label="Book direct" title="Special Offers" />
      <Split image="suite" label="Five nights or more" title="A little longer">
        <p>
          Stay five consecutive nights or more in any room, suite or villa and save 15% on the entire
          stay. The reduced rate appears automatically when you choose your dates.
        </p>
        <p>
          Includes breakfast for every registered guest, daily morning yoga and our flexible cancellation
          policy.
        </p>
        <TextLink href="/booking">Find your dates</TextLink>
      </Split>
      <div className="sand">
        <Split image="residence" flip label="Villa privileges" title="Breakfast by the pool">
          <p>
            Book a Pool Villa or Cliff Residence directly and we’ll bring breakfast to your private
            terrace at no extra charge each morning. Leave your order with your host before 9 pm the
            evening before.
          </p>
          <TextLink href="/rooms/pool-villa">Discover the Pool Villa</TextLink>
        </Split>
      </div>
    </>
  );
}
