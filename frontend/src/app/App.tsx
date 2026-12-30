import { useEffect } from "react";
import { Assistant } from "./components/Assistant";
import { CursorGlow } from "./components/CursorGlow";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";
import { Nav } from "./sections/Nav";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

export default function App() {
  useEffect(() => {
    document.getElementById("boot")?.classList.add("done");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    import("./motion")
      .then(({ startMotion }) => { if (!cancelled) stop = startMotion(); })
      .catch(() => { /* The page is complete without scroll effects. */ });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <CursorGlow />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Assistant />
    </>
  );
}
