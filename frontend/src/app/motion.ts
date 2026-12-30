import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Smooth scrolling and scroll-linked animation. Only loaded when motion is welcome. */
export function startMotion() {
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({ anchors: true, lerp: 0.12 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const ctx = gsap.context(() => {
    // Hide only what is still below the fold, so nothing visible blinks out.
    const below = gsap.utils
      .toArray<HTMLElement>("[data-reveal]")
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    gsap.set(below, { opacity: 0, y: 36 });
    ScrollTrigger.batch(below, {
      start: "top 90%",
      once: true,
      onEnter: (items) => gsap.to(items, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: "power3.out", clearProps: "transform" }),
    });

    gsap.utils.toArray<HTMLElement>("[data-line]").forEach((line) =>
      gsap.fromTo(line, { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: line.parentElement, start: "top 65%", end: "bottom 65%", scrub: 0.5 },
      }),
    );

    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) =>
      gsap.fromTo(el, { yPercent: 0 }, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      }),
    );
  });

  // Expanding a card changes the page height, which moves every trigger below it.
  let timer = 0;
  const observer = new ResizeObserver(() => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  });
  observer.observe(document.body);

  return () => {
    window.clearTimeout(timer);
    observer.disconnect();
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
