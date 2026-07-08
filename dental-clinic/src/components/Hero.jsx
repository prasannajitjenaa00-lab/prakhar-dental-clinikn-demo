import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, CalendarCheck, Star, Sparkles } from "lucide-react";
import { SmileArc, ParticleField } from "./Brand";
import { TRUST_BADGES, CLINIC } from "../data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const HERO_MESSAGES = [
  "Painless treatments, every time.",
  "15+ years of trusted smiles.",
  "Same-day appointments available.",
  "5.0 rated by 145+ patients.",
];

function AnimatedHeroMessage({ className = "" }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % HERO_MESSAGES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <span className="w-7 h-7 rounded-full grad-primary flex items-center justify-center text-white shrink-0">
        <Sparkles size={13} />
      </span>
      <div className="h-5 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm font-semibold text-ink whitespace-nowrap"
          >
            {HERO_MESSAGES[index]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-20 lg:pt-44 lg:pb-28">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#EAF3FF] via-bg to-bg" />
        <motion.div
          animate={{ y: [0, 24, 0], x: [0, 14, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-primary/20 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, -16, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 -right-32 w-[480px] h-[480px] rounded-full bg-accent/20 blur-3xl"
        />
        <ParticleField className="absolute inset-0 w-full h-full opacity-60" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div className="order-2 lg:order-1">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-semibold tracking-wide text-ink-soft">
              Healthy Smile, Healthy Life
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display font-extrabold text-ink leading-[1.08] text-[38px] sm:text-5xl lg:text-[60px]"
          >
            Expert Dental Care with{" "}
            <span className="smile-underline grad-text">
              Advanced Technology
              <SmileArc className="w-full h-4" />
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 text-lg text-ink-soft max-w-xl leading-relaxed"
          >
            Providing painless, modern, and affordable dental treatments with over 15 years
            of trusted experience. Your smile deserves the best care.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#appointment"
              className="group grad-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-[0_14px_30px_rgba(10,132,255,0.35)] hover:shadow-[0_18px_36px_rgba(10,132,255,0.45)] hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              <CalendarCheck size={18} />
              Book Appointment
            </a>
            <a
              href={`tel:${CLINIC.phone}`}
              className="glass text-ink font-semibold px-7 py-3.5 rounded-full hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              <Phone size={18} className="text-primary" />
              Call Now
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-11 flex flex-wrap gap-x-7 gap-y-4"
          >
            {TRUST_BADGES.map((b, i) => (
              <div key={i} className="flex items-center gap-2">
                {b.icon === "star" ? (
                  <span className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                  </span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                )}
                <span className="text-xs sm:text-[13px] font-semibold text-ink-soft whitespace-nowrap">
                  {b.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-sm lg:max-w-none order-1 lg:order-2"
        >
          <div className="relative rounded-[2.5rem] bg-gradient-to-b from-[#EAF3FF] to-white p-8 shadow-[0_30px_60px_rgba(10,132,255,0.15)]">
            <img
              src="/doctor.png"
              alt="Dr Rahul Kumar"
              className="w-full h-auto rounded-[1.5rem] object-cover"
            />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -right-2 sm:right-4 glass rounded-2xl px-5 py-4 shadow-[0_14px_30px_rgba(15,23,42,0.10)]"
          >
            <p className="font-display font-extrabold text-2xl grad-text">15+</p>
            <p className="text-[11px] text-ink-soft font-semibold whitespace-nowrap">Years of Care</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="hidden sm:flex absolute -top-4 -left-6 glass rounded-2xl px-4 py-3 items-center gap-3 shadow-[0_14px_30px_rgba(15,23,42,0.10)]"
          >
            <span className="w-9 h-9 rounded-xl grad-primary flex items-center justify-center text-white shrink-0">
              <Star size={16} fill="currentColor" strokeWidth={0} />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-ink">5.0 Rating</p>
              <p className="text-[11px] text-ink-soft">on Google</p>
            </div>
          </motion.div>

          {/* Animated cycling message — shown right below the doctor image on mobile */}
          <AnimatedHeroMessage className="mt-10 lg:hidden" />

          <div className="mt-6 text-center sm:text-left">
            <p className="font-display font-bold text-lg text-ink">Dr Rahul Kumar, MDS Orthodontics</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
