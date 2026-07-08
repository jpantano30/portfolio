import { Link, useParams, Navigate } from "react-router-dom";
import { getProjectBySlug, projects } from "../data/projects";
import Reveal from "../components/Reveal";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <Navigate to="/" replace />;

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="max-w-3xl mx-auto px-6 pt-16 pb-24">
      <Link to="/#projects" className="text-sm text-muted hover:text-accent inline-flex items-center gap-1.5 mb-10">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to projects
      </Link>

      <Reveal>
        <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">{project.year}</p>
        <h1 className="font-serif text-3xl sm:text-5xl text-ink mb-4">{project.title}</h1>
        <p className="text-lg text-muted leading-relaxed max-w-2xl">{project.tagline}</p>

        <div className="flex flex-wrap gap-1.5 mt-6">
          {project.tech.map((t) => (
            <span key={t} className="text-xs font-mono px-2.5 py-1 bg-panel-2 text-muted border border-line">
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer"
              className="px-4 py-2 bg-ink text-paper text-sm font-medium hover:opacity-85 transition-opacity">
              View live
            </a>
          )}
          {project.links.repo && (
            <a href={project.links.repo} target="_blank" rel="noreferrer"
              className="px-4 py-2 border border-ink text-ink text-sm hover:bg-ink hover:text-paper transition-colors">
              {project.links.repoLabel || "Repo"}
            </a>
          )}
          {project.links.secondaryRepo && (
            <a href={project.links.secondaryRepo} target="_blank" rel="noreferrer"
              className="px-4 py-2 border border-ink text-ink text-sm hover:bg-ink hover:text-paper transition-colors">
              {project.links.secondaryRepoLabel || "Backend repo"}
            </a>
          )}
        </div>
        {project.links.note && (
          <p className="text-xs text-muted mt-3 italic">{project.links.note}</p>
        )}
      </Reveal>

      {project.image && (
        <Reveal delay={60}>
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="w-full border border-line mt-12"
          />
        </Reveal>
      )}

      <Reveal delay={90} className="mt-14">
        <h2 className="font-serif text-xl text-ink mb-3">Overview</h2>
        <p className="text-muted leading-relaxed">{project.overview}</p>
      </Reveal>

      <Reveal delay={110} className="mt-12">
        <h2 className="font-serif text-xl text-ink mb-3">The problem</h2>
        <p className="text-muted leading-relaxed">{project.problem}</p>
      </Reveal>

      <Reveal delay={130} className="mt-12">
        <h2 className="font-serif text-xl text-ink mb-4">How I approached it</h2>
        <ul className="space-y-3">
          {project.approach.map((step) => (
            <li key={step} className="flex gap-3 text-muted leading-relaxed">
              <span className="text-accent shrink-0 mt-1 font-mono text-sm">&rarr;</span>
              {step}
            </li>
          ))}
        </ul>
      </Reveal>

      {project.challenges?.length > 0 && (
        <Reveal delay={150} className="mt-12">
          <h2 className="font-serif text-xl text-ink mb-4">{project.challengesLabel || "Challenges & what I'd say about them in an interview"}</h2>
          <div className="space-y-4">
            {project.challenges.map((c) => (
              <div key={c.title} className="border border-line bg-panel p-5">
                <p className="text-ink font-medium mb-1.5">{c.title}</p>
                <p className="text-sm text-muted leading-relaxed">{c.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      )}

      {project.futureFeatures?.length > 0 && (
        <Reveal delay={170} className="mt-12">
          <h2 className="font-serif text-xl text-ink mb-4">What I&rsquo;d build next</h2>
          <ul className="space-y-2">
            {project.futureFeatures.map((f) => (
              <li key={f} className="flex gap-3 text-muted leading-relaxed text-sm">
                <span className="text-accent-2 shrink-0 mt-1">&bull;</span>
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      <div className="border-t border-line mt-20 pt-8 flex items-center justify-between">
        <Link to="/#projects" className="text-sm text-muted hover:text-accent">
          &larr; All projects
        </Link>
        <Link to={`/projects/${next.slug}`} className="text-sm text-accent hover:opacity-70">
          Next: {next.title} &rarr;
        </Link>
      </div>
    </article>
  );
}
