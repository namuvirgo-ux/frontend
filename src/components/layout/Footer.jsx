import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, Twitter } from "lucide-react";
import { BRAND, FOOTER_LINKS } from "@/lib/data";

export default function Footer() {
  return (
    <footer data-testid="site-footer" style={{ background: "#1A1A1A", color: "#EBE3D2" }}>
      {/* marquee */}
      <div className="border-b" style={{ borderColor: "rgba(235,227,210,.12)" }}>
        <div className="overflow-hidden py-7">
          <div className="v-marquee-track" data-testid="footer-marquee">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "var(--v-display)",
                  fontSize: "clamp(48px, 10vw, 130px)",
                  fontWeight: 500,
                  letterSpacing: "-0.03em",
                  paddingRight: 64,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 48,
                  color: "transparent",
                  WebkitTextStroke: "1px #EBE3D2",
                }}
              >
                Your Favourite Styles
                <span style={{ WebkitTextStroke: 0, color: "var(--v-gold-bright)" }}>✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="v-container py-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
        <div className="md:col-span-4">
          <div style={{ fontFamily: "var(--v-serif)", fontWeight: 600, fontSize: 28, letterSpacing: ".06em" }}>
            {BRAND.name}
          </div>
          <p className="mt-5 text-[14px] max-w-[360px]" style={{ color: "rgba(235,227,210,.7)", lineHeight: 1.7 }}>
            An atelier of ceremonial Indian fashion. Hand-tailored couture, contemporary drape and a wardrobe for every ceremony — from the studios of Bhubaneswar.
          </p>
          <div className="mt-7 flex items-center gap-3" data-testid="footer-newsletter">
            <input
              type="email"
              placeholder="Subscribe to our journal"
              className="flex-1 bg-transparent text-[14px] py-3 px-4 outline-none placeholder:opacity-50"
              style={{ border: "1px solid rgba(235,227,210,.3)", color: "#EBE3D2" }}
              data-testid="newsletter-input"
            />
            <button
              className="text-[11px] uppercase tracking-[.18em] font-semibold px-5 py-3"
              style={{ background: "var(--v-gold-bright)", color: "var(--v-ink)" }}
              data-testid="newsletter-submit"
            >
              Join
            </button>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="v-eyebrow mb-5" style={{ opacity: 0.55 }}>Useful Links</div>
          <ul className="flex flex-col gap-3">
            {FOOTER_LINKS.useful.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="v-link text-[14px]" style={{ color: "#EBE3D2" }}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="v-eyebrow mb-5" style={{ opacity: 0.55 }}>Contact Us</div>
          <p className="text-[14px] mb-1.5">Phone No.: <a className="v-link" href={`tel:${FOOTER_LINKS.contact.phone}`}>{FOOTER_LINKS.contact.phone}</a></p>
          <p className="text-[14px] mb-4">Email Us: <a className="v-link" href={`mailto:${FOOTER_LINKS.contact.email}`}>{FOOTER_LINKS.contact.email}</a></p>
          <div className="text-[13px]" style={{ color: "rgba(235,227,210,.7)", lineHeight: 1.7 }}>
            <p className="font-semibold" style={{ color: "#EBE3D2" }}>Head Office:</p>
            {FOOTER_LINKS.contact.office.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="v-eyebrow mb-5" style={{ opacity: 0.55 }}>Social</div>
          <div className="flex flex-wrap gap-3" data-testid="footer-social">
            {[
              { Icon: Instagram, href: "#" },
              { Icon: Facebook, href: "#" },
              { Icon: Twitter, href: "#" },
              { Icon: Youtube, href: "#" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                aria-label="social"
                className="grid place-items-center hover:bg-[var(--v-gold-bright)] hover:text-[var(--v-ink)] transition-colors"
                style={{ width: 38, height: 38, border: "1px solid rgba(235,227,210,.3)", borderRadius: 999 }}
              >
                <Icon size={15} strokeWidth={1.4} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className="v-container py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px]"
        style={{ borderTop: "1px solid rgba(235,227,210,.12)", color: "rgba(235,227,210,.5)" }}
      >
        <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
        <span className="v-eyebrow" style={{ fontSize: 10 }}>Crafted in Bhubaneswar · Shipping Worldwide</span>
      </div>
    </footer>
  );
}
