import { Award } from "lucide-react";
import { Tilt } from "../components/Tilt";
import { certification, education } from "../content";

export function Education() {
  return (
    <section className="section container" id="education">
      <h2 data-reveal>Education and certification</h2>
      <div className="credentials">
        <ol className="schools">
          {education.map((e) => (
            <li key={e.title} data-reveal>
              <p className="meta">{e.period}</p>
              <div><h3>{e.title}</h3><p className="company">{e.place}</p></div>
              <p className="score"><strong>{e.score}</strong> {e.scoreLabel}</p>
            </li>
          ))}
        </ol>
        <div data-reveal>
          <Tilt max={7}>
            <article className="certificate">
              <Award size={36} strokeWidth={1.4} aria-hidden />
              <p className="cert-score">{certification.score}</p>
              <h3>{certification.title}</h3>
              <p>{certification.place}, {certification.period}</p>
              <p className="stack">{certification.topics.join(", ")}</p>
            </article>
          </Tilt>
        </div>
      </div>
    </section>
  );
}
