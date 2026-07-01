"use client";

import { FormEvent, useState } from "react";
import { Github, Linkedin, Mail, Send, SendHorizonal } from "lucide-react";
import { profile } from "@/lib/data";
import Card from "./ui/Card";
import Button from "./ui/Button";
import Alert from "./ui/Alert";
import Reveal from "./ui/Reveal";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    // honeypot: bots fill this hidden field, humans never see it
    if (formData.get("company_website")) {
      setStatus("success");
      form.reset();
      return;
    }

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
      company_website: String(formData.get("company_website") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data?.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg("Network error — please check your connection and try again.");
    }
  }

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      <Reveal>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl mb-3">
          Contact
        </h2>
        <div className="w-20 h-2 bg-blue border-2 border-ink dark:border-white mb-10" />
      </Reveal>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-10">
        <Reveal>
          <Card className="p-6 sm:p-8" hover={false}>
            <h3 className="font-display font-bold text-xl mb-1">
              Send a message
            </h3>
            <p className="text-sm text-ink/70 dark:text-white/70 mb-6">
              I read every message and reply within a couple of days.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Honeypot field — hidden from real users, visible to bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company_website">Company website</label>
                <input
                  type="text"
                  id="company_website"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div>
                <label htmlFor="name" className="block font-display font-bold text-sm mb-1.5">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-3 border-3 border-ink dark:border-white rounded-brut bg-white dark:bg-ink text-ink dark:text-white placeholder:text-ink/40 dark:placeholder:text-white/40 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-display font-bold text-sm mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="jane@example.com"
                  className="w-full px-4 py-3 border-3 border-ink dark:border-white rounded-brut bg-white dark:bg-ink text-ink dark:text-white placeholder:text-ink/40 dark:placeholder:text-white/40 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-display font-bold text-sm mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 border-3 border-ink dark:border-white rounded-brut bg-white dark:bg-ink text-ink dark:text-white placeholder:text-ink/40 dark:placeholder:text-white/40 focus:outline-none resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="lime"
                disabled={status === "loading"}
                icon={status === "loading" ? <SendHorizonal className="animate-pulse" size={18} /> : <Send size={18} />}
                className="w-full sm:w-auto"
              >
                {status === "loading" ? "Sending..." : "Send Message"}
              </Button>

              <div aria-live="polite">
                {status === "success" && (
                  <Alert type="success" message="Message sent — thanks for reaching out! I'll get back to you soon." />
                )}
                {status === "error" && <Alert type="error" message={errorMsg} />}
              </div>
            </form>
          </Card>
        </Reveal>

        <Reveal delay={0.1} className="space-y-5">
          <Card className="p-6 sm:p-8 bg-coral">
            <h3 className="font-display font-bold text-xl mb-4">
              Find me elsewhere
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 border-3 border-ink rounded-brut bg-white shadow-brut-sm hover:shadow-brut-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-semibold"
              >
                <Github size={20} aria-hidden="true" /> GitHub
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 border-3 border-ink rounded-brut bg-white shadow-brut-sm hover:shadow-brut-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-semibold"
              >
                <Linkedin size={20} aria-hidden="true" /> LinkedIn
              </a>
              <a
                href={profile.socials.email}
                className="flex items-center gap-3 px-4 py-3 border-3 border-ink rounded-brut bg-white shadow-brut-sm hover:shadow-brut-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-semibold"
              >
                <Mail size={20} aria-hidden="true" /> {profile.email}
              </a>
              <a
                href={profile.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 border-3 border-ink rounded-brut bg-white shadow-brut-sm hover:shadow-brut-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-semibold"
              >
                <Send size={20} aria-hidden="true" /> Telegram
              </a>
            </div>
          </Card>

          <Card className="p-6 sm:p-8 bg-blue text-white" hover={false}>
            <p className="font-display font-bold text-lg leading-snug">
              Open to freelance builds, full-time roles, and interesting
              AI/ML collaborations.
            </p>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
