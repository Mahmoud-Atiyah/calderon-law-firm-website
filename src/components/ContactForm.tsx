"use client";

import { useState } from "react";

const caseTypes = [
  "Traffic Ticket",
  "DWI/DUI",
  "Assault",
  "Drug Charge",
  "Theft/Hot Checks",
  "Domestic Violence",
  "Other",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setMessage("Thank you. Your message has been received.");
      event.currentTarget.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
      setMessage("Something went wrong. Please call (713) 732-1800 if urgent.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl border border-gray/70 bg-white/90 p-6 shadow-lg shadow-black/10"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-navy">
          <span>Full Name</span>
          <input
            name="fullName"
            required
            className="w-full rounded-lg border border-gray/70 bg-white px-3 py-3 text-sm text-charcoal placeholder:text-charcoal/50 focus:border-navy focus:outline-none"
            placeholder="Your name"
          />
        </label>
        <label className="space-y-2 text-sm font-semibold text-navy">
          <span>Phone number</span>
          <input
            name="phone"
            required
            className="w-full rounded-lg border border-gray/70 bg-white px-3 py-3 text-sm text-charcoal placeholder:text-charcoal/50 focus:border-navy focus:outline-none"
            placeholder="(713) 732-1800"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-navy">
          <span>Email address</span>
          <input
            name="email"
            type="email"
            className="w-full rounded-lg border border-gray/70 bg-white px-3 py-3 text-sm text-charcoal placeholder:text-charcoal/50 focus:border-navy focus:outline-none"
            placeholder="you@example.com"
          />
        </label>
        <label className="space-y-2 text-sm font-semibold text-navy">
          <span>Preferred contact method</span>
          <select
            name="preferredContact"
            className="w-full rounded-lg border border-gray/70 bg-white px-3 py-3 text-sm text-charcoal focus:border-navy focus:outline-none"
            defaultValue="Phone"
          >
            <option>Phone</option>
            <option>Email</option>
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-navy">
          <span>Type of case</span>
          <select
            name="caseType"
            className="w-full rounded-lg border border-gray/70 bg-white px-3 py-3 text-sm text-charcoal focus:border-navy focus:outline-none"
          >
            {caseTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-semibold text-navy">
          <span>Court date (optional)</span>
          <input
            name="courtDate"
            type="date"
            className="w-full rounded-lg border border-gray/70 bg-white px-3 py-3 text-sm text-charcoal focus:border-navy focus:outline-none"
          />
        </label>
      </div>

      <label className="space-y-2 text-sm font-semibold text-navy">
        <span>Message / case description</span>
        <textarea
          name="message"
          rows={4}
          className="w-full rounded-lg border border-gray/70 bg-white px-3 py-3 text-sm text-charcoal placeholder:text-charcoal/50 focus:border-navy focus:outline-none"
          placeholder="Briefly describe what happened and any upcoming deadlines."
        />
      </label>

      <label className="flex items-start gap-3 text-sm text-charcoal">
        <input name="disclaimer" type="checkbox" required className="mt-1" />
        <span>
          I understand that submitting this form does not create an attorney-client
          relationship and does not constitute legal advice.
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-parchment shadow-md shadow-black/15 transition hover:-translate-y-0.5 hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>

      {message ? (
        <p
          className={`text-sm ${
            status === "success" ? "text-navy" : status === "error" ? "text-burgundy" : ""
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
