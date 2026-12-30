import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { SkillIcon } from "../components/SkillIcon";
import { skillGroups, usedIn } from "../content";

export function Skills() {
  const [selected, setSelected] = useState("FastAPI");
  const places = usedIn(selected);
  return (
    <section className="section container" id="skills">
      <h2 data-reveal>Skills</h2>
      <div className="skills">
        <div className="skill-panel-wrap" data-reveal>
          <div className="glass skill-panel" aria-live="polite">
            <MotionConfig reducedMotion="user">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={selected} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.16 }}>
                  <div className="skill-hero"><SkillIcon name={selected} /></div>
                  <h3>{selected}</h3>
                  {places.length > 0 ? (
                    <>
                      <p>Where I've used it:</p>
                      <ul className="points">{places.map((p) => <li key={p}>{p}</li>)}</ul>
                    </>
                  ) : (
                    <p>Part of my toolkit, though not tied to a project on this page.</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </MotionConfig>
          </div>
          <p className="hint">Select a skill to see where I've used it.</p>
        </div>
        <div className="clusters">
          {skillGroups.map((group) => (
            <div className="cluster" key={group.label} data-reveal>
              <h3>{group.label}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <button type="button" className="skill" aria-pressed={selected === skill} onClick={() => setSelected(skill)}>
                      <SkillIcon name={skill} /> {skill}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
