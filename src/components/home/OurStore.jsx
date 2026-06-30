import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { STORE_HERO } from "@/lib/data";

export default function OurStore() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={ref} data-testid="our-store" className="relative overflow-hidden" style={{ background: "var(--v-bg)" }}>
      <div className="v-container py-14 md:py-20">
        <span className="v-eyebrow opacity-60">The Atelier</span>
        <h2
          className="v-display mt-2 mb-8 md:mb-12"
          style={{ fontSize: "clamp(48px, 8vw, 120px)", color: "var(--v-gold)", fontStyle: "italic", fontWeight: 400 }}
          data-testid="our-store-title"
        >
          Our Store
        </h2>

        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden">
          <motion.img
            style={{ y, scale: 1.15 }}
            src={STORE_HERO.image}
            alt="Vanhiam atelier"
            className="absolute inset-0 w-full h-full object-cover"
            data-testid="our-store-image"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.35) 100%)" }} />

          <motion.div
            style={{ y: yText }}
            className="absolute bottom-0 left-0 right-0 p-8 md:p-14 text-white grid grid-cols-12 gap-6 items-end"
          >
            <div className="col-span-12 md:col-span-6">
              <div className="v-eyebrow opacity-80 mb-2">Visit us</div>
              <p className="text-[17px] md:text-[20px] leading-snug max-w-[420px]">
                {STORE_HERO.address}, <br /> {STORE_HERO.region}
              </p>
            </div>
            <div className="col-span-12 md:col-span-3">
              <div className="v-eyebrow opacity-80 mb-2">Hours</div>
              <p className="text-[14px]">{STORE_HERO.hours}<br /> {STORE_HERO.timings}</p>
            </div>
            <div className="col-span-12 md:col-span-3 md:text-right">
              <button
                className="v-cta"
                style={{ background: "rgba(250,245,236,.95)", color: "var(--v-ink)" }}
                data-testid="our-store-book"
              >
                Book an appointment
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
