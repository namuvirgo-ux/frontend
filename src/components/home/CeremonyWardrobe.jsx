import { useRef, useState, useLayoutEffect, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CEREMONIES } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

/**
 * Ceremony Wardrobe — Hybrid pin:
 *   • CSS `position: sticky` provides reliable, smooth pinning (no layout side-effects).
 *   • GSAP ScrollTrigger with `scrub` provides ultra-smooth horizontal interpolation
 *     of the image rail across very long scroll distances.
 */
export default function CeremonyWardrobe() {
  const wrapRef = useRef(null);
  const railRef = useRef(null);
  const [active, setActive] = useState(0);
  const total = CEREMONIES.length;

  // Preload all ceremony images so the GSAP rail is smooth on cold cache.
  useEffect(() => {
    const links = CEREMONIES.map((c) => {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = c.image;
      link.fetchPriority = "high";
      document.head.appendChild(link);
      // Also kick off the network request via an Image() — covers Safari.
      const img = new Image();
      img.src = c.image;
      return link;
    });
    return () => {
      links.forEach((l) => l.parentNode && l.parentNode.removeChild(l));
    };
  }, []);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const rail = railRef.current;
    if (!wrap || !rail) return;

    const ctx = gsap.context(() => {
      // distance the rail must travel: total*100vw - 100vw
      const getDistance = () =>
        Math.max(0, rail.scrollWidth - window.innerWidth);

      gsap.to(rail, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              total - 1,
              Math.max(0, Math.round(self.progress * (total - 1)))
            );
            setActive((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);
      const r = setTimeout(() => ScrollTrigger.refresh(), 500);
      return () => {
        window.removeEventListener("resize", onResize);
        clearTimeout(r);
      };
    }, wrap);

    return () => ctx.revert();
  }, [total]);

  // Outer wrap is tall — it carries the scroll distance for the pinned content.
  // Inner sticky element is the actual visible "pinned" frame.
  return (
    <section
      ref={wrapRef}
      data-testid="ceremony-wardrobe"
      style={{ height: `${total * 100}vh`, background: "var(--v-bg)" }}
      className="relative"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        {/* Top label band */}
        <div className="v-container pt-24 md:pt-28 pb-4 md:pb-6 flex items-end justify-between">
          <div>
            <span className="v-eyebrow opacity-60">
              A Wardrobe for Every Ceremony
            </span>
            <h2
              className="v-display mt-2"
              style={{
                fontSize: "clamp(36px, 5.5vw, 80px)",
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              A wardrobe for every{" "}
              <span style={{ color: "var(--v-gold)" }}>Ceremony.</span>
            </h2>
          </div>
          <div className="hidden md:block text-right">
            <div className="v-eyebrow opacity-60 mb-1">Now Viewing</div>
            <div
              key={CEREMONIES[active].id}
              className="v-display text-[24px] md:text-[28px]"
              style={{ fontStyle: "italic", fontWeight: 500 }}
              data-testid="ceremony-current-label"
            >
              {CEREMONIES[active].label}
            </div>
          </div>
        </div>

        {/* Horizontal image rail */}
        <div className="flex-1 relative overflow-hidden">
          <div
            ref={railRef}
            className="absolute inset-y-0 left-0 flex items-center"
            style={{ width: `${total * 100}vw`, willChange: "transform" }}
          >
            {CEREMONIES.map((c, i) => (
              <div
                key={c.id}
                className="relative shrink-0 h-full flex items-center justify-center"
                style={{ width: "100vw" }}
              >
                <div
                  className="relative overflow-hidden"
                  style={{
                    width: "min(78vw, 920px)",
                    height: "min(72vh, 720px)",
                  }}
                >
                  <img
                    src={c.image}
                    alt={c.label}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{
                      transform: active === i ? "scale(1)" : "scale(1.04)",
                      transition: "transform 1.2s var(--v-ease-out)",
                    }}
                  />
                  <div
                    className="absolute bottom-5 left-5 px-4 py-2 backdrop-blur-md"
                    style={{
                      background: "rgba(250,245,236,.85)",
                      borderRadius: 999,
                    }}
                  >
                    <span className="v-eyebrow">
                      {c.label}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom progress */}
        <div className="v-container pb-8 md:pb-10">
          <div className="flex items-center gap-2" data-testid="ceremony-progress">
            {CEREMONIES.map((c, i) => (
              <div key={c.id} className="flex-1">
                <div
                  className="h-[2px] overflow-hidden"
                  style={{ background: "rgba(26,26,26,.12)" }}
                >
                  <div
                    style={{
                      height: "100%",
                      background: "var(--v-ink)",
                      width: i <= active ? "100%" : "0%",
                      transition: "width .55s var(--v-ease)",
                    }}
                  />
                </div>
                <div
                  className="mt-2 text-[10px] uppercase tracking-[.18em]"
                  style={{
                    opacity: i === active ? 1 : 0.45,
                    fontWeight: i === active ? 700 : 400,
                    transition: "opacity .4s",
                  }}
                >
                  {c.label.split(" ")[0]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
