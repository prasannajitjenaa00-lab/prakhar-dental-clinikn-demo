import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { REVIEWS } from "../data/content";
import { SmileArc } from "./Brand";

export default function Reviews() {
  return (
    <section id="testimonials" className="section-pad bg-gradient-to-b from-[#F3F8FF] to-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-xs font-bold tracking-widest text-primary uppercase mb-3">
            Patient Testimonials
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink max-w-xl">
            <span className="smile-underline">
              Loved by our patients
              <SmileArc className="w-full h-3.5" />
            </span>
          </h2>

          <div className="mt-7 flex items-center gap-4 glass rounded-2xl px-6 py-4">
            <p className="font-display font-extrabold text-4xl grad-text">5.0</p>
            <div className="text-left">
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="text-xs text-ink-soft font-semibold mt-0.5">145+ Google Reviews</p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_40px_rgba(10,132,255,0.14)] hover:-translate-y-1 transition-all duration-300"
            >
              <Quote className="text-primary/25 mb-2" size={28} />
              <p className="text-sm text-ink leading-relaxed">{r.review}</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full grad-primary flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {r.initials}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{r.name}</p>
                  <div className="flex text-amber-400">
                    {Array.from({ length: r.rating }).map((_, j) => (
                      <Star key={j} size={11} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
