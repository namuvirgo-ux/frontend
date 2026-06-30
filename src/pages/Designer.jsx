import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/data";

const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const DESIGNER_INFO = {
  "amit-aggarwal":      { name: "Amit Aggarwal", bio: "Avant-garde structured drape and engineered pleating from one of India's master couturiers.", banner: "/brand/cat-saree.jpg" },
  "tarun-tahiliani":    { name: "Tarun Tahiliani", bio: "A fusion of Indian sensibility and global tailoring, in service of the modern bride.", banner: "/brand/cat-lehenga.jpg" },
  "gauri-and-nainika":  { name: "Gauri & Nainika", bio: "Romantic, sculptural occasion-wear — gowns engineered for movement and drape.", banner: "/brand/cat-dress.jpg" },
  "amrich":             { name: "Amrich", bio: "Hand-woven, hand-block printed Indian textiles, re-cut into modern silhouettes.", banner: "/brand/cat-kurta.jpg" },
  "acquire":            { name: "Acquire", bio: "Quiet, considered tailoring rooted in heritage Indian construction.", banner: "/brand/cat-coords.jpg" },
};

const COLLECTIONS_BY_DESIGNER = {
  "amit-aggarwal":     [{ slug: "metallic-drape",   name: "Metallic Drape",   image: "/brand/cat-saree.jpg",   count: 18 }, { slug: "polychrome-pleats", name: "Polychrome Pleats", image: "/brand/cat-lehenga.jpg", count: 12 }],
  "tarun-tahiliani":   [{ slug: "modern-mughal",    name: "Modern Mughal",    image: "/brand/cat-lehenga.jpg", count: 24 }, { slug: "concept-sari",     name: "The Concept Sari",  image: "/brand/cat-saree.jpg",   count: 16 }],
  "gauri-and-nainika": [{ slug: "petal-gowns",      name: "Petal Gowns",      image: "/brand/cat-dress.jpg",   count: 14 }],
  "amrich":            [{ slug: "block-stories",    name: "Block Stories",    image: "/brand/cat-kurta.jpg",   count: 22 }],
  "acquire":           [{ slug: "quiet-tailoring",  name: "Quiet Tailoring",  image: "/brand/cat-coords.jpg",  count: 19 }],
};

export default function Designer() {
  const { slug } = useParams();
  const designer = DESIGNER_INFO[slug] || { name: "Designer", bio: "Curated edits from the Vanhiam atelier.", banner: "/brand/hero-model.jpg" };
  const collections = COLLECTIONS_BY_DESIGNER[slug] || [];
  const products = useMemo(() => PRODUCTS.filter((p) => slugify(p.designer) === slug), [slug]);
  const [tab, setTab] = useState("all");

  return (
    <div className="v-page-fade" data-testid="page-designer" style={{ fontFamily: "var(--font-primary)" }}>
      {/* Designer banner */}
      <section className="relative overflow-hidden" style={{ height: "60vh", minHeight: 380 }}>
        <img src={designer.banner} alt={designer.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(20,12,8,.2) 0%, rgba(20,12,8,.55) 100%)" }} />
        <div className="absolute inset-0 v-container flex flex-col justify-end pb-10 md:pb-14 text-white">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="v-eyebrow opacity-90">Designer</motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="mt-3"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(44px, 7vw, 96px)", fontStyle: "italic", fontWeight: 400, lineHeight: 1 }}
            data-testid="designer-name"
          >
            {designer.name}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="mt-4 max-w-[560px] text-[14px] md:text-[15px] opacity-90">{designer.bio}</motion.p>
        </div>
      </section>

      {/* Tabs */}
      <div className="border-b sticky top-[68px] md:top-[84px] z-30" style={{ background: "var(--v-bg)", borderColor: "var(--v-line-soft)" }}>
        <div className="v-container flex gap-6 md:gap-10 overflow-x-auto v-no-scroll" data-testid="designer-tabs">
          {[{ id: "all", label: `All Products (${products.length})` }, { id: "collections", label: `Collections (${collections.length})` }].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="py-4 md:py-5 text-[13px] md:text-[14px] uppercase tracking-[.14em] whitespace-nowrap relative"
              style={{ color: "var(--v-ink)", fontWeight: tab === t.id ? 600 : 400, opacity: tab === t.id ? 1 : 0.6 }}
              data-testid={`designer-tab-${t.id}`}
            >
              {t.label}
              <span style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 2, background: "var(--v-ink)", transform: tab === t.id ? "scaleX(1)" : "scaleX(0)", transformOrigin: "left", transition: "transform .35s var(--v-ease)" }} />
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <section className="py-12 md:py-20" style={{ background: "var(--v-bg)" }}>
        <div className="v-container">
          {tab === "all" ? (
            products.length === 0 ? (
              <p className="text-[14px] opacity-60">No products by this designer yet.</p>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8" data-testid="designer-products">
                {products.map((p) => (
                  <Link key={p.id} to={`/product/${p.slug}`} className="v-card-swap" data-testid={`designer-product-${p.slug}`}>
                    <div className="relative aspect-[3/4] overflow-hidden bg-white" style={{ borderRadius: "var(--radius-card)" }}>
                      <img src={p.image} alt={p.name} className="v-card-front absolute inset-0 w-full h-full object-cover" />
                      <img src={p.alt} alt={p.name} className="v-card-back absolute inset-0 w-full h-full object-cover" />
                    </div>
                    <div className="mt-3 text-[14px]">{p.name}</div>
                    <div className="text-[13px] opacity-70">{p.price}</div>
                  </Link>
                ))}
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8" data-testid="designer-collections">
              {collections.map((c) => (
                <Link
                  key={c.slug}
                  to={`/designer/${slug}/collections/${c.slug}`}
                  className="block group"
                  data-testid={`designer-collection-${c.slug}`}
                >
                  <div className="relative aspect-[5/4] overflow-hidden" style={{ borderRadius: "var(--radius-card)" }}>
                    <img src={c.image} alt={c.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.5) 100%)" }} />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                      <div>
                        <div className="text-[18px] md:text-[22px]" style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: 500 }}>{c.name}</div>
                        <div className="text-[11px] uppercase tracking-[.16em] opacity-80 mt-1">{c.count} pieces</div>
                      </div>
                      <span className="text-[11px] uppercase tracking-[.18em] backdrop-blur-md px-3 py-1.5" style={{ background: "rgba(250,245,236,.18)", border: "1px solid rgba(250,245,236,.4)", borderRadius: 999 }}>View →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
