import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ToothMark } from "./Brand";
import { NAV_LINKS, CLINIC } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-5 lg:px-8 transition-all duration-500 ${
          scrolled ? "" : ""
        }`}
      >
        <div
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 transition-all duration-500 ${
            scrolled ? "glass shadow-[0_8px_30px_rgba(10,132,255,0.10)] py-2.5" : "py-1"
          }`}
        >
          <a href="#home" className="flex items-center gap-2.5 shrink-0">
            <ToothMark className="w-9 h-9" />
            <div className="leading-tight">
              <p className="font-display font-bold text-[15px] sm:text-base text-ink">
                Prakhar Pragya
              </p>
              <p className="text-[11px] tracking-wide text-primary font-semibold uppercase">
                Dental Clinic
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-soft hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#appointment"
              className="grad-primary text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-[0_10px_25px_rgba(10,132,255,0.35)] hover:shadow-[0_14px_32px_rgba(10,132,255,0.45)] hover:-translate-y-0.5 transition-all inline-block"
            >
              Book Appointment
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-ink"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden mx-5 mt-2 overflow-hidden"
          >
            <div className="glass rounded-2xl p-5 flex flex-col gap-4 shadow-xl">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-ink"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#appointment"
                onClick={() => setOpen(false)}
                className="grad-primary text-white text-sm font-semibold px-5 py-3 rounded-full text-center"
              >
                Book Appointment
              </a>
              <a href={`tel:${CLINIC.phone}`} className="text-sm text-primary font-semibold">
                Call {CLINIC.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
