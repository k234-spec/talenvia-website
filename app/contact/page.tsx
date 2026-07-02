import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { ctaImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Talenvia Consulting to discuss executive search, talent strategy, or HR advisory.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build your team together"
        intro="Tell us what you're working on. We'll get back to you within one business day to set up a free consultation."
        image={ctaImage}
      />

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          {/* Form card — tighter padding on small screens */}
          <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm sm:p-8">
            <ContactForm />
          </div>

          {/* Contact info sidebar */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h2 className="text-lg font-semibold text-navy-800">Reach us directly</h2>
              <ul className="mt-4 space-y-4 text-navy-600">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-teal-50 text-teal-600">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </span>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-navy-400">Email</span>
                    <a href="mailto:tc@kunalmangla.me" className="text-sm hover:text-teal-600 break-all">tc@kunalmangla.me</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-teal-50 text-teal-600">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.0 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                  </span>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-navy-400">Phone</span>
                    <a href="tel:+917827169606" className="block text-sm hover:text-teal-600">+91 78271 69606</a>
                    <a href="tel:+918076300723" className="block text-sm hover:text-teal-600">+91 80763 00723</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  {/* LinkedIn official logo */}
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 flex-none transition hover:opacity-80"
                    aria-label="LinkedIn"
                  >
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="32" height="32" rx="6" fill="#0A66C2"/>
                      <path d="M11.25 13.5H8.25V23.5H11.25V13.5Z" fill="white"/>
                      <circle cx="9.75" cy="10.25" r="1.75" fill="white"/>
                      <path d="M23.75 23.5H20.75V18.25C20.75 17.0074 19.7426 16 18.5 16C17.2574 16 16.25 17.0074 16.25 18.25V23.5H13.25V13.5H16.25V14.9272C16.9385 13.9677 18.1602 13.25 19.5 13.25C21.8472 13.25 23.75 15.1528 23.75 17.5V23.5Z" fill="white"/>
                    </svg>
                  </a>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-navy-400">LinkedIn</span>
                    <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="text-sm hover:text-teal-600">
                      /company/talenvia
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  {/* Instagram official gradient logo */}
                  <a
                    href="https://www.instagram.com/talenviaconsulting/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 flex-none transition hover:opacity-80"
                    aria-label="Instagram"
                  >
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="ig-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#FED373"/>
                          <stop offset="25%" stopColor="#F15245"/>
                          <stop offset="50%" stopColor="#D92E7F"/>
                          <stop offset="75%" stopColor="#9B36B7"/>
                          <stop offset="100%" stopColor="#515ECF"/>
                        </linearGradient>
                      </defs>
                      <rect width="32" height="32" rx="8" fill="url(#ig-gradient)"/>
                      <rect x="9" y="9" width="14" height="14" rx="4" stroke="white" strokeWidth="2" fill="none"/>
                      <circle cx="16" cy="16" r="3.5" stroke="white" strokeWidth="2" fill="none"/>
                      <circle cx="20.5" cy="11.5" r="1" fill="white"/>
                    </svg>
                  </a>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-navy-400">Instagram</span>
                    <a href="https://www.instagram.com/talenviaconsulting/" target="_blank" rel="noreferrer" className="text-sm hover:text-teal-600">
                      @talenviaconsulting
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-navy-50 p-5 sm:p-6">
              <h3 className="font-semibold text-navy-800">Office hours</h3>
              <p className="mt-2 text-sm text-navy-600">
                Monday–Friday, 9am–6pm IST.<br />
                We reply to every inquiry within one business day.
              </p>
            </div>

            {/* Google Business Profile QR Code */}
            <div className="rounded-2xl border border-navy-100 bg-white p-5 text-center shadow-sm sm:p-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-400">
                Google Business Profile
              </h3>
              <div className="mx-auto mt-3 max-w-[180px] overflow-hidden rounded-xl border border-navy-100 bg-white p-2 shadow-sm">
                <Image
                  src="/images/google-qr.png"
                  alt="Talenvia Consulting Google QR Code"
                  width={180}
                  height={180}
                  className="h-auto w-full object-contain"
                />
              </div>
              <p className="mt-3 text-xs text-navy-600">
                Scan with your phone camera to check us out on Google
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
