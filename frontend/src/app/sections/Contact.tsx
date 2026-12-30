import { useState, type FormEvent } from "react";
import { Check, Copy, Github, Linkedin, Phone, Send } from "lucide-react";
import { profile } from "../content";

// Optional: point this at the FastAPI backend to store messages there.
// Without it the form opens a ready-written email, which works on any static host.
const API_URL = import.meta.env.VITE_API_URL as string | undefined;

type Status = "idle" | "sending" | "sent" | "drafted" | "failed";
const STATUS: Record<Status, string> = {
  idle: "",
  sending: "Sending your message…",
  sent: "Your message was sent. Thank you!",
  drafted: "Your email app should open with the message ready to send. If it doesn't, copy my address and write to me directly.",
  failed: "Your message couldn't be sent. Please email me directly instead.",
};

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { name, email, message } = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!API_URL) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("drafted");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };
  return (
    <form className="glass contact-form" onSubmit={submit}>
      <div className="field"><label htmlFor="cf-name">Your name</label><input id="cf-name" name="name" autoComplete="name" required maxLength={100} /></div>
      <div className="field"><label htmlFor="cf-email">Your email</label><input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={200} /></div>
      <div className="field"><label htmlFor="cf-message">Message</label><textarea id="cf-message" name="message" rows={5} required maxLength={1500} /></div>
      <button type="submit" className="button primary" disabled={status === "sending"}>
        <Send size={18} aria-hidden /> {API_URL ? "Send message" : "Write email"}
      </button>
      <p className="form-status" role="status">{STATUS[status]}</p>
    </form>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is visible and selectable beside the button.
    }
  };
  const external = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <section className="contact" id="contact">
      <div className="contact-glow" aria-hidden />
      <div className="container contact-grid">
        <div data-reveal>
          <h2>Let's build something together</h2>
          <p className="lead">I'm open to roles in full-stack, backend and AI development.</p>
          <p className="email"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <button type="button" className="button secondary" onClick={copy}>
            {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
          <ul className="contact-links">
            <li><a href={profile.linkedin} {...external}><Linkedin size={20} aria-hidden /> LinkedIn</a></li>
            <li><a href={profile.github} {...external}><Github size={20} aria-hidden /> GitHub</a></li>
            <li><a href={profile.phoneHref}><Phone size={20} aria-hidden /> {profile.phone}</a></li>
          </ul>
        </div>
        <div data-reveal><ContactForm /></div>
      </div>
      <footer className="container site-footer"><p>© {new Date().getFullYear()} {profile.name}</p><p>{profile.location}</p></footer>
    </section>
  );
}
