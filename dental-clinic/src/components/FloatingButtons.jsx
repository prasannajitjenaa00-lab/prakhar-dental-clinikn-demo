import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, ArrowUp } from "lucide-react";
import { WhatsAppIcon } from "./Brand";
import { CLINIC } from "../data/content";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-5 sm:right-8 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-11 h-11 rounded-full glass text-primary flex items-center justify-center shadow-lg"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={`tel:${CLINIC.phone}`}
        className="w-[52px] h-[52px] rounded-full grad-primary text-white flex items-center justify-center shadow-[0_10px_25px_rgba(10,132,255,0.4)] hover:-translate-y-0.5 transition-transform"
        aria-label="Call the clinic"
      >
        <Phone size={20} />
      </a>

      <a
        href={`https://wa.me/${CLINIC.whatsapp}?text=Hello%20Doctor%2C%20I%20would%20like%20to%20book%20an%20appointment.`}
        target="_blank"
        rel="noreferrer"
        className="relative w-[56px] h-[56px] rounded-full bg-[#22C55E] text-white flex items-center justify-center shadow-[0_10px_25px_rgba(34,197,94,0.45)] hover:-translate-y-0.5 transition-transform"
        aria-label="Message on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#22C55E] animate-ping opacity-30" />
        <WhatsAppIcon className="relative w-6 h-6" />
      </a>
    </div>
  );
}
