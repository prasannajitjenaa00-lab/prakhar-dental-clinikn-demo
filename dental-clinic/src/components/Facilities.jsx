import { motion } from "framer-motion";
import { FACILITIES } from "../data/content";
import { SmileArc } from "./Brand";

export default function Facilities() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold tracking-widest text-primary uppercase mb-3">
            Clinic Facilities
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
            <span className="smile-underline">
              Equipped for modern dentistry
              <SmileArc className="w-full h-3.5" />
            </span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_16px_36px_rgba(10,132,255,0.14)] hover:-translate-y-1 transition-all duration-300"
            >
              <span className="w-12 h-12 rounded-xl bg-[#EAF3FF] text-primary flex items-center justify-center shrink-0">
                <f.icon size={22} />
              </span>
              <div>
                <p className="font-display font-bold text-ink">{f.title}</p>
                <p className="text-sm text-ink-soft mt-1 leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
