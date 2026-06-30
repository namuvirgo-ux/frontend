import { useState } from "react";
import { Shield, Award, Globe, RefreshCw, Heart, Star, ChevronDown, Camera, Instagram, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

/* ─── Trust Badges (inserted directly below purchase information) ── */

export function TrustBadges() {
  const items = [
    { Icon: Shield, label: "Secure Checkout", note: "256-bit encryption" },
    { Icon: Award, label: "Premium Quality", note: "Hand-finished in our atelier" },
    { Icon: Globe, label: "Worldwide Shipping", note: "Complimentary, fully insured" },
    { Icon: RefreshCw, label: "Easy Returns", note: "14-day store credit" },
    { Icon: Heart, label: "Made with Care", note: "18–24 days per garment" },
  ];

  return (
    <section
      className="py-10 md:py-12"
      style={{ background: "var(--v-bg-soft)", borderTop: "1px solid var(--v-line-soft)", borderBottom: "1px solid var(--v-line-soft)" }}
      data-testid="pdp-trust-badges"
    >
      <div className="v-container">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-7 md:gap-y-0 md:gap-x-6">
          {items.map(({ Icon, label, note }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="flex items-start gap-3 md:flex-col md:items-start md:gap-3 md:px-2"
              data-testid={`trust-badge-${i}`}
            >
              <div
                className="grid place-items-center shrink-0"
                style={{ width: 38, height: 38, border: "1px solid var(--v-ink)", borderRadius: 999 }}
              >
                <Icon size={15} strokeWidth={1.4} />
              </div>
              <div>
                <div className="v-eyebrow" style={{ fontSize: 11 }}>{label}</div>
                <div className="text-[12px] opacity-65 mt-1 leading-snug">{note}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Customer Reviews (Judge.me-style) ─────────────────────── */

const REVIEW_DATA = {
  rating: 4.9,
  total: 287,
  distribution: [
    { stars: 5, count: 248 },
    { stars: 4, count: 28 },
    { stars: 3, count: 7 },
    { stars: 2, count: 3 },
    { stars: 1, count: 1 },
  ],
  reviews: [
    {
      name: "Priya M.",
      city: "Mumbai",
      date: "Feb 14, 2026",
      rating: 5,
      title: "The slowness shows in every pleat",
      body:
        "I wore this to my sister's reception and three people came up to me asking who made it. The drape sits exactly where you set it and the lining is anchored properly — you can feel that someone spent days on it. Worth every rupee.",
      photo: "/brand/cat-saree.jpg",
      verified: true,
    },
    {
      name: "Aanya R.",
      city: "Bengaluru",
      date: "Jan 28, 2026",
      rating: 5,
      title: "Hand-finishing you do not see elsewhere",
      body:
        "I have ordered three pieces from Vanhiam now and each one has the same quiet quality. The mother-of-pearl hooks, the bias-binding inside, the way the cloth has been pressed open — nothing is rushed.",
      photo: "/brand/cat-coords.jpg",
      verified: true,
    },
    {
      name: "Meera K.",
      city: "Delhi",
      date: "Jan 16, 2026",
      rating: 5,
      title: "Made for my wedding sangeet — perfect",
      body:
        "The made-to-measure was honestly a dream. Two video calls with the atelier, one in-person fitting in Bhubaneswar, and the kurta arrived a week before the function. It fit so well I cried a little.",
      photo: "/brand/cat-kurta.jpg",
      verified: true,
    },
    {
      name: "Ishita S.",
      city: "Kolkata",
      date: "Dec 22, 2025",
      rating: 4,
      title: "Beautiful — wished delivery was faster",
      body:
        "Garment is exquisite. The cocktail saree is so beautifully constructed and the silver thread work has so much depth. Took a bit longer than I expected to arrive — but the atelier called twice to update me, which was lovely.",
      photo: null,
      verified: true,
    },
    {
      name: "Tara V.",
      city: "Hyderabad",
      date: "Dec 03, 2025",
      rating: 5,
      title: "An heirloom in the making",
      body:
        "I plan to pass this down. The fabric, the cut, the discreet finishing — everything feels permanent. Maya called me personally before shipping to walk me through the care instructions.",
      photo: "/brand/cat-lehenga.jpg",
      verified: true,
    },
  ],
};

function StarRow({ value, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={1.4}
          fill={i < Math.round(value) ? "var(--v-gold)" : "transparent"}
          color={i < Math.round(value) ? "var(--v-gold)" : "var(--v-line)"}
        />
      ))}
    </div>
  );
}

export function Reviews() {
  const [filter, setFilter] = useState(0); // 0 = all, otherwise N stars
  const [sort, setSort] = useState("Most recent");
  const [openSort, setOpenSort] = useState(false);
  const [openWrite, setOpenWrite] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const filtered = REVIEW_DATA.reviews.filter((r) => (filter === 0 ? true : r.rating === filter));
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "Highest rated") return b.rating - a.rating;
    if (sort === "Lowest rated") return a.rating - b.rating;
    if (sort === "With photo") return (b.photo ? 1 : 0) - (a.photo ? 1 : 0);
    return 0; // Most recent (data is already ordered)
  });
  const shown = showAll ? sorted : sorted.slice(0, 3);

  return (
    <section className="py-20 md:py-28" style={{ background: "var(--v-bg)" }} data-testid="pdp-reviews">
      <div className="v-container">
        <div className="grid grid-cols-12 gap-6 md:gap-12 mb-10 md:mb-14">
          <div className="col-span-12 md:col-span-3">
            <span className="v-eyebrow opacity-60">Reviews</span>
            <h2 className="v-display mt-2" style={{ fontSize: "clamp(36px, 5vw, 64px)", fontStyle: "italic", fontWeight: 400 }}>
              Customer notes.
            </h2>
          </div>

          {/* Overall + distribution */}
          <div className="col-span-12 md:col-span-5 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="text-center md:text-left">
              <div className="v-display" style={{ fontSize: "clamp(56px, 7vw, 88px)", fontStyle: "italic", color: "var(--v-gold)", lineHeight: 1 }}>
                {REVIEW_DATA.rating.toFixed(1)}
              </div>
              <div className="mt-2 flex md:justify-start justify-center"><StarRow value={REVIEW_DATA.rating} size={16} /></div>
              <div className="mt-2 text-[12px] uppercase tracking-[.14em] opacity-60">Based on {REVIEW_DATA.total} reviews</div>
            </div>
            <div className="flex-1 space-y-1.5">
              {REVIEW_DATA.distribution.map((d) => {
                const pct = (d.count / REVIEW_DATA.total) * 100;
                return (
                  <div key={d.stars} className="flex items-center gap-3 text-[12px]">
                    <span className="w-3 opacity-70">{d.stars}</span>
                    <Star size={12} fill="var(--v-gold)" color="var(--v-gold)" strokeWidth={1.4} />
                    <div className="flex-1 h-[6px]" style={{ background: "var(--v-line-soft)" }}>
                      <div className="h-full" style={{ background: "var(--v-ink)", width: `${pct}%`, transition: "width .8s var(--v-ease)" }} />
                    </div>
                    <span className="w-8 text-right opacity-65 tabular-nums">{d.count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="col-span-12 md:col-span-4 flex md:justify-end items-start md:items-center">
            <button
              onClick={() => setOpenWrite((s) => !s)}
              className="v-cta"
              data-testid="reviews-write-toggle"
            >
              Write a review
            </button>
          </div>
        </div>

        {/* Write a review form */}
        <div
          style={{
            maxHeight: openWrite ? 720 : 0,
            overflow: "hidden",
            transition: "max-height .55s var(--v-ease-out)",
          }}
        >
          <div className="mb-12 p-6 md:p-8" style={{ background: "var(--v-bg-soft)", border: "1px solid var(--v-line-soft)" }}>
            <div className="v-eyebrow opacity-70 mb-5">Share your experience</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="v-eyebrow opacity-60 block mb-2">Your name</label>
                <input className="w-full bg-transparent py-2.5 outline-none text-[14px]" style={{ borderBottom: "1px solid var(--v-ink)" }} data-testid="review-form-name" />
              </div>
              <div>
                <label className="v-eyebrow opacity-60 block mb-2">Rating</label>
                <div className="flex gap-1 py-2"><StarRow value={5} size={20} /></div>
              </div>
              <div className="md:col-span-2">
                <label className="v-eyebrow opacity-60 block mb-2">Title</label>
                <input className="w-full bg-transparent py-2.5 outline-none text-[14px]" style={{ borderBottom: "1px solid var(--v-ink)" }} />
              </div>
              <div className="md:col-span-2">
                <label className="v-eyebrow opacity-60 block mb-2">Your review</label>
                <textarea rows={3} className="w-full bg-transparent py-2.5 outline-none text-[14px] resize-none" style={{ borderBottom: "1px solid var(--v-ink)" }} />
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <button className="v-cta" onClick={() => setOpenWrite(false)} data-testid="review-form-submit">Submit review</button>
              <button className="text-[12px] uppercase tracking-[.18em] opacity-65" onClick={() => setOpenWrite(false)}>Cancel</button>
            </div>
          </div>
        </div>

        {/* Filters + sort */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-5 border-b" style={{ borderColor: "var(--v-line)" }}>
          <div className="flex flex-wrap items-center gap-2" data-testid="reviews-filter">
            {[0, 5, 4, 3, 2, 1].map((n) => (
              <button
                key={n}
                onClick={() => setFilter(n)}
                className="px-3 py-1.5 text-[12px] uppercase tracking-[.14em] flex items-center gap-1.5"
                style={{
                  border: "1px solid var(--v-ink)",
                  background: filter === n ? "var(--v-ink)" : "transparent",
                  color: filter === n ? "var(--v-bg)" : "var(--v-ink)",
                  transition: "background .35s, color .35s",
                }}
                data-testid={`reviews-filter-${n}`}
              >
                {n === 0 ? "All" : <>{n} <Star size={11} fill="currentColor" strokeWidth={0} /></>}
              </button>
            ))}
          </div>
          <div className="relative">
            <button
              onClick={() => setOpenSort((s) => !s)}
              className="flex items-center gap-2 text-[12px] uppercase tracking-[.18em]"
              data-testid="reviews-sort-toggle"
            >
              Sort: {sort} <ChevronDown size={14} />
            </button>
            {openSort && (
              <div className="absolute right-0 top-full mt-2 z-10 v-mega min-w-[180px]" style={{ background: "var(--v-card)", border: "1px solid var(--v-line)" }}>
                {["Most recent", "Highest rated", "Lowest rated", "With photo"].map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSort(s); setOpenSort(false); }}
                    className="block w-full text-left px-4 py-2.5 text-[13px] hover:bg-[var(--v-bg-soft)]"
                    data-testid={`reviews-sort-${s.replace(/\s+/g, "-").toLowerCase()}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Reviews list */}
        <div className="space-y-0" data-testid="reviews-list">
          {shown.length === 0 ? (
            <div className="py-12 text-center opacity-60 text-[14px]">No reviews match this filter.</div>
          ) : shown.map((r, i) => (
            <motion.div
              key={`${r.name}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.04 }}
              className="grid grid-cols-12 gap-5 md:gap-8 py-8 md:py-10 border-b"
              style={{ borderColor: "var(--v-line)" }}
              data-testid={`review-item-${i}`}
            >
              {/* Reviewer */}
              <div className="col-span-12 md:col-span-3">
                <div className="flex items-center gap-3 md:flex-col md:items-start">
                  <div
                    className="grid place-items-center text-[13px]"
                    style={{ width: 42, height: 42, borderRadius: 999, background: "var(--v-bg-soft)", border: "1px solid var(--v-line)" }}
                  >
                    {r.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-[14px] font-medium">{r.name}</div>
                    <div className="text-[11px] uppercase tracking-[.14em] opacity-60">{r.city}</div>
                    {r.verified && (
                      <div className="text-[10px] uppercase tracking-[.14em] mt-1.5" style={{ color: "var(--v-gold)" }}>
                        ✓ Verified buyer
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="col-span-12 md:col-span-7">
                <div className="flex items-center gap-3 mb-2">
                  <StarRow value={r.rating} />
                  <span className="text-[11px] uppercase tracking-[.14em] opacity-60">{r.date}</span>
                </div>
                <h3 className="text-[16px] md:text-[18px] mb-2" style={{ fontFamily: "var(--v-display)", fontStyle: "italic", fontWeight: 500 }}>
                  {r.title}
                </h3>
                <p className="text-[14px] md:text-[15px] opacity-80 leading-relaxed">{r.body}</p>
              </div>

              {/* Photo */}
              <div className="col-span-12 md:col-span-2">
                {r.photo ? (
                  <div className="aspect-square overflow-hidden">
                    <img src={r.photo} alt={r.title} className="w-full h-full object-cover" />
                  </div>
                ) : null}
              </div>
            </motion.div>
          ))}
        </div>

        {!showAll && sorted.length > 3 && (
          <div className="mt-10 text-center">
            <button
              className="v-cta v-cta-ghost"
              onClick={() => setShowAll(true)}
              data-testid="reviews-show-more"
            >
              Show all {sorted.length} reviews
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Instagram feed — Shopify-friendly clean grid ──────────── */

const INSTA = [
  { src: "/brand/cat-saree.jpg",         href: "#" },
  { src: "/brand/cat-lehenga.jpg",       href: "#" },
  { src: "/brand/cat-kurta.jpg",         href: "#" },
  { src: "/brand/cat-coords.jpg",        href: "#" },
  { src: "/brand/cat-dress.jpg",         href: "#" },
  { src: "/brand/product-overcoat.jpg",  href: "#" },
  { src: "/brand/store-interior.jpg",    href: "#" },
  { src: "/brand/hero-model.jpg",        href: "#" },
];

export function InstagramGallery() {
  return (
    <section className="py-20 md:py-28" style={{ background: "var(--v-bg-soft)" }} data-testid="pdp-instagram">
      <div className="v-container">
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <span className="v-eyebrow opacity-60">Instagram</span>
          <h2
            className="v-display mt-2"
            style={{ fontSize: "clamp(36px, 5vw, 64px)", fontStyle: "italic", fontWeight: 400 }}
          >
            @vanhiam.atelier
          </h2>
          <p className="mt-3 text-[14px] opacity-75 max-w-[420px] mx-auto">
            Follow along for atelier notes, lookbook stills and customer features.
          </p>
        </div>

        {/* Desktop / Tablet — uniform 4-up grid */}
        <div className="hidden sm:grid grid-cols-4 gap-3 md:gap-4" data-testid="insta-grid">
          {INSTA.slice(0, 8).map((t, i) => (
            <a
              key={i}
              href={t.href}
              target="_blank"
              rel="noreferrer"
              className="relative aspect-square overflow-hidden block group"
              data-testid={`insta-tile-${i}`}
            >
              <img
                src={t.src}
                alt={`@vanhiam.atelier post ${i + 1}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center"
                style={{ background: "rgba(20,12,8,.32)" }}
              >
                <Instagram size={22} color="#FAF5EC" strokeWidth={1.4} />
              </div>
            </a>
          ))}
        </div>

        {/* Mobile — 2-up grid with horizontal swipe rail fallback */}
        <div className="sm:hidden">
          <div className="grid grid-cols-2 gap-3" data-testid="insta-grid-mobile">
            {INSTA.slice(0, 6).map((t, i) => (
              <a
                key={i}
                href={t.href}
                target="_blank"
                rel="noreferrer"
                className="relative aspect-square overflow-hidden block"
                data-testid={`insta-mobile-${i}`}
              >
                <img
                  src={t.src}
                  alt={`@vanhiam.atelier post ${i + 1}`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </a>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-10 md:mt-14 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="https://instagram.com/vanhiam.atelier"
            target="_blank"
            rel="noreferrer"
            className="v-cta"
            data-testid="insta-follow"
          >
            <Instagram size={15} /> Follow us on Instagram
          </a>
          <Link
            to="/collections"
            className="v-cta v-cta-ghost"
            data-testid="insta-shop-feed"
          >
            Shop the feed <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
