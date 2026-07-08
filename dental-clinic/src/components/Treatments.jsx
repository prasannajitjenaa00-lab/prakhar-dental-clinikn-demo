import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TREATMENTS } from "../data/content";
import { SmileArc } from "./Brand";

export default function Treatments() {
  return (
    <section id="treatments" className="section-pad bg-gradient-to-b from-white to-[#F3F8FF]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold tracking-widest text-primary uppercase mb-3">
            Our Treatments
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
            <span className="smile-underline">
              Complete dental care, in one place
              <SmileArc className="w-full h-3.5" />
            </span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TREATMENTS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden rounded-2xl bg-white p-7 shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_45px_rgba(10,132,255,0.2)] hover:-translate-y-2 transition-all duration-300"
            >
              <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors" />
              <span className="relative w-14 h-14 rounded-2xl bg-[#EAF3FF] flex items-center justify-center text-primary mb-5 group-hover:grad-primary group-hover:text-white transition-all duration-300">
                <t.icon size={24} />
              </span>
              <h3 className="relative font-display font-bold text-lg text-ink">{t.title}</h3>
              <p className="relative text-sm text-ink-soft mt-2 leading-relaxed">{t.desc}</p>
              <a
                href="#appointment"
                className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all"
              >
                Book this treatment <ArrowUpRight size={15} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
