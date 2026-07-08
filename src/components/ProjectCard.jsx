import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group block border border-line bg-panel overflow-hidden hover:border-ink transition-colors"
    >
      <div className="aspect-video bg-panel-2 overflow-hidden relative border-b border-line">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-mono text-xs text-muted px-3 py-1.5 border border-line bg-panel">
              $ {project.title.toLowerCase().replace(/\s+/g, "-")} --run
            </span>
          </div>
        )}
        <div className="absolute top-3 right-3 font-mono text-[11px] text-muted bg-panel px-2 py-1 border border-line">
          {project.year}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-serif text-lg text-ink group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-muted mt-1.5 leading-relaxed">{project.tagline}</p>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="text-[11px] font-mono px-2 py-1 bg-panel-2 text-muted border border-line"
            >
              {t}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm text-accent mt-5 font-medium">
          Read the case study
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
