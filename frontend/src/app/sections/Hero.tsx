import { Component, Fragment, lazy, Suspense, useCallback, useState, type ReactNode } from "react";
import { ArrowRight, Download } from "lucide-react";
import photo from "../../imports/profile.jpg";
import resumePdf from "../../imports/prashanth-pittla-resume.pdf";
import { profile } from "../content";

const HeroScene = lazy(() => import("../components/HeroScene"));

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

export function Hero() {
  const [supported] = useState(hasWebGL);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const [first, last] = profile.name.split(" ");
  return (
    <section className="hero" id="home" data-ready={ready}>
      {supported && (
        <Boundary>
          <Suspense fallback={null}><HeroScene onReady={onReady} /></Suspense>
        </Boundary>
      )}
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 aria-label={profile.name}>
            <span className="line" aria-hidden><span>{first}</span></span>
            <span className="line" aria-hidden><span>{last}</span></span>
          </h1>
          <p className="headline enter">{profile.headline.split(" | ").map((part, i) => <Fragment key={part}>{i > 0 && " | "}<span>{part}</span></Fragment>)}</p>
          <p className="lead enter">{profile.summary}</p>
          <div className="actions enter">
            <a className="button primary" href={resumePdf} download="Prashanth_Pittla_Resume.pdf"><Download size={18} aria-hidden /> Download resume</a>
            <a className="button secondary" href="#contact">Contact me <ArrowRight size={18} aria-hidden /></a>
          </div>
        </div>
        {/* Shown until the 3D portrait is ready, and kept wherever 3D is unavailable. */}
        <div className="hero-stage"><img src={photo} width="560" height="700" alt={`Portrait of ${profile.name}`} /></div>
      </div>
    </section>
  );
}
