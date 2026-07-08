import { profile, education, coursework, bootcamp, skillGroups, experience } from "../data/profile";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="max-w-4xl mx-auto px-6 pt-20 pb-24">
          <p className="font-mono text-xs text-accent uppercase tracking-widest mb-5">
            Software Developer &middot; Boston, MA
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-ink leading-[1.1] max-w-2xl">
            I build software, end to end.
          </h1>
          <p className="text-lg text-muted max-w-xl mt-6 leading-relaxed">{profile.tagline}</p>
          <div className="flex flex-wrap gap-3 mt-9">
            <a
              href="#projects"
              className="px-6 py-3 bg-ink text-paper font-medium hover:opacity-85 transition-opacity"
            >
              View my work
            </a>
            <a
              href={profile.resumeSoftware}
              download
              className="px-6 py-3 border border-ink text-ink hover:bg-ink hover:text-paper transition-colors"
            >
              Download resume
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-4xl mx-auto px-6 py-20 scroll-mt-20 border-b border-line">
        <Reveal>
          <p className="font-mono text-xs text-accent uppercase tracking-widest mb-4">About</p>
          <div className="grid md:grid-cols-5 gap-12">
            <p className="md:col-span-3 text-lg text-ink leading-relaxed">{profile.bio}</p>
            <div className="md:col-span-2">
              <p className="text-xs font-mono text-muted uppercase tracking-widest mb-3">Education</p>
              <ul className="space-y-4">
                {education.map((e) => (
                  <li key={e.degree} className="text-sm border-l-2 border-line pl-4">
                    <p className="text-ink font-medium">{e.school}</p>
                    <p className="text-muted">
                      {e.degree}
                      {e.detail ? ` · ${e.detail}` : ""}
                    </p>
                    <p className="text-muted font-mono text-xs mt-0.5">{e.dates}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-14">
          <p className="text-xs font-mono text-muted uppercase tracking-widest mb-4">Toolbox</p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-px bg-line border border-line">
            {skillGroups.map((g) => (
              <div key={g.label} className="bg-panel p-4">
                <p className="text-xs text-accent font-mono mb-2">{g.label}</p>
                <p className="text-sm text-ink leading-relaxed">{g.items.join(", ")}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-14">
          <p className="text-xs font-mono text-muted uppercase tracking-widest mb-4">
            M.S. Coursework
          </p>
          <div className="flex flex-wrap gap-2">
            {coursework.map((c) => (
              <span
                key={c.code}
                className="text-xs px-2.5 py-1.5 border border-line bg-panel text-muted"
                title={c.code}
              >
                {c.title}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={110} className="mt-10">
          <p className="text-xs font-mono text-muted uppercase tracking-widest mb-4">
            Bootcamp
          </p>
          <div className="border-l-2 border-line pl-4">
            <p className="text-ink font-medium text-sm">{bootcamp.school}</p>
            <p className="text-muted font-mono text-xs mt-0.5 mb-2">{bootcamp.dates}</p>
            <p className="text-sm text-muted leading-relaxed">{bootcamp.summary}</p>
          </div>
        </Reveal>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-4xl mx-auto px-6 py-20 scroll-mt-20 border-b border-line">
        <Reveal>
          <p className="font-mono text-xs text-accent uppercase tracking-widest mb-4">Selected work</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-ink mb-3">Projects</h2>
          <p className="text-muted max-w-2xl mb-12 leading-relaxed">
            Each one links to a full case study: the problem, my approach, and the specific
            bugs and trade-offs I ran into. I&rsquo;d rather show the messy parts than hide them.
          </p>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-5">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>

        {other.length > 0 && (
          <>
            <Reveal delay={80}>
              <p className="text-xs font-mono text-muted uppercase tracking-widest mt-14 mb-6">
                More projects
              </p>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-5">
              {other.map((p, i) => (
                <Reveal key={p.slug} delay={i * 60}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-4xl mx-auto px-6 py-20 scroll-mt-20">
        <Reveal>
          <p className="font-mono text-xs text-accent uppercase tracking-widest mb-4">Experience</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-ink mb-12">Where I&rsquo;ve worked</h2>
        </Reveal>
        <div className="space-y-10">
          {experience.map((e, i) => (
            <Reveal key={e.org} delay={i * 60}>
              <div className="grid md:grid-cols-4 gap-4 border-t border-line pt-8">
                <div className="md:col-span-1">
                  <p className="text-ink font-medium">{e.org}</p>
                  <p className="text-sm text-accent">{e.role}</p>
                  <p className="text-xs text-muted font-mono mt-1">{e.dates}</p>
                  <p className="text-xs text-muted">{e.location}</p>
                  {e.link && (
                    <a
                      href={e.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-accent underline underline-offset-2 mt-2 inline-block"
                    >
                      Visit site &rarr;
                    </a>
                  )}
                </div>
                <ul className="md:col-span-3 space-y-2">
                  {e.bullets.map((b) => (
                    <li key={b} className="text-sm text-muted leading-relaxed flex gap-2">
                      <span className="text-accent mt-1.5 shrink-0">&bull;</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
