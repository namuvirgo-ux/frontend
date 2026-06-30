import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { PRODUCTS } from "@/lib/data";

const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function DesignerCollection() {
  const { slug, collectionSlug } = useParams();
  const designerName = slug.replace(/-/g, " ").replace(/\band\b/g, "&").replace(/\b\w/g, (c) => c.toUpperCase());
  const collectionName = collectionSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const products = useMemo(() => {
    // mock: show all products by this designer
    return PRODUCTS.filter((p) => slugify(p.designer) === slug);
  }, [slug]);

  return (
    <div className="v-page-fade" data-testid="page-designer-collection" style={{ fontFamily: "var(--font-primary)" }}>
      <section className="pt-16 md:pt-24 pb-10" style={{ background: "var(--v-bg-soft)" }}>
        <div className="v-container">
          <div className="text-[12px] uppercase tracking-[.14em] opacity-60 mb-3 flex items-center gap-2">
            <Link to={`/designer/${slug}`} className="v-link">{designerName}</Link> <span>·</span> <span>Collections</span>
          </div>
          <h1
            className="v-display"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 6vw, 80px)", fontStyle: "italic", fontWeight: 400 }}
            data-testid="designer-collection-title"
          >
            {collectionName}
          </h1>
          <p className="mt-3 text-[14px] opacity-70 max-w-[460px]">{products.length} pieces from {designerName}.</p>
        </div>
      </section>

      <section className="py-12 md:py-20" style={{ background: "var(--v-bg)" }}>
        <div className="v-container">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8" data-testid="designer-collection-products">
            {products.map((p) => (
              <Link key={p.id} to={`/product/${p.slug}`} className="v-card-swap">
                <div className="relative aspect-[3/4] overflow-hidden bg-white" style={{ borderRadius: "var(--radius-card)" }}>
                  <img src={p.image} alt={p.name} className="v-card-front absolute inset-0 w-full h-full object-cover" />
                  <img src={p.alt} alt={p.name} className="v-card-back absolute inset-0 w-full h-full object-cover" />
                </div>
                <div className="mt-3 text-[14px]">{p.name}</div>
                <div className="text-[13px] opacity-70">{p.price}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
