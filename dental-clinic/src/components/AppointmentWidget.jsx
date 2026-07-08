import { useState } from "react";
import { motion } from "framer-motion";
import { User, Phone, Mail, Calendar, Clock, Stethoscope, Send, CheckCircle2 } from "lucide-react";
import { TREATMENT_OPTIONS } from "../data/content";

const fields = [
  { name: "name", label: "Patient Name", icon: User, type: "text", placeholder: "Your full name" },
  { name: "phone", label: "Phone Number", icon: Phone, type: "tel", placeholder: "+91 98765 43210" },
  { name: "email", label: "Email", icon: Mail, type: "email", placeholder: "you@example.com" },
  { name: "date", label: "Preferred Date", icon: Calendar, type: "date" },
  { name: "time", label: "Preferred Time", icon: Clock, type: "time" },
];

export default function AppointmentWidget() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="appointment" className="relative -mt-4 sm:-mt-10 z-10 px-5 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-5xl rounded-[2rem] glass shadow-[0_30px_70px_rgba(10,132,255,0.18)] p-6 sm:p-10"
      >
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 items-start">
          <div>
            <p className="text-xs font-bold tracking-widest text-primary uppercase mb-2">
              Book Appointment
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink leading-tight">
              Reserve your visit in under a minute
            </h3>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed">
              Pick a treatment, share a few details, and our team will confirm your slot
              by phone or WhatsApp — usually within the hour.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-accent font-semibold">
              <CheckCircle2 size={18} />
              Same-day appointments available
            </div>
          </div>

          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center py-10 px-4 rounded-2xl bg-white/70 border border-white">
              <CheckCircle2 className="text-accent mb-3" size={40} />
              <p className="font-display font-bold text-lg text-ink">Request received!</p>
              <p className="text-sm text-ink-soft mt-1 max-w-xs">
                Thank you, {form.name || "there"}. Our team will call you shortly to confirm
                your appointment.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-5 text-sm font-semibold text-primary"
              >
                Book another slot
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
              {fields.map((f) => (
                <label key={f.name} className="flex flex-col gap-1.5 text-left">
                  <span className="text-xs font-semibold text-ink-soft">{f.label}</span>
                  <span className="relative">
                    <f.icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary/60" />
                    <input
                      required
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.name] || ""}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                      className="w-full bg-white/80 border border-white rounded-xl pl-10 pr-3.5 py-3 text-sm text-ink placeholder:text-ink-soft/50 focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                    />
                  </span>
                </label>
              ))}

              <label className="flex flex-col gap-1.5 text-left sm:col-span-2">
                <span className="text-xs font-semibold text-ink-soft">Treatment</span>
                <span className="relative">
                  <Stethoscope size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary/60" />
                  <select
                    required
                    value={form.treatment || ""}
                    onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                    className="w-full bg-white/80 border border-white rounded-xl pl-10 pr-3.5 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary/40 transition appearance-none"
                  >
                    <option value="" disabled>Select a treatment</option>
                    {TREATMENT_OPTIONS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </span>
              </label>

              <button
                type="submit"
                className="sm:col-span-2 mt-1 grad-primary text-white font-semibold py-3.5 rounded-xl shadow-[0_14px_30px_rgba(10,132,255,0.3)] hover:shadow-[0_18px_36px_rgba(10,132,255,0.4)] hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2"
              >
                <Send size={16} />
                Submit Request
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
