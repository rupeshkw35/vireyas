import Image from "next/image";
import { photos, type Photo } from "@/data/resort";

export function Picture({
  name,
  hero = false,
  sizes = "(max-width: 720px) 100vw, 50vw",
}: {
  name: Photo;
  hero?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={"/images/" + name + ".webp"}
      alt={photos[name]}
      fill
      className="photo"
      sizes={hero ? "100vw" : sizes}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
      unoptimized={hero}
    />
  );
}
