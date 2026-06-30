import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { BEFORE_AFTER } from "@/lib/data";

export default function BeforeAfter() {
  const ref = useRef(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const update = useCallback((clientX) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  }, []);

  useEffect(() => {
    const move = (e) => dragging.current && update(e.touches ? e.touches[0].clientX : e.clientX);
    const up = () => (dragging.current = false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", move, { passive: true });
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    };
  }, [update]);

  return (
    <section
      data-testid="before-after"
      style={{ background: "#EBE0CD" }}
      className="py-14 md:py-20"
    >
      <div className="v-container">
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-end mb-10 md:mb-14">
          <div className="col-span-12 md:col-span-7">
            <span className="v-eyebrow opacity-60">{BEFORE_AFTER.eyebrow}</span>
            <h2
              className="v-display mt-3"
              style={{ fontSize: "clamp(40px, 6vw, 92px)", fontStyle: "italic", fontWeight: 400 }}
              data-testid="before-after-title"
            >
              {BEFORE_AFTER.title}
            </h2>
          </div>
          <p className="col-span-12 md:col-span-5 text-[14px] opacity-75 md:text-right">{BEFORE_AFTER.copy}</p>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[16/10] md:aspect-[21/10] select-none cursor-ew-resize overflow-hidden"
          data-testid="before-after-stage"
          onMouseDown={(e) => { dragging.current = true; update(e.clientX); }}
          onTouchStart={(e) => { dragging.current = true; update(e.touches[0].clientX); }}
        >
          {/* after image — full */}
          <img src={BEFORE_AFTER.afterImage} alt={BEFORE_AFTER.afterLabel} className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
          {/* before image — clipped */}
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <img src={BEFORE_AFTER.beforeImage} alt={BEFORE_AFTER.beforeLabel} className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
          </div>
          {/* handle */}
          <div
            className="absolute top-0 bottom-0 pointer-events-none"
            style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
            data-testid="before-after-handle"
          >
            <div className="w-px h-full" style={{ background: "rgba(255,255,255,.85)" }} />
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center"
              style={{
                width: 56,
                height: 56,
                background: "#FAF5EC",
                borderRadius: 999,
                boxShadow: "0 8px 24px rgba(0,0,0,.18)",
              }}
            >
              <ChevronRight size={18} />
            </div>
          </div>
          {/* labels */}
          <div className="absolute bottom-5 left-5 md:left-8 text-white">
            <div className="text-[11px] uppercase tracking-[.18em] opacity-90">{BEFORE_AFTER.beforeLabel}</div>
            <a className="v-link text-[12px] opacity-90" href="#">View product</a>
          </div>
          <div className="absolute bottom-5 right-5 md:right-8 text-white text-right">
            <div className="text-[11px] uppercase tracking-[.18em] opacity-90">{BEFORE_AFTER.afterLabel}</div>
            <a className="v-link text-[12px] opacity-90" href="#">View product</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
