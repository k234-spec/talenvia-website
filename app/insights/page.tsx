import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { posts, formatDate } from "@/lib/insights";
import { img } from "@/lib/images";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical articles on hiring, people operations, and retention from the Talenvia Consulting team.",
};

export default function InsightsPage() {
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Ideas on hiring and building teams"
        intro="Practical, no-fluff thinking on recruiting, people operations, and keeping great people once you've hired them."
        image={sorted[0].image}
      />

      <section className="section">
        <div className="container grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((post) => (
            <Link
              key={post.slug}
              href={`/insights/${post.slug}`}
              className="card group flex flex-col overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.image.startsWith("/") ? post.image : img(post.image, 700)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-600">
                  <span>{post.category}</span>
                  <span className="text-navy-300">·</span>
                  <span className="text-navy-400">{post.readingTime}</span>
                </div>
                <h2 className="mt-3 text-xl font-semibold text-navy-800">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-navy-600">{post.excerpt}</p>
                <p className="mt-6 text-sm text-navy-400">{formatDate(post.date)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
