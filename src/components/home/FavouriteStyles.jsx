import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function FavouriteStyles() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  return (
    <section
      ref={ref}
      data-testid="favourite-styles"
      style={{ background: "var(--v-bg-soft)" }}
      className="py-16 md:py-24 overflow-hidden"
    >
      <motion.div
        style={{ x: x1 }}
        className="whitespace-nowrap"
      >
        <span
          className="inline-block pr-10"
          style={{
            fontFamily: "var(--v-display)",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "clamp(72px, 14vw, 220px)",
            color: "transparent",
            WebkitTextStroke: "1px var(--v-ink)",
            letterSpacing: "-0.04em",
          }}
        >
          Your Favourite Styles
        </span>
        <span
          className="inline-block pr-10"
          style={{
            fontFamily: "var(--v-display)",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "clamp(72px, 14vw, 220px)",
            color: "var(--v-ink)",
            letterSpacing: "-0.04em",
          }}
        >
          In Your Wardrobe
        </span>
      </motion.div>
      <motion.div
        style={{ x: x2 }}
        className="whitespace-nowrap mt-2"
      >
        <span
          className="inline-block pr-10"
          style={{
            fontFamily: "var(--v-display)",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "clamp(72px, 14vw, 220px)",
            color: "var(--v-gold)",
            letterSpacing: "-0.04em",
          }}
        >
          ✦  Crafted in Bhubaneswar  ✦
        </span>
      </motion.div>
    </section>
  );
}
