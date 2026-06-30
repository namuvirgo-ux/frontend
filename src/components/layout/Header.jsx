import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import { NAV, BRAND } from "@/lib/data";
import MobileNav from "@/components/layout/MobileNav";
import SearchOverlay from "@/components/layout/SearchOverlay";

export default function Header() {
  const [hovered, setHovered] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setHovered(null);
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        data-testid="site-header"
        onMouseLeave={() => setHovered(null)}
        className="sticky top-0 z-50"
        style={{
          background: scrolled || hovered ? "#FAF5EC" : "rgba(250,245,236,0.85)",
          backdropFilter: "blur(14px)",
          borderBottom: hovered ? "1px solid transparent" : "1px solid var(--v-line-soft)",
          transition: "background .4s var(--v-ease), border-color .4s var(--v-ease)",
        }}
      >
        <div className="v-container flex items-center justify-between h-[68px] md:h-[84px]">
          {/* mobile menu trigger */}
          <button
            data-testid="mobile-menu-trigger"
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 -ml-2"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          {/* logo */}
          <Link to="/" data-testid="site-logo" className="flex-1 md:flex-none md:order-1 text-center md:text-left">
            <span
              style={{
                fontFamily: "var(--v-serif)",
                fontWeight: 600,
                fontSize: 28,
                letterSpacing: "0.06em",
                color: "var(--v-ink)",
              }}
            >
              {BRAND.name}
            </span>
          </Link>

          {/* desktop nav */}
          <nav className="hidden md:flex items-center gap-9 md:order-2" data-testid="site-nav">
            {NAV.map((n) => {
              const to =
                n.label === "About Us"
                  ? "/about"
                  : `/collections/${n.label.toLowerCase().replace(/\s+/g, "-")}`;
              return (
                <Link
                  key={n.label}
                  to={to}
                  data-testid={`nav-${n.label.toLowerCase().replace(/\s+/g, "-")}`}
                  onMouseEnter={() => n.label !== "About Us" && setHovered(n.label)}
                  className="v-nav text-[13px] uppercase tracking-[0.14em] py-2 relative"
                  style={{
                    color: "var(--v-ink)",
                    opacity: hovered && hovered !== n.label ? 0.55 : 1,
                    transition: "opacity .35s var(--v-ease)",
                  }}
                >
                  {n.label}
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: 0,
                      height: 1,
                      background: "var(--v-ink)",
                      transform: hovered === n.label ? "scaleX(1)" : "scaleX(0)",
                      transformOrigin: hovered === n.label ? "left" : "right",
                      transition: "transform .5s var(--v-ease-out)",
                    }}
                  />
                </Link>
              );
            })}
          </nav>

          {/* utility */}
          <div className="flex items-center gap-3 md:gap-5 md:order-3">
            <Link to="/search" onClick={(e) => { e.preventDefault(); setSearchOpen(true); }} data-testid="nav-search" aria-label="Search" className="p-2 hover:opacity-60 transition-opacity">
              <Search size={18} strokeWidth={1.4} />
            </Link>
            <Link to="/wishlist" data-testid="nav-wishlist" aria-label="Wishlist" className="hidden md:inline-flex p-2 hover:opacity-60 transition-opacity">
              <Heart size={18} strokeWidth={1.4} />
            </Link>
            <Link to="/account" data-testid="nav-account" aria-label="Account" className="hidden md:inline-flex p-2 hover:opacity-60 transition-opacity">
              <User size={18} strokeWidth={1.4} />
            </Link>
            <Link to="/cart" data-testid="nav-cart" aria-label="Cart" className="p-2 hover:opacity-60 transition-opacity relative">
              <ShoppingBag size={18} strokeWidth={1.4} />
              <span
                className="absolute -top-0 -right-0 text-[9px] rounded-full flex items-center justify-center"
                style={{ width: 16, height: 16, background: "var(--v-ink)", color: "var(--v-bg)", fontWeight: 600 }}
              >
                2
              </span>
            </Link>
            <a
              href="https://wa.me/919776601320"
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex p-2 hover:opacity-60 transition-opacity"
              data-testid="nav-whatsapp"
              aria-label="WhatsApp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.224-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.077 4.487.71.306 1.263.489 1.695.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.886 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
            </a>
          </div>
        </div>

        {/* mega menu */}
        {hovered && (
          <div
            className="hidden md:block v-mega absolute left-0 right-0 top-full"
            style={{
              background: "#FAF5EC",
              borderTop: "1px solid var(--v-line-soft)",
              borderBottom: "1px solid var(--v-line-soft)",
              boxShadow: "0 24px 60px -32px rgba(0,0,0,.18)",
            }}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="v-container grid grid-cols-12 gap-10 py-12">
              {(() => {
                const item = NAV.find((n) => n.label === hovered);
                if (!item) return null;
                const half = Math.ceil(item.categories.length / 2);
                return (
                  <>
                    <div className="col-span-5 grid grid-cols-2 gap-x-10 gap-y-3">
                      <div className="col-span-2 v-eyebrow opacity-70 mb-2">Categories</div>
                      {item.categories.slice(0, half).map((c) => (
                        <Link key={c} to={`/collections/${c.toLowerCase().replace(/\s+/g, "-")}`} className="v-link text-[14px]">{c}</Link>
                      ))}
                      {item.categories.slice(half).map((c) => (
                        <Link key={c} to={`/collections/${c.toLowerCase().replace(/\s+/g, "-")}`} className="v-link text-[14px]">{c}</Link>
                      ))}
                    </div>
                    <div className="col-span-3 flex flex-col gap-3">
                      <div className="v-eyebrow opacity-70 mb-1">Trending Labels</div>
                      {item.labels.map((l) => (
                        <Link key={l} to={`/collections/${l.toLowerCase().replace(/\s+/g, "-")}`} className="v-link text-[14px]">{l}</Link>
                      ))}
                    </div>
                    <div className="col-span-4">
                      <div className="v-eyebrow opacity-70 mb-3">Curated For You</div>
                      <Link to="/collections/curated" className="block group">
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={item.feature.image}
                            alt={item.feature.title}
                            className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                          />
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="v-script text-lg">{item.feature.title}</span>
                          <span className="v-eyebrow">Explore →</span>
                        </div>
                      </Link>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
