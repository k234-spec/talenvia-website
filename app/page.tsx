import Link from "next/link";
import Image from "next/image";
import { services, stats } from "@/lib/content";
import { caseStudies } from "@/lib/caseStudies";
import { posts, formatDate } from "@/lib/insights";
import { img, heroImage, ctaImage } from "@/lib/images";
import ServiceIcon from "@/components/ServiceIcon";

export default function HomePage() {
  const featuredCase = caseStudies[0];
  const latestPost = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1))[0];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <Image
          src={heroImage}
          alt="Talenvia consultants collaborating with a client team"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/85 to-navy-900/40" />

        <div className="container relative py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-300 sm:px-4 sm:tracking-[0.18em]">
              Talent &amp; People Strategy
            </span>
            <h1 className="mt-5 text-balance text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-6xl">
              Hire the right people. Build a team that lasts.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-100/90 sm:text-lg">
              Talenvia Consulting partners with growing companies on executive
              search, talent strategy, and HR advisory — so your next hire moves
              the business forward, not just fills a seat.
            </p>
            <div className="mt-8 flex flex-col gap-3 xs:flex-row sm:flex-row sm:gap-4">
              <Link href="/contact" className="btn-primary text-center">
                Book a consultation
              </Link>
              <Link
                href="/case-studies"
                className="btn-secondary border-white/25 bg-white/5 text-center text-white hover:bg-white/10 hover:text-white"
              >
                See our work
              </Link>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-navy-900/60 backdrop-blur">
          <div className="container grid grid-cols-2 gap-6 py-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-gold-400 sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs text-navy-100/80 sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">What we do</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Full-spectrum talent support
            </h2>
            <p className="mt-4 text-lg text-navy-600">
              From a single critical hire to a complete people operating system,
              we meet you where you are.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service.slug} className="card group overflow-hidden">
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={service.image.startsWith("/") ? service.image : img(service.image, 800)}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <ServiceIcon icon={service.icon} />
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-navy-800">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-navy-600">{service.summary}</p>
                  <Link
                    href={`/services#${service.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-600"
                  >
                    Learn more
                    <span className="transition group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-navy-50">
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">How we work</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              A clear process, start to finish
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Discover",
                body: "We learn your business, the role, and what great actually looks like for your team.",
              },
              {
                step: "02",
                title: "Engage",
                body: "We map the market and run a structured, discreet process to reach the right people.",
              },
              {
                step: "03",
                title: "Deliver",
                body: "You get a calibrated shortlist, clear scorecards, and support through offer and onboarding.",
              },
            ].map((p) => (
              <div key={p.step} className="rounded-2xl bg-white p-8 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/10 text-lg font-bold text-gold-600">
                  {p.step}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-navy-800">{p.title}</h3>
                <p className="mt-2 text-navy-600">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured work + latest insight */}
      <section className="section">
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">Proof & perspective</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Recent work and fresh thinking
            </h2>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {/* Featured case study */}
            <Link
              href={`/case-studies/${featuredCase.slug}`}
              className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-2xl p-8 text-white shadow-card transition hover:-translate-y-1 hover:shadow-lift"
            >
              <Image
                src={featuredCase.image.startsWith("/") ? featuredCase.image : img(featuredCase.image, 1000)}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/70 to-navy-900/20" />
              <div className="relative">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">
                  Case study · {featuredCase.industry}
                </span>
                <h3 className="mt-3 text-2xl font-semibold">{featuredCase.title}</h3>
                <p className="mt-2 max-w-md text-navy-100/85">{featuredCase.summary}</p>
                <div className="mt-6 flex flex-wrap gap-6">
                  {featuredCase.results.map((r) => (
                    <div key={r.label}>
                      <p className="text-2xl font-bold text-gold-400">{r.metric}</p>
                      <p className="text-xs text-navy-100/70">{r.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Link>

            {/* Latest insight */}
            <Link
              href={`/insights/${latestPost.slug}`}
              className="card group flex flex-col overflow-hidden"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={latestPost.image.startsWith("/") ? latestPost.image : img(latestPost.image, 900)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600">
                  Latest insight · {latestPost.category}
                </span>
                <h3 className="mt-3 text-2xl font-semibold text-navy-800">
                  {latestPost.title}
                </h3>
                <p className="mt-2 flex-1 text-navy-600">{latestPost.excerpt}</p>
                <p className="mt-6 text-sm text-navy-400">
                  {formatDate(latestPost.date)} · {latestPost.readingTime}
                </p>
              </div>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/case-studies" className="btn-secondary">
              All case studies
            </Link>
            <Link href="/insights" className="btn-secondary">
              All insights
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="relative isolate overflow-hidden rounded-2xl px-6 py-16 text-center text-white shadow-lift sm:rounded-3xl sm:px-12 sm:py-20">
            <Image
              src={ctaImage}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-navy-900/85" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
                Let&apos;s talk about your next hire
              </h2>
              <p className="mt-4 text-base text-navy-100/90 sm:text-lg">
                Book a free 30-minute consultation. We&apos;ll dig into your
                hiring goals and show you exactly how we can help.
              </p>
              <div className="mt-8">
                <Link href="/contact" className="btn-primary">
                  Book a consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
