import { useRef, useState, useLayoutEffect, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { BRAND, FOOTER_LINKS } from "@/lib/data";
import CardFanAbout from "@/components/about/CardFanAbout";

gsap.registerPlugin(ScrollTrigger);

/* ================================================================
   Vanhiam — About Us
   10 luxury editorial sections, all sharing the website's design
   system (Cormorant/Archivo/Fraunces · warm cream · gold accent).
   ================================================================ */

/* ── Shared data ─────────────────────────────────────────────── */

const HERO_LINES = [
  { word: "Cloth,", italic: false },
  { word: "carefully", italic: true },
  { word: "kept.", italic: false },
];

const STORY_PARAS = [
  "Vanhiam was founded in 2011 on a single, slow Sunday in Bhubaneswar — three artisans, one Banarasi loom, and a quiet conviction that ceremony deserves clothing made by people, not by machines.",
  "Fifteen years on, our atelier is still anchored in that first room. We have grown into a studio of sixty hands, but the philosophy has not changed: cloth is woven slowly, garments are finished by a single artisan, and every commission is a quiet conversation between maker and wearer.",
  "Our design language sits between heritage and the modern wardrobe. Hand-loomed silks, mulmul cottons and metallic warps — re-cut into silhouettes a contemporary woman recognises as her own.",
];

const CRAFT = [
  {
    eyebrow: "Cloth",
    title: "Hand-loomed at source.",
    body: "We weave with families we have known for more than a decade — silks from Banaras, mulmul from Bengal, metallic warps from Surat. The loom is set by hand, the thread is counted, and the cloth is measured in feet, not metres.",
    image: "/brand/cat-saree.jpg",
    side: "right",
  },
  {
    eyebrow: "Detail",
    title: "Stitched, set, steamed, repeated.",
    body: "Each pleat is tucked, anchored, steamed and re-set across five working days. The seam allowances are pressed open by hand. Linings are anchored with invisible silk thread so the garment never twists with wear.",
    image: "/brand/cat-lehenga.jpg",
    side: "left",
  },
  {
    eyebrow: "Finishing",
    title: "By one artisan, beginning to end.",
    body: "The hand that begins a Vanhiam garment is the hand that finishes it. Eighteen to twenty-four working days per piece. Mother-of-pearl finishings, hand-attached hooks, signature interior bias-binding in our atelier ribbon.",
    image: "/brand/cat-kurta.jpg",
    side: "right",
  },
];

const PROCESS = [
  { step: "01", title: "Sketch", body: "Maya begins with a single charcoal silhouette — sometimes drawn over a press photograph, sometimes over an old miniature painting from the Bhubaneswar archive." },
  { step: "02", title: "Toile", body: "The first muslin is cut in the atelier the same week. We pin, drape, photograph, undo. Most garments are toiled three or four times before a pattern is set." },
  { step: "03", title: "Cloth", body: "Yarn is dyed, the loom is set, the cloth is woven. We accept only the bolts that pass our hand-read — uneven warps are returned to the weaver." },
  { step: "04", title: "Cut", body: "The pattern is laid on the loomed cloth by a single cutter. No machine cuts a Vanhiam garment. Bias is read by eye, never by table." },
  { step: "05", title: "Hand", body: "Pleating, embroidery, lining, hand-tucking. The artisan stays with the piece for the full eighteen-day cycle." },
  { step: "06", title: "Closet", body: "The finished garment is steamed, photographed in our daylight studio, wrapped in mulmul and signed before it leaves the atelier." },
];

const VALUES = [
  { id: "craft", label: "Craftsmanship", phrase: "We make by hand because the hand still knows more than the machine." },
  { id: "exclusivity", label: "Exclusivity", phrase: "Every silhouette is cut in small editions — never the same garment twice." },
  { id: "expression", label: "Personal Expression", phrase: "Vanhiam is not a uniform. It is a wardrobe of conviction, worn to your own rhythm." },
  { id: "timeless", label: "Timeless Design", phrase: "We design for the second wearing, the tenth, the inheritance — never for the season." },
  { id: "modern", label: "Modern Luxury", phrase: "Heritage cloth, contemporary cut. A quiet luxury, anchored in the slow making." },
];

const LOOKBOOK = [
  "/brand/cat-saree.jpg",
  "/brand/cat-lehenga.jpg",
  "/brand/cat-kurta.jpg",
  "/brand/cat-coords.jpg",
  "/brand/cat-dress.jpg",
  "/brand/product-overcoat.jpg",
  "/brand/store-interior.jpg",
  "/brand/hero-model.jpg",
];

const PRESS = ["Vogue India", "Harper's Bazaar", "Elle", "Verve", "Grazia", "Femina", "The Voice of Fashion", "Vogue Arabia"];

/* ── 01 · Editorial hero ──────────────────────────────────────── */

function HeroEditorial() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const dim = useTransform(scrollYProgress, [0, 1], [0.32, 0.7]);

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ height: "100vh", minHeight: 680 }} data-testid="about-hero">
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <img src="/brand/hero-model.jpg" alt="Vanhiam — The Atelier" className="w-full h-full object-cover" />
      </motion.div>
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(20,12,8,.35) 0%, rgba(20,12,8,0) 32%, rgba(20,12,8,0) 60%, rgba(20,12,8,.7) 100%)",
          opacity: dim,
        }}
      />
      <div className="absolute inset-0 flex flex-col">
        <div className="v-container flex-1 flex flex-col justify-end pb-12 md:pb-16 pt-28 md:pt-32">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="v-eyebrow"
            style={{ color: "rgba(250,245,236,.85)" }}
            data-testid="about-eyebrow"
          >
            House of Vanhiam · Est. 2011 · Bhubaneswar
          </motion.span>
          <h1
            className="v-display mt-4 md:mt-6"
            style={{ fontSize: "clamp(64px, 12vw, 196px)", lineHeight: 0.88, color: "#FAF5EC", maxWidth: "14ch" }}
            data-testid="about-title"
          >
            {HERO_LINES.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 90 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.05, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-[0.22em]"
                style={{ fontStyle: w.italic ? "italic" : "normal", fontWeight: w.italic ? 400 : 500 }}
              >
                {w.word}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1 }}
            className="mt-8 md:mt-10 max-w-[520px] text-[15px] md:text-[17px]"
            style={{ color: "rgba(250,245,236,.92)", lineHeight: 1.65 }}
          >
            An atelier of ceremonial Indian fashion. Hand-loomed, hand-cut, hand-finished — from a quiet studio in Bhubaneswar to wardrobes across the world.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

/* ── 02 · Our Story (asymmetric) ──────────────────────────────── */

function OurStory() {
  return (
    <section className="py-24 md:py-32" style={{ background: "var(--v-bg)" }} data-testid="about-story">
      <div className="v-container">
        <div className="grid grid-cols-12 gap-6 md:gap-12 mb-12 md:mb-16">
          <span className="col-span-12 md:col-span-3 v-eyebrow opacity-60">Our Story</span>
          <h2 className="col-span-12 md:col-span-9 v-display" style={{ fontSize: "clamp(40px, 6vw, 88px)", fontStyle: "italic", fontWeight: 400, lineHeight: 1.02 }}>
            A house begun on a Sunday afternoon.
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-6 md:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 md:col-span-5 md:sticky md:top-[110px]"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img src="/brand/store-interior.jpg" alt="The Vanhiam atelier in Bhubaneswar" className="w-full h-full object-cover" />
            </div>
            <p className="mt-4 text-[12px] uppercase tracking-[.18em] opacity-60">The Vanhiam atelier · Patia, Bhubaneswar</p>
          </motion.div>

          <div className="col-span-12 md:col-span-7 md:pl-6 space-y-7 md:space-y-9">
            {STORY_PARAS.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={i === 0 ? "v-display" : "text-[16px] md:text-[17px] opacity-85 leading-relaxed"}
                style={
                  i === 0
                    ? { fontSize: "clamp(24px, 2.6vw, 32px)", lineHeight: 1.32, fontStyle: "italic", fontWeight: 400 }
                    : {}
                }
              >
                {p}
              </motion.p>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="pt-2"
            >
              <div className="v-script text-[28px] md:text-[36px]" style={{ color: "var(--v-gold)" }}>
                — Maya Patnaik, Founder
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 03 · Craftsmanship (alternating) ─────────────────────────── */

function Craftsmanship() {
  return (
    <section data-testid="about-craft">
      {CRAFT.map((c, i) => (
        <div key={c.title} className="py-20 md:py-28" style={{ background: i % 2 === 0 ? "var(--v-bg-soft)" : "var(--v-bg-warm)" }}>
          <div className="v-container">
            {i === 0 && (
              <div className="mb-12 md:mb-16">
                <span className="v-eyebrow opacity-60">Craftsmanship</span>
                <h2 className="v-display mt-2" style={{ fontSize: "clamp(40px, 6vw, 88px)", fontStyle: "italic", fontWeight: 400 }}>
                  The slow making.
                </h2>
              </div>
            )}
            <div className="grid grid-cols-12 gap-6 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: c.side === "left" ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className={`col-span-12 md:col-span-5 ${c.side === "right" ? "md:order-2" : ""}`}
              >
                <span className="v-eyebrow opacity-60">{c.eyebrow}</span>
                <h3 className="v-display mt-3" style={{ fontSize: "clamp(30px, 4vw, 52px)", fontStyle: "italic", fontWeight: 400, lineHeight: 1.05 }}>
                  {c.title}
                </h3>
                <p className="mt-6 text-[15px] md:text-[16px] opacity-80 leading-relaxed max-w-[460px]">{c.body}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 1.06 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                className={`col-span-12 md:col-span-7 ${c.side === "right" ? "md:order-1" : ""}`}
              >
                <div className="aspect-[5/4] overflow-hidden">
                  <img src={c.image} alt={c.title} className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ── 04 · The Design Process — horizontal pinned timeline ─────── */

function DesignProcess() {
  const wrapRef = useRef(null);
  const railRef = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const rail = railRef.current;
    if (!wrap || !rail) return;
    // Skip GSAP horizontal animation on mobile (stacked layout instead)
    if (window.matchMedia("(max-width: 767px)").matches) return;

    const ctx = gsap.context(() => {
      const getDist = () => Math.max(0, rail.scrollWidth - window.innerWidth + 64);
      gsap.to(rail, {
        x: () => -getDist(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(PROCESS.length - 1, Math.max(0, Math.round(self.progress * (PROCESS.length - 1))));
            setActive((p) => (p === idx ? p : idx));
          },
        },
      });
      const r = setTimeout(() => ScrollTrigger.refresh(), 400);
      return () => clearTimeout(r);
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Desktop — pinned horizontal */}
      <section
        ref={wrapRef}
        className="hidden md:block relative"
        style={{ height: `${PROCESS.length * 90}vh`, background: "var(--v-bg)" }}
        data-testid="about-process"
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
          <div className="v-container pt-24 md:pt-28 pb-6 flex items-end justify-between">
            <div>
              <span className="v-eyebrow opacity-60">The Design Process</span>
              <h2 className="v-display mt-2" style={{ fontSize: "clamp(40px, 5.5vw, 80px)", fontStyle: "italic", fontWeight: 400 }}>
                From sketch to closet.
              </h2>
            </div>
            <div className="text-right">
              <div className="v-eyebrow opacity-60 mb-1">Now</div>
              <div key={active} className="v-display text-[28px]" style={{ fontStyle: "italic", fontWeight: 500 }}>
                {PROCESS[active].title}
              </div>
            </div>
          </div>

          <div className="flex-1 relative overflow-hidden">
            <div
              ref={railRef}
              className="absolute inset-y-0 left-0 flex items-center gap-10 px-8"
              style={{ willChange: "transform" }}
            >
              {PROCESS.map((p, i) => (
                <div
                  key={p.step}
                  className="shrink-0 flex flex-col"
                  style={{ width: "min(520px, 60vw)", opacity: active === i ? 1 : 0.55, transition: "opacity .6s var(--v-ease)" }}
                >
                  <div className="aspect-[5/6] overflow-hidden">
                    <img src={LOOKBOOK[i % LOOKBOOK.length]} alt={p.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <div className="v-display" style={{ fontSize: 28, fontStyle: "italic", fontWeight: 500 }}>{p.title}</div>
                    </div>
                  </div>
                  <p className="mt-4 text-[14px] opacity-75 max-w-[420px] leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="v-container pb-8">
            <div className="flex gap-2">
              {PROCESS.map((_, i) => (
                <div key={i} className="flex-1 h-[2px]" style={{ background: "rgba(26,26,26,.12)" }}>
                  <div style={{ height: "100%", background: "var(--v-ink)", width: i <= active ? "100%" : "0%", transition: "width .55s var(--v-ease)" }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile — stacked cards */}
      <section className="md:hidden py-16" style={{ background: "var(--v-bg)" }}>
        <div className="v-container mb-10">
          <span className="v-eyebrow opacity-60">The Design Process</span>
          <h2 className="v-display mt-2" style={{ fontSize: "clamp(36px, 9vw, 64px)", fontStyle: "italic", fontWeight: 400 }}>
            From sketch to closet.
          </h2>
        </div>
        <div className="space-y-12">
          {PROCESS.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="v-container"
            >
              <div className="aspect-[4/5] overflow-hidden mb-4">
                <img src={LOOKBOOK[i % LOOKBOOK.length]} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <div className="v-display text-[28px]" style={{ fontStyle: "italic", fontWeight: 500 }}>{p.title}</div>
              <p className="mt-3 text-[14px] opacity-80 leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ── 05 · The Atelier — parallax store ────────────────────────── */

function Atelier() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: "var(--v-bg)" }} data-testid="about-atelier">
      <div className="v-container py-20 md:py-28">
        <span className="v-eyebrow opacity-60">The Atelier</span>
        <h2 className="v-display mt-2 mb-10 md:mb-14" style={{ fontSize: "clamp(48px, 8vw, 120px)", color: "var(--v-gold)", fontStyle: "italic", fontWeight: 400 }}>
          A room in Bhubaneswar.
        </h2>
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden">
          <motion.img
            style={{ y, scale: 1.15 }}
            src="/brand/store-interior.jpg"
            alt="Inside the Vanhiam atelier"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.45) 100%)" }} />
          <motion.div
            style={{ y: yText }}
            className="absolute bottom-0 left-0 right-0 p-8 md:p-14 text-white grid grid-cols-12 gap-6 items-end"
          >
            <div className="col-span-12 md:col-span-6">
              <div className="v-eyebrow opacity-80 mb-2">Visit us</div>
              <p className="text-[17px] md:text-[20px] leading-snug max-w-[420px]">{BRAND.store.address}</p>
            </div>
            <div className="col-span-12 md:col-span-3">
              <div className="v-eyebrow opacity-80 mb-2">Hours</div>
              <p className="text-[14px]">{BRAND.store.hours}</p>
            </div>
            <div className="col-span-12 md:col-span-3 md:text-right">
              <Link to="/contact" className="v-cta" style={{ background: "rgba(250,245,236,.95)", color: "var(--v-ink)" }}>
                Book a private viewing
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── 06 · Brand Values — oversized typographic ────────────────── */

function BrandValues() {
  return (
    <section className="py-20 md:py-28" style={{ background: "var(--v-ink)", color: "#FAF5EC" }} data-testid="about-values">
      <div className="v-container">
        <div className="grid grid-cols-12 gap-6 md:gap-12 mb-12">
          <span className="col-span-12 md:col-span-3 v-eyebrow" style={{ color: "rgba(250,245,236,.6)" }}>What we hold to</span>
          <h2 className="col-span-12 md:col-span-9 v-display" style={{ fontSize: "clamp(36px, 5vw, 72px)", fontStyle: "italic", fontWeight: 400, lineHeight: 1.02 }}>
            Five quiet convictions.
          </h2>
        </div>
        <div>
          {VALUES.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-12 gap-4 md:gap-10 py-8 md:py-12 border-t"
              style={{ borderColor: "rgba(235,227,210,.18)" }}
            >
              <div className="col-span-12 md:col-span-3 flex items-center gap-4">
                <span className="v-display text-[28px] md:text-[40px]" style={{ color: "var(--v-gold-bright)" }}>0{i + 1}</span>
                <span className="v-eyebrow opacity-70">{v.label}</span>
              </div>
              <p
                className="col-span-12 md:col-span-9 v-display"
                style={{ fontSize: "clamp(28px, 3.5vw, 56px)", lineHeight: 1.15, fontWeight: 400, fontStyle: "italic", color: "#FAF5EC" }}
              >
                {v.phrase}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 07 · Featured Lookbook — magazine grid ───────────────────── */

function Lookbook() {
  return (
    <section className="py-20 md:py-28" style={{ background: "var(--v-bg)" }} data-testid="about-lookbook">
      <div className="v-container mb-10 md:mb-14 flex items-end justify-between">
        <div>
          <span className="v-eyebrow opacity-60">Lookbook</span>
          <h2 className="v-display mt-2" style={{ fontSize: "clamp(40px, 6vw, 88px)", fontStyle: "italic", fontWeight: 400 }}>
            Spring · Summer 2026.
          </h2>
        </div>
        <Link to="/collections" className="hidden md:inline-flex v-link text-[12px] uppercase tracking-[.18em] items-center gap-2">
          The full season <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* Magazine grid — desktop */}
      <div className="hidden md:block v-container">
        <div className="grid grid-cols-12 gap-4 md:gap-5">
          {[
            { src: LOOKBOOK[0], cls: "col-span-5 row-span-2 aspect-[4/5]" },
            { src: LOOKBOOK[1], cls: "col-span-4 aspect-[4/3]" },
            { src: LOOKBOOK[2], cls: "col-span-3 aspect-[3/4]" },
            { src: LOOKBOOK[3], cls: "col-span-3 aspect-[3/4]" },
            { src: LOOKBOOK[4], cls: "col-span-4 aspect-[4/3]" },
            { src: LOOKBOOK[5], cls: "col-span-6 aspect-[16/9]" },
            { src: LOOKBOOK[6], cls: "col-span-6 aspect-[16/9]" },
          ].map((cell, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.05 }}
              className={`${cell.cls} overflow-hidden v-img-lift`}
            >
              <img src={cell.src} alt={`Lookbook ${i + 1}`} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile — swipe rail */}
      <div className="md:hidden flex gap-4 overflow-x-auto v-no-scroll snap-x snap-mandatory pl-5">
        {LOOKBOOK.slice(0, 7).map((src, i) => (
          <div key={i} className="snap-center shrink-0 w-[78%] aspect-[3/4] overflow-hidden">
            <img src={src} alt={`Lookbook ${i + 1}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── 08 · Press / Recognition ─────────────────────────────────── */

function Press() {
  return (
    <section
      className="py-12 md:py-16 overflow-hidden"
      style={{ background: "var(--v-bg-soft)", borderTop: "1px solid var(--v-line)", borderBottom: "1px solid var(--v-line)" }}
      data-testid="about-press"
    >
      <div className="v-container mb-6 flex items-center justify-between">
        <span className="v-eyebrow opacity-60">As seen in</span>
        <span className="v-eyebrow opacity-50 hidden md:inline">Press · 2018 — 2026</span>
      </div>
      <div className="overflow-hidden">
        <div className="v-marquee-track">
          {Array.from({ length: 3 }).map((_, k) => (
            <div key={k} className="inline-flex items-center gap-14 pr-14">
              {PRESS.map((p) => (
                <span
                  key={`${k}-${p}`}
                  className="v-display whitespace-nowrap"
                  style={{ fontSize: "clamp(28px, 3.5vw, 52px)", fontStyle: "italic", fontWeight: 400, opacity: 0.78 }}
                >
                  {p}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 09 · Visit Us ────────────────────────────────────────────── */

function VisitUs() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden" style={{ background: "var(--v-bg-warm)" }} data-testid="about-visit">
      <div className="v-container grid grid-cols-12 gap-6 md:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-6"
        >
          <span className="v-eyebrow opacity-60">Visit us</span>
          <h2 className="v-display mt-2 mb-6" style={{ fontSize: "clamp(44px, 7vw, 96px)", fontStyle: "italic", fontWeight: 400, lineHeight: 1 }}>
            The atelier, in person.
          </h2>
          <p className="text-[15px] md:text-[16px] opacity-80 max-w-[460px] leading-relaxed">
            Walk-ins welcome between Monday and Sunday. For made-to-measure consultations and private wedding viewings, please book ahead — our concierge will hold the studio for you.
          </p>
          <div className="mt-8 space-y-4 text-[14px]">
            <div className="flex items-start gap-3"><MapPin size={16} className="mt-1 opacity-70" /><div><div className="v-eyebrow opacity-60 mb-0.5">Address</div><p>{BRAND.store.address}</p></div></div>
            <div className="flex items-start gap-3"><Phone size={16} className="mt-1 opacity-70" /><div><div className="v-eyebrow opacity-60 mb-0.5">Phone</div><a className="v-link" href={`tel:${FOOTER_LINKS.contact.phone}`}>{FOOTER_LINKS.contact.phone}</a></div></div>
            <div className="flex items-start gap-3"><Mail size={16} className="mt-1 opacity-70" /><div><div className="v-eyebrow opacity-60 mb-0.5">Email</div><a className="v-link" href={`mailto:${FOOTER_LINKS.contact.email}`}>{FOOTER_LINKS.contact.email}</a></div></div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" className="v-cta" data-testid="about-cta">Book an appointment <ArrowRight size={16} /></Link>
            <a
              href="https://maps.google.com/?q=Patia+Bhubaneswar"
              target="_blank"
              rel="noreferrer"
              className="v-cta v-cta-ghost"
            >
              Directions <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-6"
        >
          <div className="grid grid-cols-12 gap-3 md:gap-4">
            <div className="col-span-7 aspect-[3/4] overflow-hidden">
              <img src="/brand/store-interior.jpg" alt="Vanhiam atelier" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-5 flex flex-col gap-3 md:gap-4">
              <div className="aspect-[4/5] overflow-hidden">
                <img src="/brand/cat-saree.jpg" alt="Detail" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] overflow-hidden">
                <img src="/brand/cat-lehenga.jpg" alt="Atelier" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Page ─────────────────────────────────────────────────────── */

export default function About() {
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="v-page-fade" data-testid="page-about">
      <HeroEditorial />
      <CardFanAbout />
      <OurStory />
      <Craftsmanship />
      <DesignProcess />
      <Atelier />
      <BrandValues />
      <Lookbook />
      <Press />
      <VisitUs />
    </div>
  );
}
