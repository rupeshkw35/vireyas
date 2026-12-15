import { Banner, Invitation } from "@/components/sections";
import { Gallery } from "@/components/gallery";

export const metadata = {
  title: "Gallery",
  description: "Explore the resort, rooms, restaurants and island experiences in pictures.",
};

export default function GalleryPage() {
  return (
    <>
      <Banner image="aerial" label="Vireya in pictures" title="Gallery" />
      <Gallery />
      <Invitation />
    </>
  );
}
