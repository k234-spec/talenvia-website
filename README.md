# Talenvia Consulting — Website

Marketing site for Talenvia Consulting, a talent & people-strategy firm.
Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server                 |
| `npm run build` | Production build                     |
| `npm run start` | Serve the production build           |
| `npm run lint`  | Run ESLint (next/core-web-vitals)    |

## Structure

```
app/                 Routes (App Router)
  page.tsx           Home
  services/          Services
  case-studies/      Case studies index + [slug] detail pages
  insights/          Blog index + [slug] post pages
  about/             About
  contact/           Contact
  api/contact/       Contact form endpoint (Resend)
  layout.tsx         Root layout (nav + footer, metadata, fonts)
  globals.css        Tailwind + shared component classes
components/           Navbar, Footer, ContactForm, ServiceIcon
lib/content.ts        Services, stats, and values copy
lib/caseStudies.ts    Case study entries
lib/insights.ts       Blog post entries
```

## Editing content

Most copy lives in the `lib/` data files — services/stats/values in
`content.ts`, case studies in `caseStudies.ts`, and blog posts in `insights.ts`.
Add a new case study or post by appending an entry to the relevant array; the
index and detail pages pick it up automatically. Page-specific text is inline in
each `app/**/page.tsx`. Update contact details in `components/Footer.tsx` and
`app/contact/page.tsx`.

## Brand colors

Defined in `tailwind.config.ts`: `navy.*` (primary), `teal.*` (signature
accent), and `gold.*` (warm accent, used for numbers/highlights). Change the hex
values there to re-theme the whole site.

## Contact form

The form posts to `app/api/contact/route.ts`, which validates server-side and
sends email via **Resend**. Configure these env vars (see `.env.example`):

| Variable             | Purpose                                                        |
| -------------------- | -------------------------------------------------------------- |
| `RESEND_API_KEY`     | Your Resend API key                                            |
| `CONTACT_TO_EMAIL`   | Where inquiries are delivered                                  |
| `CONTACT_FROM_EMAIL` | Verified sender; use `onboarding@resend.dev` until your domain is verified |

To send from your own domain (e.g. `hello@talenvia.com`), verify `talenvia.com`
in the Resend dashboard, then update `CONTACT_FROM_EMAIL`. On Vercel, add the
same three variables under Project → Settings → Environment Variables.

> **Note (Resend testing mode):** until a domain is verified, Resend only
> delivers to the account owner's own email. That's why `CONTACT_TO_EMAIL` is
> currently set to the account email rather than `hello@talenvia.com`.

### Alternative: Formspree (not currently used)

If you'd rather avoid a backend and domain verification, you can swap the form
to [Formspree](https://formspree.io) — a hosted form endpoint with built-in spam
filtering. This replaces the Resend setup; you would **not** use both at once.

Trade-offs: no server code or domain verification, but a smaller free tier
(~50 submissions/month) and submissions live in Formspree's dashboard rather
than your inbox by default.

To switch:

1. Create a form in Formspree and copy its **form ID** (e.g. `xrgjwqab`).
2. Install the client library:

   ```bash
   npm install @formspree/react
   ```

3. Replace the body of `components/ContactForm.tsx` with the `@formspree/react`
   pattern (keep the existing Tailwind classes and success/error markup):

   ```tsx
   "use client";
   import { useForm, ValidationError } from "@formspree/react";

   export default function ContactForm() {
     const [state, handleSubmit] = useForm("xrgjwqab"); // your form ID

     if (state.succeeded) {
       return <p>Thanks — we&apos;ll be in touch.</p>;
     }

     return (
       <form onSubmit={handleSubmit} className="space-y-5">
         <input name="name" type="text" placeholder="Jane Doe" />
         <input name="email" type="email" placeholder="jane@company.com" />
         <ValidationError field="email" prefix="Email" errors={state.errors} />
         <textarea name="message" rows={5} />
         <ValidationError field="message" errors={state.errors} />
         <button type="submit" disabled={state.submitting}>Send</button>
       </form>
     );
   }
   ```

4. Delete `app/api/contact/route.ts`, remove `resend` from `package.json`, and
   drop the `RESEND_*` / `CONTACT_*` env vars.

Docs: <https://github.com/formspree/formspree-js/tree/master/packages/formspree-react>
and the [Formspree React guide](https://help.formspree.io/hc/en-us/articles/360055613373-Formspree-React).

## Deploy

Push to a Git repo and import into **Vercel** (zero-config for Next.js), or run
`npm run build && npm run start` on any Node host.

## Brand

Navy (`navy.*`) + teal (`teal.*`) accent, defined in `tailwind.config.ts`.
Replace the "T" logo mark in `Navbar.tsx` / `Footer.tsx` with a real logo when
available.
