import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HERO } from "@/lib/data";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 0.62]);

  return (
    <section
      ref={ref}
      data-testid="hero"
      className="relative overflow-hidden"
      style={{ height: "100vh", minHeight: 640 }}
    >
      {/* Full-bleed image */}
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <img
          src={HERO.image}
          alt="Vanhiam — Stunning Occasion Wear"
          className="w-full h-full object-cover"
          data-testid="hero-image"
        />
      </motion.div>

      {/* Layered overlays for depth + legibility */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(20,12,8,.25) 0%, rgba(20,12,8,0) 35%, rgba(20,12,8,0) 55%, rgba(20,12,8,.55) 100%)",
          opacity: overlayOpacity,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(20,12,8,.45) 0%, rgba(20,12,8,.15) 38%, rgba(20,12,8,0) 60%)",
        }}
      />

      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col">
        <div className="v-container flex-1 flex flex-col justify-end pb-12 md:pb-20 pt-28 md:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              className="v-eyebrow"
              style={{ color: "rgba(250,245,236,.85)" }}
              data-testid="hero-eyebrow"
            >
              {HERO.eyebrow}
            </span>
          </motion.div>

          <h1
            data-testid="hero-title"
            className="v-display mt-4 md:mt-6"
            style={{
              fontSize: "clamp(64px, 11vw, 180px)",
              lineHeight: 0.88,
              color: "#FAF5EC",
              maxWidth: "10ch",
            }}
          >
            {HERO.title.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 90 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.05,
                  delay: 0.18 + i * 0.13,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
                style={{
                  fontStyle: i === 1 ? "italic" : "normal",
                  fontWeight: i === 1 ? 400 : 500,
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <div className="mt-8 md:mt-12 grid grid-cols-12 gap-6 items-end">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease: "easeOut" }}
              className="col-span-12 md:col-span-5 text-[15px] md:text-[17px]"
              style={{ color: "rgba(250,245,236,.92)", lineHeight: 1.65 }}
              data-testid="hero-copy"
            >
              {HERO.copy}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85, ease: "easeOut" }}
              className="col-span-12 md:col-span-5 md:col-start-8 md:justify-self-end"
            >
              <Link
                to={HERO.cta.to}
                className="v-cta"
                data-testid="hero-cta"
                style={{ background: "#FAF5EC", color: "var(--v-ink)" }}
              >
                {HERO.cta.label} <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* bottom strip */}
        <div className="v-container pb-5 md:pb-7 hidden md:flex items-center justify-between text-[11px] tracking-[.22em] uppercase" style={{ color: "rgba(250,245,236,.75)" }}>
          <span>Stunning Occasion Wear</span>
          <span className="flex items-center gap-3">Scroll <span className="block w-10 h-px" style={{ background: "rgba(250,245,236,.6)" }} /></span>
        </div>
      </div>
    </section>
  );
}
