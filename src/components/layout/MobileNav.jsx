import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X, ChevronDown } from "lucide-react";
import { NAV, BRAND } from "@/lib/data";

export default function MobileNav({ open, onClose }) {
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* backdrop */}
      <div
        onClick={onClose}
        data-testid="mobile-nav-backdrop"
        className="fixed inset-0 z-[60] transition-opacity duration-500"
        style={{
          background: "rgba(26,26,26,.32)",
          backdropFilter: "blur(2px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
      />
      {/* drawer */}
      <aside
        data-testid="mobile-nav"
        className="fixed top-0 left-0 bottom-0 z-[70] w-[88%] max-w-[420px]"
        style={{
          background: "#FAF5EC",
          transform: open ? "translateX(0)" : "translateX(-105%)",
          transition: "transform .55s var(--v-ease-out)",
        }}
      >
        <div className="flex items-center justify-between px-6 h-[68px] border-b" style={{ borderColor: "var(--v-line-soft)" }}>
          <span style={{ fontFamily: "var(--v-serif)", fontWeight: 600, fontSize: 24, letterSpacing: ".06em" }}>{BRAND.name}</span>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClose(); }}
            data-testid="mobile-nav-close"
            aria-label="Close menu"
            className="relative z-10 p-2 -mr-2"
            style={{ pointerEvents: "auto" }}
          ><X size={22} /></button>
        </div>
        <div className="overflow-y-auto h-[calc(100%-68px)] py-4">
          {NAV.map((n) => {
            const isAbout = n.label === "About Us";
            return (
              <div key={n.label} className="border-b" style={{ borderColor: "var(--v-line-soft)" }}>
                {isAbout ? (
                  <Link
                    to="/about"
                    onClick={onClose}
                    data-testid={`mobile-nav-${n.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="w-full flex items-center justify-between px-6 py-4 v-nav text-[14px] uppercase tracking-[0.16em]"
                  >
                    <span>{n.label}</span>
                  </Link>
                ) : (
                  <>
                    <button
                      onClick={() => setExpanded(expanded === n.label ? null : n.label)}
                      className="w-full flex items-center justify-between px-6 py-4 v-nav text-[14px] uppercase tracking-[0.16em]"
                      data-testid={`mobile-nav-${n.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <span>{n.label}</span>
                      <ChevronDown
                        size={16}
                        style={{
                          transform: expanded === n.label ? "rotate(180deg)" : "rotate(0)",
                          transition: "transform .35s var(--v-ease)",
                        }}
                      />
                    </button>
                    <div
                      style={{
                        maxHeight: expanded === n.label ? 600 : 0,
                        overflow: "hidden",
                        transition: "max-height .5s var(--v-ease-out)",
                      }}
                    >
                      <div className="px-6 pb-5 grid grid-cols-2 gap-x-4 gap-y-2">
                        {n.categories.map((c) => (
                          <Link
                            key={c}
                            to={`/collections/${c.toLowerCase().replace(/\s+/g, "-")}`}
                            onClick={onClose}
                            className="text-[14px] py-1"
                            style={{ color: "var(--v-ink-soft)" }}
                          >
                            {c}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
          <div className="px-6 py-6 flex flex-col gap-3">
            <Link to="/account" onClick={onClose} className="v-link text-[14px]">Account</Link>
            <Link to="/wishlist" onClick={onClose} className="v-link text-[14px]">Wishlist</Link>
            <Link to="/contact" onClick={onClose} className="v-link text-[14px]">Contact</Link>
          </div>
        </div>
      </aside>
    </>
  );
}
