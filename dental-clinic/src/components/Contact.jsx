import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { CLINIC } from "../data/content";
import { SmileArc, WhatsAppIcon } from "./Brand";

const items = [
  { icon: MapPin, label: "Address", value: CLINIC.address },
  { icon: Phone, label: "Phone", value: CLINIC.phone, href: `tel:${CLINIC.phone}` },
  { icon: Mail, label: "Email", value: CLINIC.email, href: `mailto:${CLINIC.email}` },
  { icon: Clock, label: "Working Hours", value: CLINIC.hours },
];

export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-gradient-to-b from-[#F3F8FF] to-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold tracking-widest text-primary uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
            <span className="smile-underline">
              Visit or reach out to us
              <SmileArc className="w-full h-3.5" />
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] overflow-hidden shadow-[0_20px_45px_rgba(15,23,42,0.08)] min-h-[340px]"
          >
            <iframe
              title="Clinic Location"
              src="https://www.google.com/maps?q=Ground+Floor,+CMC+Building,+Kali+Asthan,+Navaratan+Bazar,+Laxkariganj,+Sasaram,+Bihar+821115&output=embed"
              className="w-full h-full min-h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] glass p-7 sm:p-9 flex flex-col justify-between"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              {items.map((it, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-11 h-11 rounded-xl grad-primary text-white flex items-center justify-center shrink-0">
                    <it.icon size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink-soft">{it.label}</p>
                    {it.href ? (
                      <a href={it.href} className="text-sm font-semibold text-ink hover:text-primary transition-colors">
                        {it.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-ink leading-relaxed">{it.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${CLINIC.whatsapp}?text=Hello%20Doctor%2C%20I%20would%20like%20to%20book%20an%20appointment.`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-accent text-white font-semibold text-sm px-5 py-3 rounded-full hover:-translate-y-0.5 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp Us
              </a>
              <a
                href="#appointment"
                className="flex items-center gap-2 grad-primary text-white font-semibold text-sm px-5 py-3 rounded-full hover:-translate-y-0.5 transition-all"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
