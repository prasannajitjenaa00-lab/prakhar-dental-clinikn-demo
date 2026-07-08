import { useState } from "react";
import { motion } from "framer-motion";
import { Smile, MoveHorizontal } from "lucide-react";
import { GALLERY_ITEMS } from "../data/content";
import { SmileArc } from "./Brand";

function CompareCard({ item, index }) {
  const [pos, setPos] = useState(50);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="rounded-2xl overflow-hidden bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_45px_rgba(10,132,255,0.16)] transition-shadow"
    >
      <div className="relative aspect-[4/3] select-none">
        {/* After (base) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A84FF] to-[#22C55E] flex items-center justify-center">
          <Smile className="text-white/90" size={64} strokeWidth={1.4} />
          <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wide bg-white/25 text-white px-2.5 py-1 rounded-full">
            After
          </span>
        </div>
        {/* Before (clipped) */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Smile className="text-white/80" size={64} strokeWidth={1.4} />
          <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wide bg-white/30 text-white px-2.5 py-1 rounded-full">
            Before
          </span>
        </div>
        {/* Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white/90 shadow-lg"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white flex items-center justify-center text-primary shadow-md">
            <MoveHorizontal size={16} />
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          aria-label="Compare before and after"
        />
      </div>
      <div className="p-5 flex items-center justify-between">
        <p className="font-display font-bold text-ink">{item.label}</p>
        <span className="text-[11px] font-semibold text-primary bg-[#EAF3FF] px-2.5 py-1 rounded-full">
          {item.tag}
        </span>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="section-pad">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold tracking-widest text-primary uppercase mb-3">
            Smile Gallery
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
            <span className="smile-underline">
              Real transformations, real confidence
              <SmileArc className="w-full h-3.5" />
            </span>
          </h2>
          <p className="mt-4 text-ink-soft text-sm">Drag the slider on each card to compare.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, i) => (
            <CompareCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
