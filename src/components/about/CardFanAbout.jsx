import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const CARDS = [
  { img: "/brand/cat-saree.jpg",        label: "Sarees" },
  { img: "/brand/cat-lehenga.jpg",      label: "Lehengas" },
  { img: "/brand/cat-kurta.jpg",        label: "Kurtas" },
  { img: "/brand/cat-coords.jpg",       label: "Co-Ords" },
  { img: "/brand/cat-dress.jpg",        label: "Dresses" },
  { img: "/brand/product-overcoat.jpg", label: "Outerwear" },
  { img: "/brand/hero-model.jpg",       label: "Couture" },
];

const STATE_D = [
  { x: -360, r: -26 }, { x: -240, r: -17 }, { x: -120, r: -8 },
  { x: 0, r: 0 }, { x: 120, r: 8 }, { x: 240, r: 17 }, { x: 360, r: 26 },
];
const STATE_T = [
  { x: -220, r: -22 }, { x: -150, r: -14 }, { x: -75, r: -7 },
  { x: 0, r: 0 }, { x: 75, r: 7 }, { x: 150, r: 14 }, { x: 220, r: 22 },
];
const STATE_M = [
  { x: -90, r: -18 }, { x: -60, r: -10 }, { x: -30, r: -5 },
  { x: 0, r: 0 }, { x: 30, r: 5 }, { x: 60, r: 10 }, { x: 90, r: 18 },
];

export default function CardFanAbout() {
  const wrapRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    if (!cards.length) return;

    const pick = () =>
      window.innerWidth < 576 ? STATE_M
      : window.innerWidth < 992 ? STATE_T
      : STATE_D;

    gsap.set(cards, { x: 0, y: 0, rotation: 0, opacity: 1, transformOrigin: "bottom center", zIndex: (i) => i + 1 });

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".v-fan-eyebrow", { opacity: 0, y: -20, duration: 0.5 })
      .from(".v-fan-h", { opacity: 0, y: 40, duration: 0.8 }, "-=0.2")
      .to({}, { duration: 0.6 })
      .addLabel("open")
      .to(cards, {
        x: (i) => pick()[i].x,
        rotation: (i) => pick()[i].r,
        duration: 1,
        stagger: 0.04,
      }, "open");

    const onResize = () => {
      const s = pick();
      gsap.to(cards, { duration: 0.55, x: (i) => s[i].x, rotation: (i) => s[i].r, ease: "power3.out" });
    };
    window.addEventListener("resize", onResize);

    const isTouch = window.matchMedia("(hover: none)").matches;
    const cleanups = [];

    cards.forEach((card, idx) => {
      const enter = () => gsap.to(card, { y: -28, scale: 1.05, zIndex: 100, duration: 0.35 });
      const leave = () => gsap.to(card, { y: 0, scale: 1, zIndex: idx + 1, duration: 0.35 });
      const tap   = () => { enter(); setTimeout(leave, 600); };

      if (isTouch) {
        card.addEventListener("touchstart", tap, { passive: true });
        cleanups.push(() => card.removeEventListener("touchstart", tap));
      } else {
        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);
        const move = (e) => {
          const r = card.getBoundingClientRect();
          const rx = -(e.clientY - r.top - r.height / 2) / 18;
          const ry = (e.clientX - r.left - r.width / 2) / 18;
          gsap.to(card, { rotateX: rx, rotateY: ry, transformPerspective: 1000, duration: 0.2 });
        };
        const flat = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.4 });
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", flat);
        cleanups.push(() => {
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
          card.removeEventListener("mousemove", move);
          card.removeEventListener("mouseleave", flat);
        });
      }
    });

    return () => {
      window.removeEventListener("resize", onResize);
      cleanups.forEach((c) => c());
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={wrapRef}
      className="relative overflow-hidden flex flex-col items-center justify-center py-20 md:py-28"
      style={{ background: "var(--v-bg)", minHeight: "min(820px, 100vh)" }}
      data-testid="about-cardfan"
    >
      <h1
        aria-hidden
        className="absolute select-none pointer-events-none whitespace-nowrap"
        style={{
          fontFamily: "var(--font-display)",
          top: "44%", left: "50%", transform: "translate(-50%,-50%)",
          fontSize: "clamp(80px, 18vw, 220px)",
          fontWeight: 700, color: "var(--v-ink)", opacity: 0.04, letterSpacing: "-0.02em",
        }}
      >
        Vanhiam
      </h1>

      <div className="text-center z-10 px-5">
        <span className="v-fan-eyebrow v-eyebrow opacity-60 block">About Us</span>
        <h2
          className="v-fan-h"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(40px, 8vw, 96px)",
            fontStyle: "italic", fontWeight: 500, color: "var(--v-gold)",
            lineHeight: 1, marginTop: 12,
          }}
        >
          Vanhiam
        </h2>
      </div>

      <div className="relative mt-8 md:mt-12" style={{ width: "100%", maxWidth: 1200, height: "min(60vh, 460px)" }}>
        {CARDS.map((c, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden cursor-pointer bg-white"
            style={{
              width: "clamp(120px, 22vw, 280px)",
              height: "clamp(190px, 33vw, 420px)",
              borderRadius: "var(--radius-card)",
              boxShadow: "0 25px 60px rgba(20,12,8,.18)",
              transition: "box-shadow .45s ease",
            }}
            data-testid={`fan-card-${i}`}
          >
            <img src={c.img} alt={c.label} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,.45), rgba(0,0,0,.05), transparent)" }} />
            <button
              className="absolute left-1/2 -translate-x-1/2 bottom-5 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[.14em]"
              style={{ background: "#fff", color: "#111", borderRadius: 999 }}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
