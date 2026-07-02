import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/content";
import { img } from "@/lib/images";
import ServiceIcon from "@/components/ServiceIcon";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Executive search, talent strategy, HR advisory, and culture & retention services from Talenvia Consulting.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything you need to hire and keep great people"
        intro="Engage us for a single search or as your ongoing talent partner. Each engagement is scoped to your stage, budget, and goals."
        image={services[0].image}
      />

      <section className="section">
        <div className="container space-y-20">
          {services.map((service, i) => (
            <div
              key={service.slug}
              id={service.slug}
              className="grid items-center gap-10 lg:grid-cols-2"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <ServiceIcon icon={service.icon} />
                <h2 className="mt-5 text-xl font-bold text-navy-800 sm:text-2xl lg:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-lg text-navy-600">{service.summary}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.details.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-navy-700">
                      <svg className="mt-1 h-5 w-5 flex-none text-teal-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.1 3.1 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
                      </svg>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-secondary mt-8">
                  Discuss this service
                </Link>
              </div>

              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
                  <Image
                    src={service.image.startsWith("/") ? service.image : img(service.image, 900)}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-navy-50">
        <div className="container text-center">
          <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Not sure which fits?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-600">
            Tell us what you&apos;re trying to solve and we&apos;ll recommend the
            right engagement — no pressure, no obligation.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="btn-primary">
              Get a recommendation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
