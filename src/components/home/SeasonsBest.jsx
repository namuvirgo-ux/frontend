import { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SEASONS_BEST } from "@/lib/data";

export default function SeasonsBest() {
  const ref = useRef(null);
  const scroller = useRef(null);
  const [activeIdx, setActiveIdx] = useState(Math.floor(SEASONS_BEST.length / 2));

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Determine which card is closest to the viewport center
  const computeActive = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const elRect = el.getBoundingClientRect();
    const cx = elRect.left + elRect.width / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const r = child.getBoundingClientRect();
      const ccx = r.left + r.width / 2;
      const d = Math.abs(ccx - cx);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    });
    setActiveIdx(bestIdx);
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    computeActive();
    el.addEventListener("scroll", computeActive, { passive: true });
    window.addEventListener("resize", computeActive);
    return () => {
      el.removeEventListener("scroll", computeActive);
      window.removeEventListener("resize", computeActive);
    };
  }, [computeActive]);

  const scrollByCard = (dir) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.children[0];
    if (!card) return;
    const w = card.getBoundingClientRect().width + 28; // gap
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  // Subtle parallax on the band itself
  const y = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);

  return (
    <section
      ref={ref}
      data-testid="seasons-best"
      style={{ background: "var(--v-bg)" }}
      className="py-14 md:py-20 overflow-hidden"
    >
      <div className="v-container">
        <div className="flex items-end justify-between mb-8 md:mb-12">
          <div>
            <span className="v-eyebrow opacity-60">Editorial Spotlight</span>
            <h2
              className="v-display mt-2"
              style={{
                fontSize: "clamp(40px, 6.5vw, 96px)",
                color: "var(--v-gold)",
                fontStyle: "italic",
                fontWeight: 400,
              }}
              data-testid="seasons-best-title"
            >
              The Season's Best
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => scrollByCard(-1)}
              data-testid="seasons-best-prev"
              className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-[var(--v-ink)] hover:text-[var(--v-bg)] transition-colors"
              style={{ borderColor: "var(--v-ink)" }}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => scrollByCard(1)}
              data-testid="seasons-best-next"
              className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-[var(--v-ink)] hover:text-[var(--v-bg)] transition-colors"
              style={{ borderColor: "var(--v-ink)" }}
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <motion.div style={{ y }}>
        <div
          ref={scroller}
          className="flex gap-7 md:gap-8 overflow-x-auto v-no-scroll snap-x snap-mandatory pb-2 px-[8vw] md:px-[18vw] items-end"
          data-testid="seasons-best-list"
          style={{ scrollPadding: "0 18vw" }}
        >
          {SEASONS_BEST.map((p, i) => {
            const isActive = i === activeIdx;
            return (
              <Link
                key={p.id}
                to={`/product/${p.id}`}
                className="snap-center shrink-0 v-card-swap block"
                style={{
                  width: isActive ? "min(420px, 60vw)" : "min(280px, 42vw)",
                  transition:
                    "width .9s var(--v-ease-out), transform .9s var(--v-ease-out), filter .9s var(--v-ease-out)",
                  transform: isActive ? "translateY(-8px)" : "translateY(8px)",
                  filter: isActive ? "none" : "saturate(.7) brightness(.95)",
                }}
                data-testid={`seasons-best-card-${p.id}`}
              >
                <div
                  className="relative overflow-hidden bg-[var(--v-card)]"
                  style={{
                    aspectRatio: "3 / 4",
                    boxShadow: isActive
                      ? "0 30px 60px -30px rgba(20,12,8,.35)"
                      : "0 8px 24px -16px rgba(20,12,8,.25)",
                    transition: "box-shadow .9s var(--v-ease-out)",
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="v-card-front absolute inset-0 w-full h-full object-cover"
                  />
                  <img
                    src={p.alt}
                    alt={`${p.name} alt`}
                    className="v-card-back absolute inset-0 w-full h-full object-cover"
                  />
                  {isActive && (
                    <div
                      className="absolute left-3 top-3 px-3 py-1 text-[10px] uppercase tracking-[.18em]"
                      style={{ background: "var(--v-gold-bright)", borderRadius: 999 }}
                    >
                      Editor's Pick
                    </div>
                  )}
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[14px] md:text-[15px] font-medium leading-tight">{p.name}</div>
                    <div className="text-[12px] opacity-60 mt-1 uppercase tracking-[.14em]">{p.price}</div>
                  </div>
                  <div
                    className="text-[10px] uppercase tracking-[.18em] mt-1"
                    style={{ opacity: isActive ? 1 : 0.5, transition: "opacity .6s" }}
                  >
                    View →
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </motion.div>

      <div className="v-container mt-8 flex items-center justify-center gap-2">
        {SEASONS_BEST.map((p, i) => (
          <span
            key={p.id}
            className="block h-[2px] transition-all duration-700"
            style={{
              width: i === activeIdx ? 36 : 12,
              background: i === activeIdx ? "var(--v-ink)" : "rgba(26,26,26,.2)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
