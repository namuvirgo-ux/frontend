import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  { q: "How are Vanhiam garments made?", a: "Each garment is hand-finished by a single artisan at our Bhubaneswar atelier over 18–24 working days, using hand-loomed fabrics and heritage techniques." },
  { q: "What is your shipping policy?", a: "Complimentary worldwide shipping on all orders. Domestic Indian orders ship within 5–7 working days; international within 10–14 working days." },
  { q: "How do returns work?", a: "Pieces may be returned within 14 days of delivery for store credit or exchange. Made-to-measure pieces are final sale." },
  { q: "Do you offer made-to-measure?", a: "Yes. Submit your measurements through our concierge during checkout, or book an in-store appointment in Bhubaneswar." },
  { q: "How do I care for my garment?", a: "Dry clean only. Store on padded hangers, away from direct sunlight. Our atelier offers complimentary lifetime steaming and minor repairs." },
  { q: "Can I gift a Vanhiam piece?", a: "Of course. At checkout, select 'Gift this order' for hand-written notes and signature packaging." },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <div className="v-page-fade" data-testid="page-faq">
      <section className="pt-16 md:pt-24 pb-10" style={{ background: "var(--v-bg-soft)" }}>
        <div className="v-container">
          <span className="v-eyebrow opacity-60">Help & FAQs</span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="v-display mt-3"
            style={{ fontSize: "clamp(48px, 7vw, 96px)", fontStyle: "italic", fontWeight: 400 }}
          >
            Questions, gently answered.
          </motion.h1>
        </div>
      </section>

      <section className="py-12 md:py-20" style={{ background: "var(--v-bg)" }}>
        <div className="v-container max-w-[820px] mx-auto" data-testid="faq-list">
          {FAQS.map((f, i) => (
            <div key={i} className="border-b" style={{ borderColor: "var(--v-line)" }}>
              <button
                className="w-full flex items-center justify-between text-left py-5"
                onClick={() => setOpen(open === i ? null : i)}
                data-testid={`faq-toggle-${i}`}
              >
                <span className="text-[16px] md:text-[18px]">{f.q}</span>
                {open === i ? <Minus size={18} /> : <Plus size={18} />}
              </button>
              <div style={{ maxHeight: open === i ? 240 : 0, overflow: "hidden", transition: "max-height .45s var(--v-ease-out)" }}>
                <p className="pb-5 text-[15px] opacity-80 max-w-[640px]">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
