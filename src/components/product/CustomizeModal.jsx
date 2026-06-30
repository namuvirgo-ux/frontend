import { useEffect, useState } from "react";
import { X, Phone, MessageCircle, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export default function CustomizeModal({ open, onClose }) {
  const [mode, setMode] = useState("customize"); // "free" | "customize"

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]" data-testid="customize-modal">
      {/* backdrop */}
      <div className="absolute inset-0" style={{ background: "rgba(20,12,8,.45)" }} onClick={onClose} />

      {/* sheet (mobile) / centered dialog (desktop) */}
      <div
        className="absolute left-0 right-0 bottom-0 sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 bg-white max-h-[92vh] overflow-y-auto"
        style={{
          width: "100%",
          maxWidth: 560,
          borderRadius: "20px 20px 0 0",
          fontFamily: "var(--font-primary)",
        }}
      >
        <div className="sm:hidden flex justify-center pt-3">
          <div className="w-10 h-1 rounded-full" style={{ background: "#ddd" }} />
        </div>

        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <div className="text-[14px]"><span className="font-semibold">Size:</span> {mode === "free" ? "Free Size" : "Customize"}</div>
          <button onClick={onClose} aria-label="Close" data-testid="customize-close"><X size={20} /></button>
        </div>

        <div className="px-6 pb-7">
          <div className="flex gap-3 mt-1 mb-5">
            <button
              onClick={() => setMode("free")}
              data-testid="size-free"
              className="px-6 py-2.5 text-[14px]"
              style={{
                borderRadius: 12,
                border: "1px solid #111",
                background: mode === "free" ? "#111" : "transparent",
                color: mode === "free" ? "#fff" : "#111",
                fontWeight: 500,
              }}
            >
              Free Size
            </button>
            <button
              onClick={() => setMode("customize")}
              data-testid="size-customize"
              className="px-6 py-2.5 text-[14px]"
              style={{
                borderRadius: 12,
                border: "1px solid #111",
                background: mode === "customize" ? "#111" : "transparent",
                color: mode === "customize" ? "#fff" : "#111",
                fontWeight: 500,
              }}
            >
              Customize
            </button>
          </div>

          {mode === "customize" && (
            <div
              className="p-5 md:p-7"
              style={{ border: "1px solid #e5e0d6", borderRadius: 16 }}
              data-testid="customize-note"
            >
              <p className="text-[15px] leading-[1.7]">
                <span className="font-semibold">NOTE:</span>{" "}
                Customization comes with extra charges. After your order is confirmed,{" "}
                <span className="font-semibold">you'll receive an email with a form to submit your profile details.</span>
              </p>

              <p className="mt-7 mb-4 text-[15px]">Need more help?</p>
              <div className="flex flex-wrap gap-5 md:gap-7 text-[14px]">
                <a href="tel:+919776601320" className="flex items-center gap-2 hover:opacity-70" data-testid="help-call">
                  <Phone size={16} strokeWidth={1.6} /> Call Us
                </a>
                <a href="https://wa.me/919776601320" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:opacity-70" data-testid="help-chat">
                  <MessageCircle size={16} strokeWidth={1.6} /> Chat With Us
                </a>
                <Link to="/contact" onClick={onClose} className="flex items-center gap-2 hover:opacity-70" data-testid="help-book">
                  <Calendar size={16} strokeWidth={1.6} /> Book an Appointment
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
