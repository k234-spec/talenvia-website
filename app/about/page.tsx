import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { values, stats } from "@/lib/content";
import { img, aboutImage } from "@/lib/images";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "Talenvia Consulting is a boutique talent and people-strategy firm helping growing companies build teams that last.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A boutique talent partner built around people"
        intro="Talenvia was founded on a simple idea: hiring is the highest-leverage thing most companies do, and it deserves more than a job post and a crossed-fingers wait."
        image={aboutImage}
      />

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-2xl shadow-card lg:order-1">
            <Image
              src={aboutImage}
              alt="Talenvia consultants in conversation"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="order-1 space-y-5 text-lg text-navy-600 lg:order-2">
            <h2 className="text-2xl font-bold text-navy-800 sm:text-3xl">Our story</h2>
            <p>
              After years inside fast-scaling companies and search firms, our
              founders kept seeing the same gap: great teams were being built on
              instinct and urgency instead of strategy. Talenvia exists to close
              that gap.
            </p>
            <p>
              We work as an embedded extension of your team — small enough to care
              about every detail, experienced enough to move fast. Whether
              you&apos;re making your first executive hire or rebuilding your
              people function, we bring structure, market insight, and a genuine
              respect for everyone in the process.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-navy-100 bg-navy-50 py-14">
        <div className="container grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl font-bold text-gold-600">{s.value}</p>
              <p className="mt-1 text-sm text-navy-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">What we believe</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              Values that shape every engagement
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-navy-800">{v.title}</h3>
                <p className="mt-3 text-navy-600">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="rounded-3xl bg-navy-800 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              Want to work with us?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-100/85">
              We take on a limited number of engagements at a time so every
              client gets our full attention. Let&apos;s see if we&apos;re a fit.
            </p>
            <div className="mt-8">
              <Link href="/contact" className="btn-primary">
                Start a conversation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
