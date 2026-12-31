import { useState } from "react";
import { Arrow } from "./Icons";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL;

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!contactEmail) {
      setStatus(
        "Email delivery is not configured yet. Set VITE_CONTACT_EMAIL in .env.local.",
      );
      return;
    }

    const values = new FormData(event.currentTarget);
    const name = values.get("name");
    const email = values.get("email");
    const subject = values.get("subject");
    const message = values.get("message");
    const body = `From: ${name}\nReply to: ${email}\n\n${message}`;

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with the message ready to send.");
  }

  const fieldClass =
    "mt-2 w-full rounded-lg border border-[#ececf0] bg-white px-4 py-3 text-[14px] text-[#414150] outline-none transition placeholder:text-[#b0b0ba] focus:border-[#aaaab8]";

  return (
    <section className="surface-card section-card">
      <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-[#414150]">
        Send me a message
      </h2>
      <p className="mt-2 text-[14px] leading-[1.7] text-[#92929e]">
        Tell me a little about what you have in mind.
      </p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="text-[13px] font-medium text-[#666673]">
            Your name
            <input
              className={fieldClass}
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Name"
              required
            />
          </label>
          <label className="text-[13px] font-medium text-[#666673]">
            Your email
            <input
              className={fieldClass}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>
        </div>
        <label className="block text-[13px] font-medium text-[#666673]">
          Subject
          <input
            className={fieldClass}
            type="text"
            name="subject"
            placeholder="What would you like to discuss?"
            required
          />
        </label>
        <label className="block text-[13px] font-medium text-[#666673]">
          Message
          <textarea
            className={`${fieldClass} min-h-36 resize-y`}
            name="message"
            placeholder="Write your message here..."
            required
          />
        </label>
        <button
          type="submit"
          className="primary-button inline-flex items-center gap-2 rounded-full bg-[#414150] px-6 py-3 text-[14px] font-medium text-white transition hover:bg-[#2d2d3b]"
        >
          Send message <Arrow />
        </button>
        {status && (
          <p className="text-[13px] text-[#777783]" role="status">
            {status}
          </p>
        )}
      </form>
    </section>
  );
}
