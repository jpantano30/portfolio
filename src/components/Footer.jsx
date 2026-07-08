import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line mt-28">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">Get in touch</p>
        <h2 className="font-serif text-3xl sm:text-4xl text-ink mb-4">
          Let&rsquo;s talk about the role.
        </h2>
        <p className="text-muted max-w-xl mb-8 leading-relaxed">
          I&rsquo;m actively looking for software developer roles. If you want to talk through any
          project on this site, including the parts that broke, I&rsquo;m glad to walk
          through it.
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="px-5 py-2.5 bg-ink text-paper font-medium hover:opacity-85 transition-opacity"
          >
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 border border-ink text-ink hover:bg-ink hover:text-paper transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 border border-ink text-ink hover:bg-ink hover:text-paper transition-colors"
          >
            LinkedIn
          </a>
        </div>
        <p className="text-xs text-muted mt-16">
          Built by {profile.name} &middot; React + Vite + Tailwind &middot; source on{" "}
          <a href={profile.github} className="underline hover:text-accent">
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
