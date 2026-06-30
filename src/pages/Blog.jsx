import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { JOURNAL } from "@/lib/data";

export default function Blog() {
  return (
    <div className="v-page-fade" data-testid="page-blog">
      <section className="pt-16 md:pt-24 pb-10" style={{ background: "var(--v-bg-soft)" }}>
        <div className="v-container">
          <span className="v-eyebrow opacity-60">The Journal</span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="v-display mt-3"
            style={{ fontSize: "clamp(48px, 8vw, 112px)", fontStyle: "italic", fontWeight: 400 }}
            data-testid="blog-title"
          >
            Notes, slowly written.
          </motion.h1>
        </div>
      </section>

      <section className="py-16 md:py-24" style={{ background: "var(--v-bg)" }}>
        <div className="v-container grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12" data-testid="blog-list">
          {JOURNAL.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
            >
              <Link to={`/blog/${p.slug}`} className="block group">
                <div className="aspect-[4/5] overflow-hidden mb-5">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                </div>
                <div className="v-eyebrow opacity-60">{p.date}</div>
                <h3 className="v-display mt-2" style={{ fontSize: 28, fontStyle: "italic", fontWeight: 400 }}>{p.title}</h3>
                <p className="mt-2 text-[14px] opacity-70">{p.excerpt}</p>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
