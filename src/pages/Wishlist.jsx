import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Trash2 } from "lucide-react";
import { SEASONS_BEST } from "@/lib/data";
import { useState } from "react";

export default function Wishlist() {
  const [items, setItems] = useState(SEASONS_BEST);
  const remove = (id) => setItems(items.filter((i) => i.id !== id));
  return (
    <div className="v-page-fade" data-testid="page-wishlist">
      <section className="pt-16 md:pt-24 pb-10" style={{ background: "var(--v-bg-soft)" }}>
        <div className="v-container">
          <span className="v-eyebrow opacity-60">Saved for later</span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="v-display mt-3"
            style={{ fontSize: "clamp(48px, 7vw, 96px)", fontStyle: "italic", fontWeight: 400 }}
          >
            Your Wishlist.
          </motion.h1>
        </div>
      </section>
      <section className="py-16" style={{ background: "var(--v-bg)" }}>
        <div className="v-container">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <Heart size={32} className="mx-auto opacity-40" />
              <p className="mt-4 text-[16px] opacity-70">Your wishlist is empty.</p>
              <Link to="/collections" className="v-cta inline-flex mt-6">Browse Collections</Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6" data-testid="wishlist-grid">
              {items.map((p, idx) => (
                <div key={p.id} className="v-card-swap relative" data-testid={`wishlist-item-${idx}`}>
                  <Link to={`/product/${p.id}`}>
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img src={p.image} alt={p.name} className="v-card-front absolute inset-0 w-full h-full object-cover" />
                      <img src={p.alt} alt={p.name} className="v-card-back absolute inset-0 w-full h-full object-cover" />
                    </div>
                    <div className="mt-3 text-[14px]">{p.name}</div>
                    <div className="text-[13px] opacity-70">{p.price}</div>
                  </Link>
                  <button
                    onClick={() => remove(p.id)}
                    data-testid={`wishlist-remove-${idx}`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur grid place-items-center opacity-80 hover:opacity-100"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
