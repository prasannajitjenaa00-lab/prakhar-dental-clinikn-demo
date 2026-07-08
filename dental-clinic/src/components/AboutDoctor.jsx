import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SmileArc } from "./Brand";
import { WHY_CHOOSE_US, CLINIC } from "../data/content";

const points = [
  "15+ Years Experience",
  "Expert Dentist",
  "Modern Dental Care",
  "Patient Friendly",
  "Latest Equipment",
];

export default function AboutDoctor() {
  return (
    <section id="about" className="section-pad relative">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto max-w-sm lg:max-w-none order-2 lg:order-1"
          >
            <div className="relative rounded-[2.5rem] bg-gradient-to-b from-[#EAF3FF] to-white p-8 shadow-[0_30px_60px_rgba(10,132,255,0.12)]">
              <img
                src="/doctor.png"
                alt={CLINIC.doctor}
                className="w-full h-auto rounded-[1.5rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 sm:right-4 glass rounded-2xl px-5 py-4 shadow-[0_14px_30px_rgba(15,23,42,0.10)]">
              <p className="font-display font-extrabold text-2xl grad-text">15+</p>
              <p className="text-[11px] text-ink-soft font-semibold">Years of Care</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <p className="text-xs font-bold tracking-widest text-primary uppercase mb-3">
              Meet Our Doctor
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              <span className="smile-underline">
                {CLINIC.doctor}
                <SmileArc className="w-full h-3.5" />
              </span>
            </h2>
            <p className="mt-6 text-ink-soft leading-relaxed">
              {CLINIC.doctor} has dedicated her career to providing high-quality, painless
              dental treatments using modern technology. Her patient-first approach and
              years of experience have earned the trust of hundreds of happy patients
              across Sasaram.
            </p>

            <div className="mt-7 grid sm:grid-cols-2 gap-3.5">
              {points.map((p, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="text-accent shrink-0" />
                  <span className="text-sm font-medium text-ink">{p}</span>
                </div>
              ))}
            </div>

            <a
              href="#appointment"
              className="mt-8 inline-block grad-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-[0_14px_30px_rgba(10,132,255,0.3)] hover:-translate-y-0.5 transition-all"
            >
              Book a Consultation
            </a>
          </motion.div>
        </div>

        {/* Why Choose Us */}
        <div className="mt-28">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold tracking-widest text-primary uppercase mb-3">
              Why Choose Us
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              Care built around your comfort
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_US.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="group rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_40px_rgba(10,132,255,0.18)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <span className="w-12 h-12 rounded-xl grad-primary flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                  <item.icon size={20} />
                </span>
                <p className="font-display font-bold text-ink">{item.title}</p>
                <p className="text-sm text-ink-soft mt-1.5 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
