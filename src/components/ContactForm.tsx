"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { divisions } from "@/data/divisions";

/**
 * CONTACT FORM (Web3Forms)
 * ------------------------
 * Posts DIRECTLY to Web3Forms from the browser — no server needed, which is
 * exactly what our static export requires.
 *
 * ⚠️ IMPORTANT: set your real Web3Forms access key in src/data/site.ts
 * (`web3formsKey`). Until then, submissions will be rejected by Web3Forms.
 *
 * Accessibility:
 *  - Every input has an associated <label> (htmlFor/id).
 *  - Success and error messages use role="status" / role="alert" so screen
 *    readers announce them.
 *  - A hidden "botcheck" honeypot catches spam bots.
 */

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", site.web3formsKey);
    formData.append("subject", "New enquiry from sssamltd.com");
    formData.append("from_name", "SSSAM Website");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(
          data.message ||
            "Sorry, your message could not be sent. Please try again or email us directly.",
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        "Network error — please check your connection and try again, or email us directly.",
      );
    }
  }

  // Success state replaces the form with a confirmation.
  if (status === "success") {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-start justify-center rounded-lg border border-line bg-paper-2 p-8"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-paper">
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
            <path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3 className="mt-5 text-2xl font-semibold text-ink">
          Thank you — message sent.
        </h3>
        <p className="mt-2 text-charcoal">
          We&rsquo;ve received your enquiry and will be in touch shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldClass =
    "w-full rounded-sm border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted transition-colors focus:border-crimson focus:outline-none";
  const labelClass = "mb-1.5 block text-sm font-medium text-charcoal";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot — hidden from humans, catches bots */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        style={{ display: "none" }}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name <span className="text-crimson">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email <span className="text-crimson">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+233 …"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="division" className={labelClass}>
            Division of interest
          </label>
          <select id="division" name="division" defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select a division
            </option>
            {divisions.map((d) => (
              <option key={d.slug} value={d.name}>
                {d.name}
              </option>
            ))}
            <option value="General enquiry">General enquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message <span className="text-crimson">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your project…"
          className={`${fieldClass} resize-y`}
        />
      </div>

      {/* Error message */}
      {status === "error" && (
        <p
          role="alert"
          className="rounded-sm border border-crimson/30 bg-crimson/5 px-4 py-3 text-sm text-crimson-deep"
        >
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-sm bg-crimson px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-crimson-deep disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>

      <p className="text-xs text-muted">
        We&rsquo;ll only use your details to respond to your enquiry.
      </p>
    </form>
  );
}
