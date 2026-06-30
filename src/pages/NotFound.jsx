import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="v-page-fade min-h-[70vh] grid place-items-center" data-testid="page-not-found" style={{ background: "var(--v-bg-soft)" }}>
      <div className="text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="v-eyebrow opacity-60">Error 404</span>
          <h1 className="v-display mt-3" style={{ fontSize: "clamp(72px, 12vw, 200px)", fontStyle: "italic", fontWeight: 400 }}>
            Lost a thread.
          </h1>
          <p className="mt-4 max-w-[480px] mx-auto text-[15px] opacity-75">
            The page you were looking for has wandered out of the atelier. Let's find your way back.
          </p>
          <Link to="/" className="v-cta inline-flex mt-8" data-testid="404-home">Return Home</Link>
        </motion.div>
      </div>
    </div>
  );
}
