import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

const POLICIES = {
  shipping: {
    title: "Shipping Policy",
    body: [
      "We offer complimentary worldwide shipping on all orders.",
      "Domestic Indian orders are dispatched within 2 working days and delivered in 5–7 working days.",
      "International orders are dispatched within 3–5 working days and delivered in 10–14 working days, with customs and duties pre-paid.",
      "All shipments are insured and tracked. A signature is required at delivery.",
    ],
  },
  exchange: {
    title: "Exchange Policy",
    body: [
      "Pieces may be exchanged within 14 days of delivery for an alternate size, color, or store credit.",
      "Garments must be returned unworn, unwashed and with original packaging and tags intact.",
      "Made-to-measure and altered pieces are not eligible for exchange.",
      "Return shipping for eligible pieces is complimentary worldwide.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "Vanhiam respects your privacy. We collect only the information required to process your orders and improve your experience.",
      "We do not sell, rent, or share your personal information with any third party for marketing purposes.",
      "All data is stored on encrypted servers and complies with international privacy regulations.",
      "You may request deletion of your account and associated data at any time by contacting concierge.",
    ],
  },
  terms: {
    title: "Terms of Service",
    body: [
      "By using the Vanhiam website you agree to the following terms.",
      "All prices are inclusive of taxes. Promotional pricing is honoured at time of order placement.",
      "Vanhiam reserves the right to amend product descriptions, availability and pricing without prior notice.",
      "All intellectual property — imagery, copy, garment design — is the property of the Vanhiam atelier.",
    ],
  },
  returns: {
    title: "Returns Policy",
    body: [
      "Returns are accepted within 14 days of delivery, for unworn pieces in original condition.",
      "Refunds are issued as store credit valid for 12 months.",
      "Made-to-measure pieces are final sale.",
    ],
  },
};

export default function Policy() {
  const { slug } = useParams();
  const p = POLICIES[slug] || POLICIES.terms;
  return (
    <div className="v-page-fade" data-testid="page-policy">
      <section className="pt-16 md:pt-24 pb-10" style={{ background: "var(--v-bg-soft)" }}>
        <div className="v-container">
          <span className="v-eyebrow opacity-60">Policy</span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="v-display mt-3"
            style={{ fontSize: "clamp(48px, 7vw, 96px)", fontStyle: "italic", fontWeight: 400 }}
            data-testid="policy-title"
          >
            {p.title}
          </motion.h1>
        </div>
      </section>
      <section className="py-12 md:py-20" style={{ background: "var(--v-bg)" }}>
        <div className="v-container max-w-[760px] mx-auto space-y-5 text-[15px] leading-relaxed" data-testid="policy-body">
          {p.body.map((line, i) => (<p key={i}>{line}</p>))}
        </div>
      </section>
    </div>
  );
}
