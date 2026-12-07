"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await response.json();

    if (!response.ok) {
      setState("error");
      setMessage(body.error ?? "Your request could not be sent. Please try again.");
      return;
    }

    form.reset();
    setState("success");
    setMessage(`Thank you. Your request has been received${body.reference ? ` (reference ${body.reference})` : ""}.`);
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          <span className="label">Full name</span>
          <input className="input" name="name" autoComplete="name" required />
        </label>
        <label>
          <span className="label">Business email</span>
          <input className="input" name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span className="label">Phone number</span>
          <input className="input" name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          <span className="label">Company</span>
          <input className="input" name="company" autoComplete="organization" />
        </label>
        <label>
          <span className="label">Service needed</span>
          <select className="input" name="service" defaultValue="Domestic shipping">
            <option>Domestic shipping</option>
            <option>Priority delivery</option>
            <option>Last-mile delivery</option>
            <option>Corporate logistics</option>
            <option>Cross-border shipping</option>
          </select>
        </label>
        <label>
          <span className="label">Primary location</span>
          <input className="input" name="location" defaultValue="United States" required />
        </label>
        <label className="span-2">
          <span className="label">Tell us about your shipment</span>
          <textarea className="input" name="message" rows={6} minLength={10} required />
        </label>
      </div>
      <div className="contact-form-footer">
        <button className="btn btn-primary" disabled={state === "submitting"}>
          {state === "submitting" ? <Loader2 className="animate-spin" size={18} /> : <Send size={17} />}
          {state === "submitting" ? "Sending request" : "Request a consultation"}
        </button>
        {message && <p className={`form-message ${state}`} role="status">{message}</p>}
      </div>
    </form>
  );
}
