"use client";

import { useState, type FormEvent } from "react";
import { site, waLink } from "@/lib/site";

/**
 * The site is fully static — there is no server to POST to. The form composes
 * the enquiry and hands it to WhatsApp (or email), which is how orders are
 * actually taken. Nothing is stored or sent in the background.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const body = [`Name: ${name || "—"}`, `Email: ${email || "—"}`, "", message].join("\n");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    window.open(waLink(`Hi Vault —\n\n${body}`), "_blank", "noopener");
  }

  const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(
    `Enquiry from ${name || "the website"}`,
  )}&body=${encodeURIComponent(body)}`;

  return (
    <form onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input
          id="cf-name"
          type="text"
          placeholder="Who are we writing back to?"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input
          id="cf-email"
          type="email"
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          placeholder="A cut you want, a size you're unsure of, a repair — anything."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>

      <div className="btn-row">
        <button type="submit" className="btn btn-ink btn-solid">
          Send on WhatsApp
        </button>
        <a className="btn btn-ink" href={mailto}>
          Send by email
        </a>
      </div>

      <p className="prose prose-ink" style={{ marginTop: 18, fontSize: 13 }}>
        Sending opens WhatsApp or your mail app with the message already written. This
        page stores nothing.
      </p>
    </form>
  );
}
