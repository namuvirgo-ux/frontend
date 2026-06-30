import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Search, X } from "lucide-react";
import { PRODUCTS } from "@/lib/data";

export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const scrollY = useRef(0);

  useEffect(() => {
    if (open) {
      scrollY.current = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY.current}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      const y = scrollY.current;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      if (y) window.scrollTo(0, y);
      setQ(""); setResults([]);
    }
  }, [open]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!q) return setResults([]);
      const lc = q.toLowerCase();
      setResults(PRODUCTS.filter((p) => p.name.toLowerCase().includes(lc) || p.designer.toLowerCase().includes(lc) || p.category.toLowerCase().includes(lc)).slice(0, 8));
    }, 200);
    return () => clearTimeout(t);
  }, [q]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[120]" data-testid="search-overlay" style={{ fontFamily: "var(--font-primary)" }}>
      <div className="absolute inset-0" style={{ background: "rgba(20,12,8,.5)" }} onClick={onClose} />
      <div className="absolute top-0 left-0 right-0 bg-[var(--v-bg)] shadow-2xl max-h-[100vh] sm:max-h-[80vh] overflow-y-auto">
        <div className="v-container py-5 md:py-6 flex items-center gap-3 border-b" style={{ borderColor: "var(--v-line-soft)" }}>
          <Search size={20} strokeWidth={1.4} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search sarees, lehengas, designers…"
            className="flex-1 bg-transparent outline-none text-[16px] md:text-[20px] py-2"
            data-testid="search-overlay-input"
          />
          <button onClick={onClose} aria-label="Close" data-testid="search-overlay-close"><X size={22} /></button>
        </div>
        <div className="v-container py-6">
          {!q && (
            <div>
              <div className="v-eyebrow opacity-60 mb-3">Popular</div>
              <div className="flex flex-wrap gap-2">
                {["Sarees", "Lehengas", "Cocktail", "Wedding", "Co-Ords"].map((t) => (
                  <button key={t} onClick={() => setQ(t)} className="px-3 py-1.5 text-[12px] uppercase tracking-[.14em]" style={{ border: "1px solid var(--v-ink)", borderRadius: 999 }}>{t}</button>
                ))}
              </div>
            </div>
          )}
          {q && results.length === 0 && <p className="text-[14px] opacity-60">No results for "{q}"</p>}
          {results.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4" data-testid="search-overlay-results">
              {results.map((p) => (
                <Link key={p.id} to={`/product/${p.slug}`} onClick={onClose} className="block">
                  <div className="aspect-[3/4] overflow-hidden" style={{ borderRadius: "var(--radius-card)" }}>
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="mt-2 text-[13px]">{p.name}</div>
                  <div className="text-[12px] opacity-70">{p.price}</div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
