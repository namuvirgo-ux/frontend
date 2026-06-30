import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LATEST_CATEGORIES } from "@/lib/data";

export default function TheLatest() {
  const scroller = useRef(null);
  const [idx, setIdx] = useState(0);

  const scroll = (dir) => {
    const el = scroller.current;
    if (!el) return;
    const w = el.clientWidth * 0.7;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
    setIdx((i) => Math.max(0, Math.min(LATEST_CATEGORIES.length - 1, i + dir)));
  };

  return (
    <section
      data-testid="the-latest"
      style={{ background: "var(--v-bg-soft)" }}
      className="py-14 md:py-20"
    >
      <div className="v-container">
        <div className="flex items-end justify-between mb-8 md:mb-10">
          <div>
            <span className="v-eyebrow opacity-60">Featured Categories</span>
            <h2
              className="v-display mt-2"
              style={{
                fontSize: "clamp(40px, 6.5vw, 88px)",
                color: "var(--v-ink)",
                fontStyle: "italic",
                fontWeight: 400,
              }}
              data-testid="the-latest-title"
            >
              The Latest
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => scroll(-1)}
              data-testid="latest-prev"
              className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-[var(--v-ink)] hover:text-[var(--v-bg)] transition-colors"
              style={{ borderColor: "var(--v-ink)" }}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => scroll(1)}
              data-testid="latest-next"
              className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-[var(--v-ink)] hover:text-[var(--v-bg)] transition-colors"
              style={{ borderColor: "var(--v-ink)" }}
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="flex gap-5 md:gap-7 overflow-x-auto v-no-scroll snap-x snap-mandatory pb-2"
          data-testid="latest-scroller"
        >
          {LATEST_CATEGORIES.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="snap-start shrink-0 w-[78%] sm:w-[46%] md:w-[28%] lg:w-[22%]"
            >
              <Link
                to={`/collections/${c.id}`}
                className="v-img-lift block aspect-[3/4] relative bg-[var(--v-card)]"
                data-testid={`latest-card-${c.id}`}
              >
                <img src={c.image} alt={c.label} className="w-full h-full object-cover" />
              </Link>
              <div className="mt-4 flex items-center justify-between">
                <span className="v-nav text-[14px] uppercase tracking-[.16em]">{c.label}</span>
                <ArrowRight size={14} className="opacity-60" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
