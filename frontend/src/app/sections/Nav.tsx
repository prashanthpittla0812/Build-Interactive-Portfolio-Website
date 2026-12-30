import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { Menu, X } from "lucide-react";
import { profile } from "../content";

const LINKS = ["Home", "About", "Experience", "Projects", "Skills", "Education", "Contact"].map((label) => ({ label, id: label.toLowerCase() }));

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    // A section is active while it crosses a line 40% down the screen.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -59% 0px" },
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  return (
    <header className="site-header" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="container header-inner">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}>{profile.name}</a>
        <button
          type="button"
          className="icon-button menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <MotionConfig reducedMotion="user">
          <nav id="site-nav" className={open ? "open" : ""} aria-label="Main">
            {LINKS.map(({ label, id }) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>
                {label}
                {active === id && <motion.span className="nav-marker" layoutId="nav-marker" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              </a>
            ))}
          </nav>
        </MotionConfig>
      </div>
    </header>
  );
}
