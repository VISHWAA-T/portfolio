import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { submitContactMessage } from "../services/api";

export default function Contact() {
  const { contact } = portfolioData;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email, and message before sending.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSuccess("");
    setIsSubmitting(true);

    try {
      const result = await submitContactMessage({
        name: trimmedName,
        email: trimmedEmail,
        subject: `Portfolio Inquiry from ${trimmedName}`,
        message: trimmedMessage,
      });
      setSuccess(result.message || "Thank you! Your message has been sent.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to send your message. Please email me directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full border-t border-white/5 px-6 py-24 text-gray-100 md:px-12 md:py-28 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#ff4655] md:text-base">
            Get In Touch
          </span>
          <h2 className="scroll-blur text-5xl font-semibold uppercase tracking-tight text-white md:text-7xl">
            {contact.heading}
          </h2>
          <div className="mt-3 h-1.5 w-20 rounded-full bg-[#ff4655]" />
          <p className="mt-4 max-w-xl text-sm text-gray-300 sm:text-base">
            {contact.supportingLine}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div
            className="glass flex flex-col justify-between rounded-3xl p-6 sm:p-8"
            data-glass-reveal
          >
            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#ff4655] md:text-base">
                  Direct Email
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-2 inline-flex items-center gap-2.5 text-base font-semibold text-white transition hover:text-red-400 break-all"
                >
                  <Mail size={18} className="shrink-0 text-[#d81e2f]" aria-hidden="true" />
                  {contact.email}
                </a>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#ff4655] md:text-base">
                  Location
                </p>
                <p className="mt-2 inline-flex items-center gap-2.5 text-sm font-medium text-gray-300 sm:text-base">
                  <MapPin size={18} className="shrink-0 text-[#d81e2f]" aria-hidden="true" />
                  {contact.location}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-400 md:text-base">
                Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="glass-chip inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-200 hover:text-white"
                >
                  GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="glass-chip inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-200 hover:text-white"
                >
                  LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass rounded-3xl p-6 sm:p-8"
            data-glass-reveal
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-semibold uppercase tracking-wider text-gray-300 md:text-base">
                Name
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="glass-input rounded-xl px-4 py-3 text-xl font-medium normal-case tracking-normal text-white placeholder:text-gray-500"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm font-semibold uppercase tracking-wider text-gray-300 md:text-base">
                Email
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="glass-input rounded-xl px-4 py-3 text-xl font-medium normal-case tracking-normal text-white placeholder:text-gray-500"
                />
              </label>
            </div>

            <label className="mt-4 flex flex-col gap-2 text-sm font-semibold uppercase tracking-wider text-gray-300 md:text-base">
              Message
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role or collaboration..."
                required
                className="glass-input resize-y rounded-xl px-4 py-3 text-xl font-medium normal-case tracking-normal text-white placeholder:text-gray-500"
              />
            </label>

            {error ? (
              <p role="alert" className="mt-3 text-sm font-medium text-red-400">
                {error}
              </p>
            ) : null}
            {success ? (
              <p role="status" className="mt-3 text-sm font-medium text-emerald-400">
                {success}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="glass-red inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold uppercase tracking-wider text-white"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>

              <a
                href={`mailto:${contact.email}`}
                className="text-xs font-bold uppercase tracking-wider text-gray-400 underline decoration-[#ff4655] underline-offset-4 transition hover:text-white"
              >
                Or email directly
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
