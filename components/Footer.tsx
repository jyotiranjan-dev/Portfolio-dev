import { Github, Linkedin, Mail, Send, Heart } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t-3 border-ink dark:border-white bg-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-ink">
        <p className="font-display font-bold text-sm text-center sm:text-left">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:-translate-y-0.5 transition-transform">
            <Github size={20} />
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:-translate-y-0.5 transition-transform">
            <Linkedin size={20} />
          </a>
          <a href={profile.socials.email} aria-label="Email" className="hover:-translate-y-0.5 transition-transform">
            <Mail size={20} />
          </a>
          <a href={profile.socials.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="hover:-translate-y-0.5 transition-transform">
            <Send size={20} />
          </a>
        </div>

        <p className="font-display font-bold text-sm flex items-center gap-1.5">
          Built with <Heart size={14} className="fill-coral text-coral" aria-hidden="true" /> using Next.js
        </p>
      </div>
    </footer>
  );
}
