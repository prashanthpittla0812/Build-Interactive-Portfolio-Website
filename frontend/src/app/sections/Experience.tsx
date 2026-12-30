import { Disclosure } from "../components/Disclosure";
import { experience } from "../content";

export function Experience() {
  return (
    <section className="section container" id="experience">
      <h2 data-reveal>Experience</h2>
      <div className="timeline">
        <div className="timeline-track" aria-hidden><span data-line /></div>
        {experience.map((job, i) => (
          <article className="job" key={job.company} data-reveal>
            <div className="job-mark" aria-hidden>{job.initials}</div>
            <div className="glass job-card">
              <div className="job-head">
                <div>
                  <h3>{job.role}</h3>
                  <p className="company">{job.company}</p>
                </div>
                <p className="meta">{job.period}</p>
              </div>
              <p>{job.summary}</p>
              <Disclosure label="Show responsibilities" openLabel="Hide responsibilities" about={job.company} defaultOpen={i === 0}>
                <ul className="points">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <p className="stack">{job.stack.join(", ")}</p>
              </Disclosure>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
