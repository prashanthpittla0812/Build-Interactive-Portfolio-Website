import { BrainCircuit, GitPullRequest, GraduationCap, Layers } from "lucide-react";
import { Tilt } from "../components/Tilt";
import { about } from "../content";

const ICONS = { fullstack: Layers, ai: BrainCircuit, practice: GitPullRequest, education: GraduationCap } as const;

export function About() {
  return (
    <section className="section container about" id="about">
      <div className="about-copy" data-reveal>
        <h2>About me</h2>
        <p className="big">{about.intro}</p>
        <p>{about.journey}</p>
      </div>
      <div className="about-cards">
        {about.cards.map((card) => {
          const Icon = ICONS[card.id as keyof typeof ICONS];
          return (
            <div key={card.id} data-reveal>
              <Tilt max={6}>
                <article className="glass info-card">
                  <Icon size={28} strokeWidth={1.6} aria-hidden />
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              </Tilt>
            </div>
          );
        })}
      </div>
    </section>
  );
}
