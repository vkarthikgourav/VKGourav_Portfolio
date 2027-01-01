"use client";
import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    if (data.get("_gotcha")) return;
    const url = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    if (!url) return setStatus("The form isn’t connected yet. Please email me instead.");
    setStatus("Sending…");
    try {
      const r = await fetch(url, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      form.reset(); setStatus("Message sent. Thank you!");
    } catch { setStatus("Message not sent. Please try again or email me."); }
  }
  return <form onSubmit={send} className="grid gap-3 max-w-lg">
    <label>Name<input name="name" required /></label>
    <label>Email<input name="email" type="email" required /></label>
    <label>Message<textarea name="message" rows={4} required minLength={10} /></label>
    <input name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
    <button className="btn justify-self-start" disabled={status === "Sending…"}>Send message</button>
    <p role="status">{status}</p>
  </form>;
}
