import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 bg-paper transition-shadow ${
        scrolled ? "shadow-[0_1px_0_0_var(--color-line)]" : ""
      }`}
    >
      <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link to="/" className="font-serif text-lg text-ink">
          Jena Pantano
        </Link>

        <nav className="hidden sm:flex items-center gap-8 text-sm text-muted">
          {links.map((l) => (
            <Link key={l.label} to={l.href} className="hover:text-ink transition-colors">
              {l.label}
            </Link>
          ))}
          <a
            href={profile.resumeSoftware}
            download
            className="px-4 py-2 border border-ink text-ink text-sm hover:bg-ink hover:text-paper transition-colors"
          >
            Resume
          </a>
        </nav>

        <button
          className="sm:hidden text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="sm:hidden border-t border-line px-6 py-4 flex flex-col gap-4 text-sm text-muted">
          {links.map((l) => (
            <Link key={l.label} to={l.href} onClick={() => setOpen(false)} className="hover:text-ink">
              {l.label}
            </Link>
          ))}
          <a href={profile.resumeSoftware} download className="text-accent">
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
