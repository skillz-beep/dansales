"use client";

import { useState, type FormEvent } from "react";

const fieldClass =
  "w-full rounded-lg border border-white/10 bg-[#080E15] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#42D6C0]";

export default function VehicleEnquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; success: boolean } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "We could not send your enquiry.");
      }

      setFeedback({
        text: result.message || "Your enquiry has been sent.",
        success: true,
      });
      form.reset();
    } catch (error) {
      setFeedback({
        text: error instanceof Error ? error.message : "Please try again or contact us on WhatsApp.",
        success: false,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10">
      <div className="rounded-2xl border border-white/10 bg-[#101923] p-6 md:p-10">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-[0.25em] text-[#42D6C0]">
            FIND YOUR NEXT VEHICLE
          </p>
          <h2 className="mt-3 text-3xl font-black">Start Your Search</h2>
          <p className="mt-2 text-sm text-slate-400">
            Tell us what you need. Our team will get back to you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="enquiry-name" className="mb-2 block text-xs font-bold text-slate-300">
                YOUR NAME *
              </label>
              <input
                id="enquiry-name"
                name="full_name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
                placeholder="Full name"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="enquiry-phone" className="mb-2 block text-xs font-bold text-slate-300">
                PHONE NUMBER *
              </label>
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                minLength={7}
                maxLength={30}
                placeholder="+250 ..."
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="enquiry-condition" className="mb-2 block text-xs font-bold text-slate-300">
                VEHICLE CONDITION
              </label>
              <select id="enquiry-condition" name="vehicle_condition" defaultValue="either" className={fieldClass}>
                <option value="either">New or used</option>
                <option value="new">Brand new</option>
                <option value="used">Used</option>
              </select>
            </div>

            <div>
              <label htmlFor="enquiry-type" className="mb-2 block text-xs font-bold text-slate-300">
                VEHICLE TYPE
              </label>
              <select id="enquiry-type" name="vehicle_type" defaultValue="" className={fieldClass}>
                <option value="">Any type</option>
                <option value="SUV / 4x4">SUV / 4x4</option>
                <option value="Sedan">Sedan</option>
                <option value="Pickup Truck">Pickup truck</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-[1fr_2fr_auto] md:items-end">
            <div>
              <label htmlFor="enquiry-email" className="mb-2 block text-xs font-bold text-slate-300">
                EMAIL (OPTIONAL)
              </label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="you@example.com"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="enquiry-message" className="mb-2 block text-xs font-bold text-slate-300">
                WHAT ARE YOU LOOKING FOR?
              </label>
              <input
                id="enquiry-message"
                name="message"
                maxLength={1500}
                placeholder="Budget, preferred model or any other details"
                className={fieldClass}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-[#42D6C0] px-7 py-4 text-sm font-black text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "SENDING..." : "SEND ENQUIRY →"}
            </button>
          </div>

          <input
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[10000px] h-px w-px opacity-0"
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">Your contact details are used only to respond to this enquiry.</p>
            <a
              href="https://wa.me/250791831378"
              className="text-xs font-bold text-[#42D6C0] hover:text-white"
            >
              Prefer WhatsApp? Chat with us →
            </a>
          </div>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className={feedback.success ? "text-sm font-semibold text-[#42D6C0]" : "text-sm font-semibold text-orange-300"}
            >
              {feedback.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
