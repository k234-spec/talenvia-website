import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-navy-100 bg-navy-800 text-navy-100">
      <div className="container grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-4 md:py-14">
        {/* Brand */}
        <div className="sm:col-span-2 md:col-span-2">
          <Link href="/" className="inline-block rounded-xl bg-white px-3 py-2 shadow-sm">
            <Image
              src="/images/talenvia-logo-horizontal.png"
              alt="Talenvia Consulting"
              width={180}
              height={45}
              className="h-9 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-100/80">
            Talent strategy, executive search, and HR advisory for companies
            that are serious about the people who build them.
          </p>
        </div>

        {/* Company links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Company
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/services" className="hover:text-teal-400">Services</Link></li>
            <li><Link href="/case-studies" className="hover:text-teal-400">Case Studies</Link></li>
            <li><Link href="/insights" className="hover:text-teal-400">Insights</Link></li>
            <li><Link href="/about" className="hover:text-teal-400">About</Link></li>
            <li><Link href="/contact" className="hover:text-teal-400">Contact</Link></li>
          </ul>
        </div>

        {/* Get in touch */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="mailto:tc@kunalmangla.me" className="break-all hover:text-teal-400">tc@kunalmangla.me</a></li>
            <li><a href="tel:+917827169606" className="hover:text-teal-400">+91 78271 69606</a></li>
            <li><a href="tel:+918076300723" className="hover:text-teal-400">+91 80763 00723</a></li>
            {/* Social logos */}
            <li className="flex items-center gap-3 pt-1">
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:opacity-75">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="32" height="32" rx="6" fill="#0A66C2"/>
                  <path d="M11.25 13.5H8.25V23.5H11.25V13.5Z" fill="white"/>
                  <circle cx="9.75" cy="10.25" r="1.75" fill="white"/>
                  <path d="M23.75 23.5H20.75V18.25C20.75 17.0074 19.7426 16 18.5 16C17.2574 16 16.25 17.0074 16.25 18.25V23.5H13.25V13.5H16.25V14.9272C16.9385 13.9677 18.1602 13.25 19.5 13.25C21.8472 13.25 23.75 15.1528 23.75 17.5V23.5Z" fill="white"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/talenviaconsulting/" target="_blank" rel="noreferrer" aria-label="Instagram" className="transition hover:opacity-75">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="ig-footer" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FED373"/>
                      <stop offset="25%" stopColor="#F15245"/>
                      <stop offset="50%" stopColor="#D92E7F"/>
                      <stop offset="75%" stopColor="#9B36B7"/>
                      <stop offset="100%" stopColor="#515ECF"/>
                    </linearGradient>
                  </defs>
                  <rect width="32" height="32" rx="8" fill="url(#ig-footer)"/>
                  <rect x="9" y="9" width="14" height="14" rx="4" stroke="white" strokeWidth="2" fill="none"/>
                  <circle cx="16" cy="16" r="3.5" stroke="white" strokeWidth="2" fill="none"/>
                  <circle cx="20.5" cy="11.5" r="1" fill="white"/>
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-xs text-navy-100/70 sm:flex-row">
          <p>&copy; {year} Talenvia Consulting. All rights reserved.</p>
          <p>Built with care for growing teams.</p>
        </div>
      </div>
    </footer>
  );
}
