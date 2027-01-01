"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// left %, top %, size px, colour, shape
const shapes = [
  [4, 18, 70, "#C8B6E2", "50%"], [88, 12, 100, "#B0DDD4", "30%"], [78, 45, 46, "#F9CBB3", "50%"],
  [8, 58, 90, "#F9CBB3", "50% 0"], [92, 72, 64, "#C8B6E2", "20%"], [14, 86, 50, "#B0DDD4", "50%"], [55, 92, 80, "#FFE66D", "40% 60%"],
] as const;

export default function Background() {
  const root = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      q(".shape").forEach((el, i) => {
        gsap.to(el, { x: "random(-20,20)", y: "random(-25,25)", rotation: "random(-60,60)", duration: "random(4,8)", repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(el.parentElement, { yPercent: -120 * ((i % 3) + 1), ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 1 } });
      });
      gsap.from("main > section:first-child > div:first-child > *", { y: 30, autoAlpha: 0, stagger: 0.12, duration: 0.7, ease: "power3.out" });
      gsap.from('img[src="/avatar.jpg"]', { scale: 0.6, autoAlpha: 0, duration: 1, ease: "back.out(1.6)" });
      gsap.to('img[src="/avatar.jpg"]', { y: -10, duration: 2.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.utils.toArray<HTMLElement>("main h2, main .card").forEach(el => {
        gsap.from(el, { y: 36, autoAlpha: 0, duration: 0.7, ease: "power2.out", clearProps: "all",
          onStart: () => { el.style.transition = "none"; }, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });
      const move = (e: PointerEvent) => gsap.to(root.current, { x: (e.clientX / innerWidth - 0.5) * 30, y: (e.clientY / innerHeight - 0.5) * 30, duration: 1 });
      window.addEventListener("pointermove", move);
      return () => window.removeEventListener("pointermove", move);
    });
    return () => mm.revert();
  }, [path]);
  return <div ref={root} aria-hidden className="fixed inset-0 -z-10 pointer-events-none">
    {shapes.map(([x, y, s, c, r], i) => <div key={i} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
      <div className="shape opacity-35" style={{ width: s, height: s, background: c, borderRadius: r }} />
    </div>)}
  </div>;
}
