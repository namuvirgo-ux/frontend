import { useState, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Filter, X, ChevronDown, ArrowRight } from "lucide-react";
import { PRODUCTS, LATEST_CATEGORIES } from "@/lib/data";

const FILTERS = {
  Category: ["Sarees", "Lehengas", "Co-Ords", "Kurtas", "Dresses", "Jackets"],
  Designer: ["Amit Aggarwal", "Tarun Tahiliani", "Gauri & Nainika", "Amrich", "Acquire"],
  "Price Range": ["Under Rs 10,000", "Rs 10,000 – 25,000", "Rs 25,000 – 50,000", "Above Rs 50,000"],
  Color: ["Ivory", "Black", "Gold", "Rust", "Blush"],
  Size: ["XS", "S", "M", "L", "XL"],
};

const ALL = [
  ...PRODUCTS,
  ...PRODUCTS.map((p, i) => ({ ...p, id: p.id + "-b", slug: p.slug + "-b", name: p.name + " (Noir)", price: "Rs " + (10000 + i * 2200).toLocaleString() })),
  ...PRODUCTS.map((p, i) => ({ ...p, id: p.id + "-c", slug: p.slug + "-c", name: p.name + " (Heritage)", price: "Rs " + (18000 + i * 1800).toLocaleString() })),
];

export default function Collection() {
  const { slug } = useParams();
  const title = useMemo(() => {
    const cat = LATEST_CATEGORIES.find((c) => c.id === slug);
    if (cat) return cat.label;
    if (!slug) return "All Collections";
    return slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
  }, [slug]);

  const [openFilter, setOpenFilter] = useState(false);
  const [sort, setSort] = useState("Featured");
  const [openSort, setOpenSort] = useState(false);

  return (
    <div className="v-page-fade" data-testid="page-collection">
      {/* Hero */}
      <section className="pt-16 md:pt-24 pb-12 md:pb-16" style={{ background: "var(--v-bg-soft)" }}>
        <div className="v-container">
          <span className="v-eyebrow opacity-60">Collection</span>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="v-display mt-3"
            style={{ fontSize: "clamp(56px, 9vw, 132px)", fontStyle: "italic", fontWeight: 400 }}
            data-testid="collection-title"
          >
            {title}
          </motion.h1>
          <p className="mt-4 max-w-[560px] text-[14px] opacity-75">
            A curated edit of {ALL.length} pieces from the Vanhiam atelier. Hand-finished, made to last.
          </p>
        </div>
      </section>

      {/* Sub-collection rail removed per spec (Item 8) */}
      {/* Filters + grid */}
      <section className="py-12 md:py-20" style={{ background: "var(--v-bg)" }}>
        <div className="v-container">
          {/* Mobile sticky filter/sort bar */}
          <div
            className="md:hidden flex items-center justify-between mb-6 py-3 -mx-5 px-5 sticky z-20"
            style={{ top: 68, background: "var(--v-bg)", borderTop: "1px solid var(--v-line-soft)", borderBottom: "1px solid var(--v-line-soft)" }}
            data-testid="mobile-filter-sort-bar"
          >
            <button onClick={() => setOpenFilter(true)} className="flex items-center gap-2 text-[12px] uppercase tracking-[.18em]" data-testid="filter-toggle">
              <Filter size={14} /> Filter
            </button>
            <span className="text-[11px] uppercase tracking-[.16em] opacity-65">{ALL.length} Pieces</span>
            <button onClick={() => setOpenSort((s) => !s)} className="flex items-center gap-2 text-[12px] uppercase tracking-[.18em]" data-testid="sort-toggle">
              Sort <ChevronDown size={13} />
            </button>
          </div>

          <div className="grid grid-cols-12 gap-6 md:gap-10">
            {/* Desktop sidebar filter — sticky inside listing section */}
            <aside className="hidden md:block col-span-3" data-testid="filter-sidebar">
              <div className="sticky top-[100px] pr-2">
                <div className="v-eyebrow opacity-70 mb-5">Filters By</div>
                {Object.entries(FILTERS).map(([k, vals]) => (
                  <details key={k} open className="group border-b py-4" style={{ borderColor: "var(--v-line)" }}>
                    <summary className="flex items-center justify-between cursor-pointer list-none">
                      <span className="text-[13px] uppercase tracking-[.14em]">{k}</span>
                      <span className="text-[16px] leading-none opacity-60 group-open:hidden">+</span>
                      <span className="text-[16px] leading-none opacity-60 hidden group-open:inline">−</span>
                    </summary>
                    <div className="mt-3 flex flex-col gap-2">
                      {vals.map((v) => (
                        <label key={v} className="flex items-center gap-2 text-[13px] cursor-pointer opacity-80 hover:opacity-100">
                          <input type="checkbox" className="accent-[var(--v-ink)]" /> {v}
                        </label>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </aside>

            <div className="col-span-12 md:col-span-9">
              {/* Desktop top bar (count + sort) */}
              <div className="hidden md:flex items-center justify-between mb-6">
                <div className="text-[12px] uppercase tracking-[.18em] opacity-70">{ALL.length} Pieces</div>
                <div className="relative">
                  <button onClick={() => setOpenSort((s) => !s)} className="flex items-center gap-2 text-[12px] uppercase tracking-[.18em]" data-testid="desktop-sort-toggle">
                    Sort: {sort} <ChevronDown size={14} />
                  </button>
                  {openSort && (
                    <div className="absolute right-0 top-full mt-2 bg-[var(--v-card)] border min-w-[200px] z-20 v-mega" style={{ borderColor: "var(--v-line)" }}>
                      {["Featured", "New", "Price: Low → High", "Price: High → Low"].map((s) => (
                        <button key={s} onClick={() => { setSort(s); setOpenSort(false); }} className="block w-full text-left px-4 py-2.5 text-[13px] hover:bg-[var(--v-bg-soft)]" data-testid={`sort-${s.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{s}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8" data-testid="product-grid">
                {ALL.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7, delay: (i % 6) * 0.04 }}
                    className="v-card-swap"
                    data-testid={`product-card-${p.slug}`}
                  >
                    <Link to={`/product/${p.slug}`}>
                      <div className="relative aspect-[3/4] overflow-hidden bg-[var(--v-card)]" style={{ borderRadius: "var(--radius-card)" }}>
                        <img src={p.image} alt={p.name} className="v-card-front absolute inset-0 w-full h-full object-cover" />
                        <img src={p.alt} alt={p.name + " alt"} className="v-card-back absolute inset-0 w-full h-full object-cover" />
                      </div>
                      <div className="mt-3 flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[13px] opacity-60 uppercase tracking-[.12em]">{p.designer}</div>
                          <div className="text-[14px] mt-1">{p.name}</div>
                        </div>
                        <div className="text-[13px]">{p.price}</div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-16 flex items-center justify-center gap-3">
                {[1, 2, 3, "…", 6].map((n, i) => (
                  <button
                    key={i}
                    className="w-9 h-9 rounded-full text-[12px] hover:bg-[var(--v-ink)] hover:text-[var(--v-bg)] transition-colors"
                    style={{ border: "1px solid var(--v-ink)", background: n === 1 ? "var(--v-ink)" : "transparent", color: n === 1 ? "var(--v-bg)" : "var(--v-ink)" }}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter drawer */}
      <div
        className="fixed inset-0 z-[80] transition-opacity duration-500"
        style={{ background: "rgba(0,0,0,.32)", opacity: openFilter ? 1 : 0, pointerEvents: openFilter ? "auto" : "none" }}
        onClick={() => setOpenFilter(false)}
      />
      <aside
        className="fixed top-0 right-0 bottom-0 z-[90] w-[88%] max-w-[420px] overflow-y-auto"
        style={{
          background: "var(--v-bg)",
          transform: openFilter ? "translateX(0)" : "translateX(105%)",
          transition: "transform .55s var(--v-ease-out)",
        }}
        data-testid="filter-drawer"
      >
        <div className="flex items-center justify-between px-6 h-[68px] border-b" style={{ borderColor: "var(--v-line-soft)" }}>
          <span className="v-eyebrow">Filter & Refine</span>
          <button onClick={() => setOpenFilter(false)} aria-label="Close"><X size={20} /></button>
        </div>
        <div className="p-6 space-y-7">
          {Object.entries(FILTERS).map(([k, vals]) => (
            <div key={k}>
              <div className="v-eyebrow mb-3 opacity-70">{k}</div>
              <div className="flex flex-wrap gap-2">
                {vals.map((v) => (
                  <button
                    key={v}
                    className="px-3 py-1.5 text-[12px] hover:bg-[var(--v-ink)] hover:text-[var(--v-bg)] transition-colors"
                    style={{ border: "1px solid var(--v-line)" }}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button onClick={() => setOpenFilter(false)} className="v-cta w-full justify-center">Apply Filters</button>
        </div>
      </aside>
    </div>
  );
}
