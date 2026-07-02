import Image from "next/image";
import { img } from "@/lib/images";

export default function PageHeader({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
}) {
  // Support both local paths (/images/...) and legacy Unsplash photo IDs
  const src = image.startsWith("/") ? image : img(image, 1920);
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      <Image
        src={src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/85 to-navy-900/50" />
      <div className="container relative py-16 sm:py-20 lg:py-28">
        <p className="eyebrow text-teal-300">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-balance text-3xl font-bold sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-4 max-w-2xl text-base text-navy-100/90 sm:text-lg">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
