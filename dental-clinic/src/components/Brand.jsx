// Signature brand marks used across the site: a tooth-formed monogram and a
// recurring "smile arc" motif that echoes the clinic's core promise.

export function ToothMark({ className = "w-9 h-9" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="toothGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0A84FF" />
          <stop offset="1" stopColor="#22C55E" />
        </linearGradient>
      </defs>
      <path
        d="M24 6c-4.2 0-6.6 2.2-9.4 2.2-4 0-6.6 3.4-6.6 8.4 0 5.6 1.8 12 3.6 16.6 1.2 3 2.2 7.4 5 7.4 3 0 3-6.4 4.6-6.4 1.6 0 1.6 6.4 4.6 6.4 2.8 0 3.8-4.4 5-7.4 1.8-4.6 3.6-11 3.6-16.6 0-5-2.6-8.4-6.6-8.4C30.6 8.2 28.2 6 24 6Z"
        fill="url(#toothGrad)"
      />
      <path d="M24 6c-4.2 0-6.6 2.2-9.4 2.2" stroke="white" strokeWidth="0.6" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

export function SmileArc({ className = "w-24 h-3", stroke = "url(#arcGrad)" }) {
  return (
    <svg viewBox="0 0 100 14" className={className} preserveAspectRatio="none">
      <defs>
        <linearGradient id="arcGrad" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0A84FF" />
          <stop offset="1" stopColor="#22C55E" />
        </linearGradient>
      </defs>
      <path d="M2 2 Q50 16 98 2" stroke={stroke} strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// Abstract, brand-colored portrait mark used in place of a stock photo —
// a stylised coat + smile silhouette rather than a literal illustration.
export function DoctorMark({ className = "" }) {
  return (
    <svg viewBox="0 0 400 480" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="coatGrad" x1="0" y1="0" x2="0" y2="480" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#EAF3FF" />
        </linearGradient>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFD9B8" />
          <stop offset="1" stopColor="#F3C39C" />
        </linearGradient>
        <radialGradient id="haloGrad" cx="0.5" cy="0.35" r="0.6">
          <stop offset="0" stopColor="#0A84FF" stopOpacity="0.18" />
          <stop offset="1" stopColor="#0A84FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="200" fill="url(#haloGrad)" />
      {/* coat */}
      <path d="M90 480 L100 260 Q120 210 200 210 Q280 210 300 260 L310 480 Z" fill="url(#coatGrad)" stroke="#DCEBFF" strokeWidth="2" />
      <path d="M180 220 L200 260 L220 220" fill="none" stroke="#0A84FF" strokeWidth="4" strokeLinecap="round" />
      <rect x="150" y="240" width="6" height="80" rx="3" fill="#CFE4FF" />
      {/* collar / stethoscope */}
      <path d="M160 225 Q200 250 240 225" fill="none" stroke="#0F172A" strokeOpacity="0.08" strokeWidth="10" strokeLinecap="round" />
      <circle cx="200" cy="255" r="10" fill="#0A84FF" />
      {/* neck */}
      <rect x="180" y="175" width="40" height="45" rx="18" fill="url(#skinGrad)" />
      {/* head */}
      <ellipse cx="200" cy="130" rx="62" ry="68" fill="url(#skinGrad)" />
      {/* hair */}
      <path d="M140 120 Q140 60 200 58 Q260 60 260 120 Q248 90 200 88 Q152 90 140 120Z" fill="#2B2320" />
      {/* smile */}
      <path d="M172 148 Q200 172 228 148" stroke="#7A3B2E" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M180 150 Q200 160 220 150" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* eyes */}
      <circle cx="178" cy="120" r="4.5" fill="#0F172A" />
      <circle cx="222" cy="120" r="4.5" fill="#0F172A" />
      {/* mask hanging */}
      <path d="M150 200 Q160 215 175 205" stroke="#8FC2FF" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// Recognisable WhatsApp glyph (phone handset in a speech bubble) used for
// the WhatsApp contact actions across the site.
export function WhatsAppIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.36.688 4.56 1.875 6.41L4 29l7.78-1.84A11.93 11.93 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.6a9.53 9.53 0 0 1-4.86-1.33l-.35-.21-4.62 1.09 1.11-4.5-.23-.37A9.55 9.55 0 1 1 25.55 15a9.56 9.56 0 0 1-9.546 9.6Z" />
      <path d="M21.44 17.66c-.29-.15-1.73-.85-2-.95-.27-.1-.46-.15-.66.15-.2.29-.76.95-.93 1.15-.17.2-.34.22-.63.07-.29-.15-1.22-.45-2.32-1.43-.86-.77-1.44-1.71-1.61-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.59-.91-2.18-.24-.57-.48-.5-.66-.51h-.56c-.2 0-.51.07-.78.37-.27.29-1.02 1-1.02 2.43s1.05 2.82 1.19 3.01c.15.2 2.06 3.15 5 4.41.7.3 1.24.48 1.67.62.7.22 1.34.19 1.84.11.56-.08 1.73-.71 1.97-1.39.24-.68.24-1.27.17-1.39-.07-.13-.26-.2-.55-.35Z" />
    </svg>
  );
}

export function ParticleField({ className = "" }) {
  const dots = Array.from({ length: 18 });
  return (
    <svg viewBox="0 0 600 600" className={className}>
      {dots.map((_, i) => {
        const x = (i * 47) % 600;
        const y = (i * 83) % 600;
        const r = 2 + (i % 4);
        return <circle key={i} cx={x} cy={y} r={r} fill="#0A84FF" opacity={0.12 + (i % 5) * 0.03} />;
      })}
    </svg>
  );
}
