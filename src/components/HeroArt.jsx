// Vector illustration: phone with the booking app, floating glass cards, avatars and a live location pin.
// (inline SVG, no image files needed)
const Avatar = ({ cx, cy, r = 16, a, b, t }) => (
  <g>
    <circle cx={cx} cy={cy} r={r + 2.5} fill="#fff" />
    <circle cx={cx} cy={cy} r={r} fill={`url(#${a})`} />
    <text x={cx} y={cy + 4.5} textAnchor="middle" fontSize={r * 0.82} fontWeight="700" fill="#fff" fontFamily="Figtree, sans-serif">{t}</text>
  </g>
);

export default function HeroArt() {
  return (
    <svg viewBox="0 0 520 480" className="h-auto w-full" role="img" aria-label="Illustration of the Sahulat booking app">
      <defs>
        <linearGradient id="hp-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F43F8E" /><stop offset="1" stopColor="#9D174D" /></linearGradient>
        <linearGradient id="hp-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#C026D3" /><stop offset="1" stopColor="#7E22CE" /></linearGradient>
        <linearGradient id="hp-c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFC145" /><stop offset="1" stopColor="#FB923C" /></linearGradient>
        <linearGradient id="hp-d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FB7185" /><stop offset="1" stopColor="#E11D48" /></linearGradient>
        <radialGradient id="hp-bg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFC7DF" /><stop offset="1" stopColor="#FFF6FA" stopOpacity="0" /></radialGradient>
        <filter id="hp-shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#9D174D" floodOpacity="0.35" /></filter>
        <filter id="hp-soft" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#9D174D" floodOpacity="0.25" /></filter>
      </defs>

      <circle cx="260" cy="240" r="220" fill="url(#hp-bg)" />
      <circle cx="260" cy="240" r="205" fill="none" stroke="#F43F8E" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="4 10" className="animate-spin-slow" style={{ transformOrigin: "260px 240px" }} />
      <circle cx="260" cy="240" r="160" fill="none" stroke="#FFC145" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="2 12" className="animate-spin-slow" style={{ transformOrigin: "260px 240px", animationDirection: "reverse" }} />

      {/* phone */}
      <g className="animate-float" filter="url(#hp-shadow)">
        <rect x="170" y="36" width="190" height="410" rx="34" fill="#2B0B1D" />
        <rect x="178" y="44" width="174" height="394" rx="27" fill="#FFF6FA" />
        <rect x="236" y="50" width="58" height="14" rx="7" fill="#2B0B1D" />
        <rect x="190" y="80" width="90" height="12" rx="6" fill="#2B0B1D" />
        <rect x="190" y="98" width="62" height="8" rx="4" fill="#FFC7DF" />
        <circle cx="330" cy="92" r="13" fill="url(#hp-a)" />
        <rect x="190" y="122" width="150" height="30" rx="15" fill="#fff" stroke="#FFC7DF" strokeWidth="1.5" />
        <circle cx="206" cy="137" r="5" fill="none" stroke="#DB2777" strokeWidth="2" />
        <rect x="218" y="134" width="64" height="6" rx="3" fill="#FFC7DF" />

        <rect x="190" y="166" width="70" height="70" rx="18" fill="url(#hp-a)" />
        <rect x="270" y="166" width="70" height="70" rx="18" fill="url(#hp-b)" />
        <rect x="190" y="246" width="70" height="70" rx="18" fill="url(#hp-c)" />
        <rect x="270" y="246" width="70" height="70" rx="18" fill="url(#hp-d)" />
        {/* tile icons */}
        <path d="M212 212 l13 -22 l13 22 z M216 212 v10 h18 v-10" fill="#fff" />
        <path d="M305 184 h10 v10 h10 v10 h-10 v10 h-10 v-10 h-10 v-10 h10z" fill="#fff" />
        <path d="M232 262 l-10 20 h9 l-4 18 l16 -24 h-10 l7 -14z" fill="#fff" />
        <path d="M292 292 l12 -26 l12 26 l-12 -8z" fill="#fff" />

        <rect x="190" y="330" width="150" height="92" rx="18" fill="#fff" stroke="#FFC7DF" strokeWidth="1.5" />
        <Avatar cx={214} cy={356} r={13} a="hp-a" t="A" />
        <rect x="236" y="347" width="76" height="8" rx="4" fill="#2B0B1D" />
        <rect x="236" y="361" width="52" height="6" rx="3" fill="#FFC7DF" />
        <rect x="204" y="384" width="122" height="7" rx="3.5" fill="#FFE3EF" />
        <rect x="204" y="384" width="82" height="7" rx="3.5" fill="url(#hp-a)" />
        <rect x="204" y="400" width="52" height="12" rx="6" fill="#FFC145" />
      </g>

      {/* floating glass cards */}
      <g className="animate-float" style={{ animationDelay: "-2s" }} filter="url(#hp-soft)">
        <rect x="318" y="86" width="190" height="64" rx="18" fill="#fff" stroke="#FFC7DF" strokeWidth="1.5" />
        <circle cx="348" cy="118" r="18" fill="url(#hp-a)" />
        <path d="M339 118 l7 7 l13 -14" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="376" y="113" fontSize="13" fontWeight="700" fill="#2B0B1D" fontFamily="Figtree, sans-serif">Booking confirmed</text>
        <text x="376" y="130" fontSize="11" fill="#9D174D" fontFamily="Figtree, sans-serif">AC servicing, DHA</text>
      </g>

      <g className="animate-float" style={{ animationDelay: "-4s" }} filter="url(#hp-soft)">
        <rect x="8" y="190" width="176" height="64" rx="18" fill="#fff" stroke="#FFC7DF" strokeWidth="1.5" />
        <rect x="24" y="206" width="32" height="32" rx="10" fill="url(#hp-c)" />
        <path d="M31 218 h18 v12 h-18z M45 224 h4" fill="none" stroke="#2B0B1D" strokeWidth="2.4" strokeLinecap="round" />
        <text x="66" y="218" fontSize="12" fill="#9D174D" fontFamily="Figtree, sans-serif">Paid from wallet</text>
        <text x="66" y="236" fontSize="16" fontWeight="800" fill="#2B0B1D" fontFamily="Figtree, sans-serif">Rs 2,500</text>
      </g>

      <g className="animate-float" style={{ animationDelay: "-1s" }} filter="url(#hp-soft)">
        <rect x="334" y="318" width="170" height="86" rx="18" fill="#fff" stroke="#FFC7DF" strokeWidth="1.5" />
        <text x="352" y="344" fontSize="12" fill="#9D174D" fontFamily="Figtree, sans-serif">Provider rating</text>
        <text x="352" y="370" fontSize="24" fontWeight="800" fill="#2B0B1D" fontFamily="Figtree, sans-serif">4.9</text>
        <g fill="#FFC145">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} transform={`translate(${392 + i * 17} 354) scale(0.55)`} d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.9z" />
          ))}
        </g>
        <Avatar cx={362} cy={390} r={9} a="hp-a" t="S" />
        <Avatar cx={380} cy={390} r={9} a="hp-b" t="R" />
        <Avatar cx={398} cy={390} r={9} a="hp-c" t="Z" />
        <text x="416" y="394" fontSize="11" fill="#9D174D" fontFamily="Figtree, sans-serif">verified</text>
      </g>

      {/* live location pin */}
      <g transform="translate(86 340)">
        <circle r="22" fill="#DB2777" opacity="0.35" className="ping-svg" />
        <circle r="22" fill="#DB2777" opacity="0.25" className="ping-svg" style={{ animationDelay: "-1.1s" }} />
        <path d="M0 -24 c-12 0 -20 9 -20 20 c0 15 20 32 20 32 s20 -17 20 -32 c0 -11 -8 -20 -20 -20z" fill="url(#hp-a)" />
        <circle cy="-4" r="7" fill="#fff" />
      </g>

      <path d="M440 214 c-6 -10 -20 -2 -12 8 l12 12 l12 -12 c8 -10 -6 -18 -12 -8z" fill="#F43F8E" className="animate-twinkle" />
      <path d="M60 110 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z" fill="#FFC145" className="animate-twinkle" style={{ animationDelay: "-1s" }} />
      <circle cx="476" cy="440" r="8" fill="#FFC145" className="animate-twinkle" style={{ animationDelay: "-0.6s" }} />
      <circle cx="40" cy="440" r="6" fill="#DB2777" className="animate-twinkle" style={{ animationDelay: "-1.8s" }} />
    </svg>
  );
}