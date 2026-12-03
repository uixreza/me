"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { FiAlertCircle, FiCheck, FiSend } from "react-icons/fi";
import SectionHeading from "@/components/UI/SectionHeading";
import { contactDetails } from "@/data/contact";

const IranMap = dynamic(() => import("@/components/IranMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[280px] w-full items-center justify-center border border-[var(--border)] text-xs uppercase tracking-[0.16em] text-muted">
      Loading map…
    </div>
  ),
});

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;
type SubmitStatus = "idle" | "submitting" | "success" | "error";

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please add a short subject.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please write at least 10 characters.";
  }

  return errors;
}

export default function ContactPage() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status !== "submitting") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFeedback("Please fix the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          subject: values.subject.trim(),
          location: selectedCity,
        }),
      });

      const result = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        throw new Error(result.error || "Message delivery failed.");
      }

      setValues(initialValues);
      setSelectedCity("");
      setStatus("success");
      setFeedback("Message delivered. I'll get back to you soon.");
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <main className="pt-28 pb-24">
      <div className="container-shell">
        <SectionHeading
          eyebrow="05 / Contact"
          title={
            <>
              Let&apos;s build something <span className="accent">great.</span>
            </>
          }
          description="Have an idea, a project, or an interesting opportunity? Let's talk."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
              Direct lines
            </p>
            <ul className="mt-6 space-y-3">
              {contactDetails.links.map((link) =>
                link.placeholder ? (
                  <li key={link.label} className="chip cursor-not-allowed opacity-60">
                    {link.label}
                  </li>
                ) : (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      className="chip hover:text-accent"
                    >
                      {link.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ),
              )}
            </ul>

            <details className="group mt-10 border-t border-[var(--border)] pt-5">
              <summary className="cursor-pointer text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent">
                Add a location (optional)
              </summary>
              <div className="mt-5">
                <IranMap
                  selectedCity={selectedCity}
                  onCitySelect={setSelectedCity}
                />
              </div>
            </details>
          </aside>

          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-[0.14em]">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="field mt-3"
                  />
                  {errors.name ? (
                    <p id="name-error" role="alert" className="text-accent mt-2 text-xs">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.14em]">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="field mt-3"
                  />
                  {errors.email ? (
                    <p id="email-error" role="alert" className="text-accent mt-2 text-xs">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-[0.14em]">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  className="field mt-3"
                />
                {errors.subject ? (
                  <p id="subject-error" role="alert" className="text-accent mt-2 text-xs">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-[0.14em]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project…"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className="field mt-3 resize-y"
                />
                {errors.message ? (
                  <p id="message-error" role="alert" className="text-accent mt-2 text-xs">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div aria-live="polite">
                {status === "success" ? (
                  <p className="flex items-center gap-2 border border-accent px-4 py-3 text-sm">
                    <FiCheck aria-hidden="true" />
                    {feedback}
                  </p>
                ) : null}
                {status === "error" ? (
                  <p className="flex items-center gap-2 border border-accent px-4 py-3 text-sm">
                    <FiAlertCircle aria-hidden="true" />
                    {feedback}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--accent-contrast)]/30 border-t-[var(--accent-contrast)]"
                    />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <FiSend aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="text-muted text-xs leading-relaxed">
                Delivery is handled by <code>POST /api/contact</code>. Configure
                SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and RECEIVER_EMAIL on
                the server to enable email delivery.
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
