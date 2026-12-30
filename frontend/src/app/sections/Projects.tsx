import { ArrowUpRight, Github } from "lucide-react";
import { Disclosure } from "../components/Disclosure";
import { ProjectArt } from "../components/ProjectArt";
import { Tilt } from "../components/Tilt";
import { moreProjects, projects, type Project } from "../content";

const external = { target: "_blank", rel: "noopener noreferrer" };

function ProjectCard({ project: p, featured }: { project: Project; featured: boolean }) {
  return (
    <Tilt max={featured ? 1.5 : 3} className={featured ? "featured" : ""}>
      <article className="project">
        <div className="project-media">
          {p.image
            ? <img data-parallax src={p.image} alt={`${p.title} home page`} width="1200" height="750" loading="lazy" />
            : p.art && <ProjectArt kind={p.art} />}
        </div>
        <div className="project-body">
          <p className="meta">{p.context}, {p.period}</p>
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
          <dl className="case">
            <div><dt>Problem</dt><dd>{p.problem}</dd></div>
            <div><dt>Solution</dt><dd>{p.solution}</dd></div>
          </dl>
          <p className="stack">{p.stack.join(", ")}</p>
          <Disclosure label="Technical details" openLabel="Hide technical details" about={p.title}>
            <ul className="points">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
          </Disclosure>
          {(p.demo || p.repo) && (
            <div className="project-links">
              {p.demo && <a href={p.demo} {...external}>Live demo<span className="sr-only"> of {p.title}</span> <ArrowUpRight size={18} aria-hidden /></a>}
              {p.repo && <a href={p.repo} {...external}><Github size={18} aria-hidden /> Code<span className="sr-only"> for {p.title}</span></a>}
            </div>
          )}
        </div>
      </article>
    </Tilt>
  );
}

export function Projects() {
  return (
    <section className="section container" id="projects">
      <h2 data-reveal>Projects</h2>
      <div className="project-grid">
        {projects.map((p, i) => (
          <div key={p.id} className={i === 0 ? "span-all" : ""} data-reveal><ProjectCard project={p} featured={i === 0} /></div>
        ))}
      </div>
      <ul className="more" data-reveal>
        {moreProjects.map((p) => (
          <li key={p.title}>
            <div><h3>{p.title}</h3><p>{p.text}</p></div>
            <a href={p.href} {...external}>{p.action}<span className="sr-only">: {p.title}</span> <ArrowUpRight size={18} aria-hidden /></a>
          </li>
        ))}
      </ul>
    </section>
  );
}
