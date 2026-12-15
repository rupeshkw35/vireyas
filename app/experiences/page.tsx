import { Activities } from "@/components/activities";
import { experiences } from "@/data/resort";

export const metadata = {
  title: "Experiences",
  description:
    "Sail along the coast of Uluwatu, join our open-air kitchen or start the morning with oceanfront yoga.",
};

export default function Experiences() {
  return (
    <Activities items={experiences} path="/experiences" title="Experiences" image="sail">
      Meet the cooks, skippers and teachers who know this corner of Bali best. Choose a day on the water
      or stay close to the gardens.
    </Activities>
  );
}
