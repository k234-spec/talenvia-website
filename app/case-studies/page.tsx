import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { caseStudies } from "@/lib/caseStudies";
import { img } from "@/lib/images";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real results from Talenvia Consulting engagements across executive search, talent strategy, and HR advisory.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Case studies"
        title="Outcomes, not just placements"
        intro="A look at how we've helped growing companies hire leaders, scale teams, and build people functions that last."
        image={caseStudies[0].image}
      />

      <section className="section">
        <div className="container grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="card group flex flex-col overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={cs.image.startsWith("/") ? cs.image : img(cs.image, 700)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600">
                  {cs.industry}
                </span>
                <h2 className="mt-3 text-xl font-semibold text-navy-800">
                  {cs.title}
                </h2>
                <p className="mt-3 flex-1 text-navy-600">{cs.summary}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-teal-600">
                  Read the case study
                  <span className="transition group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
