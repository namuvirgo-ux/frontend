import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Play } from "lucide-react";
import { CAMPAIGN } from "@/lib/data";

export default function Campaign() {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-25%" });

  return (
    <section
      ref={ref}
      data-testid="campaign"
      className="relative overflow-hidden"
      style={{ background: "var(--v-bg)" }}
    >
      <div className="v-container py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden"
        >
          <video
            ref={videoRef}
            poster={CAMPAIGN.poster}
            src={CAMPAIGN.video}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            data-testid="campaign-video"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,.05) 0%, rgba(0,0,0,.35) 100%)" }} />

          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 text-white">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="v-eyebrow opacity-80"
            >
              {CAMPAIGN.eyebrow}
            </motion.span>
            <motion.h3
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="v-display mt-3 max-w-[760px]"
              style={{ fontSize: "clamp(32px, 5vw, 72px)", fontStyle: "italic", fontWeight: 400 }}
              data-testid="campaign-title"
            >
              {CAMPAIGN.title}
            </motion.h3>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-5"
            >
              <p className="max-w-[480px] text-[14px] md:text-[15px] opacity-90">{CAMPAIGN.copy}</p>
              <button
                className="v-cta self-start"
                style={{ background: "rgba(250,245,236,.95)", color: "var(--v-ink)" }}
                data-testid="campaign-play"
              >
                <Play size={14} fill="currentColor" /> Watch the film
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
