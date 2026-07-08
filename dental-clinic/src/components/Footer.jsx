import { Star } from "lucide-react";
import { ToothMark } from "./Brand";
import { CLINIC, NAV_LINKS, TREATMENTS } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/70 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <ToothMark className="w-9 h-9" />
              <div className="leading-tight">
                <p className="font-display font-bold text-white text-[15px]">Prakhar Pragya</p>
                <p className="text-[11px] tracking-wide text-primary font-semibold uppercase">
                  Dental Clinic
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Painless, modern, and affordable dental care in the heart of Bhubaneswar.
            </p>
            <div className="mt-4 flex items-center gap-1.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
              ))}
              <span className="text-xs text-white/60 ml-1">5.0 · 145+ reviews</span>
            </div>
          </div>

          <div>
            <p className="font-display font-semibold text-white mb-4">Quick Links</p>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-primary transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display font-semibold text-white mb-4">Treatments</p>
            <ul className="space-y-2.5 text-sm">
              {TREATMENTS.slice(0, 6).map((t) => (
                <li key={t.title}>
                  <a href="#treatments" className="hover:text-primary transition-colors">
                    {t.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display font-semibold text-white mb-4">Contact</p>
            <ul className="space-y-2.5 text-sm">
              <li>{CLINIC.address}</li>
              <li>
                <a href={`tel:${CLINIC.phone}`} className="hover:text-primary transition-colors">
                  {CLINIC.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CLINIC.email}`} className="hover:text-primary transition-colors">
                  {CLINIC.email}
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-3 mt-5">
              {["f", "in", "yt"].map((label, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[11px] font-bold hover:bg-primary transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</p>
          <p>Designed with care for healthier smiles.</p>
        </div>
      </div>
    </footer>
  );
}
