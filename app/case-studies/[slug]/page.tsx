import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";
import { img } from "@/lib/images";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Case Study Not Found" };
  return { title: cs.title, description: cs.summary };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <Image
          src={cs.image.startsWith("/") ? cs.image : img(cs.image, 1920)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/85 to-navy-900/50" />
        <div className="container relative py-16 sm:py-24">
          <Link href="/case-studies" className="text-sm text-teal-300 hover:text-teal-200">
            ← All case studies
          </Link>
          <span className="mt-6 block text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">
            {cs.industry} · {cs.client}
          </span>
          <h1 className="mt-3 max-w-3xl text-balance text-3xl font-bold sm:text-5xl">
            {cs.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100/90">{cs.summary}</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div className="order-2 space-y-10 lg:order-1">
            <div>
              <h2 className="text-xl font-bold text-navy-800 sm:text-2xl">The challenge</h2>
              <p className="mt-3 text-base text-navy-600 sm:text-lg">{cs.challenge}</p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-800 sm:text-2xl">Our approach</h2>
              <ul className="mt-4 space-y-3">
                {cs.approach.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-navy-700">
                    <svg className="mt-1 h-5 w-5 flex-none text-teal-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.1 3.1 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
                    </svg>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <blockquote className="rounded-2xl border-l-4 border-teal-500 bg-navy-50 p-5 sm:p-6">
              <p className="text-base italic text-navy-700 sm:text-lg">&ldquo;{cs.quote.text}&rdquo;</p>
              <footer className="mt-4 text-sm font-semibold text-navy-800">
                {cs.quote.author}
                <span className="block font-normal text-navy-600">{cs.quote.role}</span>
              </footer>
            </blockquote>
          </div>

          <aside className="order-1 space-y-6 lg:order-2">
            <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-600">
                Results
              </h3>
              <dl className="mt-4 grid grid-cols-3 gap-4 sm:block sm:space-y-5">
                {cs.results.map((r) => (
                  <div key={r.label}>
                    <dt className="text-2xl font-bold text-gold-600 sm:text-3xl">{r.metric}</dt>
                    <dd className="mt-1 text-xs text-navy-600 sm:text-sm">{r.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Link href="/contact" className="btn-primary w-full text-center">
              Start a similar engagement
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
