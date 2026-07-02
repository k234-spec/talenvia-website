"use client";

import { useForm } from "@formspree/react";
import { useState } from "react";

const FORMSPREE_ID = "mkolpwow";

export default function ContactForm() {
  const [state, handleFormspreeSubmit] = useForm(FORMSPREE_ID);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);

  function validate(data: FormData) {
    const next: Record<string, string> = {};
    const name = (data.get("name") as string)?.trim();
    const email = (data.get("email") as string)?.trim();
    const message = (data.get("message") as string)?.trim();

    if (!name) next.name = "Please enter your name.";
    if (!email) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "That email doesn't look right.";
    if (!message || message.length < 10)
      next.message = "Tell us a little more (at least 10 characters).";

    return next;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Run local validation first
    const found = validate(data);
    setErrors(found);
    setFormError(null);
    if (Object.keys(found).length > 0) return;

    // Delegate to Formspree
    await handleFormspreeSubmit(e);

    // Surface any field-level errors returned by Formspree
    if (state.errors && state.errors.length > 0) {
      const fieldErrors: Record<string, string> = {};
      for (const err of state.errors) {
        if (err.field) fieldErrors[err.field] = err.message;
        else setFormError(err.message);
      }
      if (Object.keys(fieldErrors).length > 0) setErrors(fieldErrors);
    }
  }

  if (state.succeeded) {
    return (
      <div className="rounded-2xl border border-teal-500/30 bg-teal-500/5 p-6 text-center sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-500 text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-4 text-xl font-semibold text-navy-800">Thanks — we&apos;ll be in touch</h3>
        <p className="mt-2 text-navy-600">
          Your message is on its way. We typically reply within one business day.
        </p>
      </div>
    );
  }

  const submitting = state.submitting;
  const field =
    "mt-1 w-full rounded-lg border border-navy-100 bg-white px-3 py-2.5 text-sm text-navy-800 shadow-sm transition focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/40 disabled:opacity-60 sm:px-4 sm:py-3 sm:text-base";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {formError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {formError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-navy-700">
            Name
          </label>
          <input id="name" name="name" type="text" disabled={submitting} className={field} placeholder="Jane Doe" />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-navy-700">
            Email
          </label>
          <input id="email" name="email" type="email" disabled={submitting} className={field} placeholder="jane@company.com" />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="company" className="text-sm font-medium text-navy-700">
          Company <span className="text-navy-600/60">(optional)</span>
        </label>
        <input id="company" name="company" type="text" disabled={submitting} className={field} placeholder="Acme Inc." />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-navy-700">
          How can we help?
        </label>
        <textarea id="message" name="message" rows={5} disabled={submitting} className={field} placeholder="Tell us about the role or challenge you're facing..." />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
      </div>

      <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-70 sm:w-auto">
        {submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
