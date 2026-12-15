import { Activities } from "@/components/activities";
import { services } from "@/data/resort";

export const metadata = {
  title: "Resort Services",
  description: "Plan your airport transfer, private dinner or wedding with our hosts in Bali.",
};

export default function Services() {
  return (
    <Activities items={services} path="/services" title="Resort Services" image="supper">
      From a car at arrivals to a wedding for sixty, tell us your plans and we’ll work out the details
      together.
    </Activities>
  );
}
