import { motion } from "framer-motion";
import { JOURNEY } from "../data/content";
import { SmileArc } from "./Brand";

export default function PatientJourney() {
  return (
    <section className="section-pad bg-gradient-to-b from-white to-[#F3F8FF]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest text-primary uppercase mb-3">
            Patient Journey
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
            <span className="smile-underline">
              From first visit to healthy smile
              <SmileArc className="w-full h-3.5" />
            </span>
          </h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary via-secondary to-accent" />
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-6">
            {JOURNEY.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex lg:flex-col items-center lg:text-center gap-4 lg:gap-4"
              >
                <span className="relative z-10 w-14 h-14 shrink-0 rounded-full grad-primary text-white font-display font-bold flex items-center justify-center shadow-[0_10px_24px_rgba(10,132,255,0.35)]">
                  {step.step}
                </span>
                <div>
                  <p className="font-display font-bold text-ink">{step.title}</p>
                  <p className="text-sm text-ink-soft mt-1 leading-relaxed max-w-[180px] lg:mx-auto">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
