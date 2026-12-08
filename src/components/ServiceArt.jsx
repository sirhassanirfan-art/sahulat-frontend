import Icon from "./Icon.jsx";
import { serviceFor } from "../utils/services.js";

const W = "rgba(255,255,255,0.94)";
const W2 = "rgba(255,255,255,0.45)";
const G = "#FFC145";

// A small illustrated scene for every service (inline SVG, no image files needed)
function Scene({ type }) {
  switch (type) {
    case "Home Services":
      return (
        <g>
          <ellipse cx="150" cy="132" rx="96" ry="8" fill="rgba(0,0,0,0.12)" />
          <polygon points="96,84 150,40 204,84" fill={W} />
          <rect x="108" y="84" width="84" height="46" rx="4" fill={W} />
          <rect x="138" y="98" width="24" height="32" rx="5" fill={G} />
          <rect x="116" y="94" width="16" height="14" rx="3" fill="rgba(219,39,119,0.35)" />
          <rect x="168" y="94" width="16" height="14" rx="3" fill="rgba(219,39,119,0.35)" />
          <circle cx="150" cy="66" r="6" fill={G} />
          <g transform="translate(228 54) rotate(38)">
            <rect x="-5" y="0" width="10" height="62" rx="5" fill={G} />
            <circle cx="0" cy="0" r="14" fill={G} />
            <rect x="-5" y="-18" width="10" height="16" fill="rgba(0,0,0,0.001)" />
            <circle cx="0" cy="-3" r="6" fill="rgba(219,39,119,0.85)" />
          </g>
          <g stroke={W2} strokeWidth="3" strokeLinecap="round" fill="none">
            <circle cx="62" cy="62" r="16" strokeDasharray="5 6" className="animate-spin-slow" style={{ transformOrigin: "62px 62px" }} />
            <circle cx="62" cy="62" r="5" />
          </g>
        </g>
      );
    case "Health":
      return (
        <g>
          <ellipse cx="150" cy="132" rx="96" ry="8" fill="rgba(0,0,0,0.12)" />
          <rect x="104" y="40" width="92" height="90" rx="14" fill={W} />
          <rect x="140" y="54" width="20" height="46" rx="5" fill="rgba(219,39,119,0.9)" />
          <rect x="127" y="67" width="46" height="20" rx="5" fill="rgba(219,39,119,0.9)" />
          <rect x="136" y="108" width="28" height="22" rx="4" fill={G} />
          <polyline points="20,112 60,112 72,92 88,128 102,100 112,112" fill="none" stroke={W} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="198,112 214,112 224,96 236,124 246,108 282,108" fill="none" stroke={W} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M242 44 c-5 -9 -18 -2 -11 7 l11 11 l11 -11 c7 -9 -6 -16 -11 -7z" fill={G} className="animate-twinkle" />
        </g>
      );
    case "Bills":
      return (
        <g>
          <ellipse cx="150" cy="134" rx="96" ry="8" fill="rgba(0,0,0,0.12)" />
          <g transform="rotate(-8 130 80)">
            <rect x="82" y="32" width="96" height="96" rx="10" fill={W} />
            <rect x="96" y="48" width="48" height="8" rx="4" fill="rgba(219,39,119,0.8)" />
            <rect x="96" y="66" width="68" height="6" rx="3" fill="rgba(0,0,0,0.12)" />
            <rect x="96" y="80" width="60" height="6" rx="3" fill="rgba(0,0,0,0.12)" />
            <rect x="96" y="94" width="40" height="6" rx="3" fill="rgba(0,0,0,0.12)" />
            <rect x="96" y="110" width="30" height="10" rx="5" fill={G} />
          </g>
          <polygon points="214,28 190,76 210,76 198,116 238,60 216,60 230,28" fill={G} className="animate-twinkle" />
          <circle cx="250" cy="112" r="16" fill={G} />
          <circle cx="250" cy="112" r="10" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="2" />
          <circle cx="62" cy="104" r="12" fill={G} opacity="0.9" />
        </g>
      );
    case "Tutoring":
      return (
        <g>
          <ellipse cx="150" cy="134" rx="96" ry="8" fill="rgba(0,0,0,0.12)" />
          <path d="M150 112 C128 100 100 100 80 108 V58 C100 50 128 50 150 62 C172 50 200 50 220 58 V108 C200 100 172 100 150 112Z" fill={W} />
          <path d="M150 62 V112" stroke="rgba(219,39,119,0.5)" strokeWidth="3" />
          <path d="M96 70 C110 66 126 66 138 72 M96 84 C110 80 126 80 138 86 M162 72 C174 66 190 66 204 70 M162 86 C174 80 190 80 204 84" stroke="rgba(0,0,0,0.15)" strokeWidth="3" strokeLinecap="round" fill="none" />
          <g className="animate-float" style={{ animationDelay: "-1s" }}>
            <polygon points="150,10 194,28 150,46 106,28" fill={G} />
            <path d="M126 38 V54 C138 62 162 62 174 54 V38 L150 48Z" fill="rgba(255,193,69,0.8)" />
            <line x1="194" y1="28" x2="194" y2="52" stroke={G} strokeWidth="3" />
            <circle cx="194" cy="54" r="4" fill={G} />
          </g>
          <g transform="translate(246 84) rotate(30)">
            <rect x="-5" y="0" width="10" height="44" rx="2" fill={G} />
            <polygon points="-5,44 5,44 0,56" fill={W} />
          </g>
        </g>
      );
    default:
      return (
        <g stroke={W} strokeWidth="5" strokeLinecap="round">
          <path d="M150 40v26M150 94v26M110 80h26M164 80h26" />
        </g>
      );
  }
}

// Illustrated header for service cards. Works with the parent card hover (group) and its own hover (group/art).
export default function ServiceArt({ category }) {
  const s = serviceFor(category);
  return (
    <div className={`group/art relative h-40 w-full overflow-hidden rounded-xl bg-gradient-to-br shadow-inner ${s.grad}`}>
      <span
        className="absolute inset-0 opacity-30"
        style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.7) 1.2px, transparent 1.4px)", backgroundSize: "16px 16px" }}
        aria-hidden="true"
      />
      <span className="animate-morph absolute -left-10 -top-10 h-36 w-36 bg-white/25 transition duration-700 group-hover/art:scale-125 group-hover:scale-125" />
      <span className="animate-morph absolute -bottom-12 -right-6 h-40 w-40 bg-white/15 transition duration-700 group-hover/art:scale-110 group-hover:scale-110" style={{ animationDelay: "-4s" }} />
      <span className="animate-twinkle absolute left-6 top-8 h-2 w-2 rounded-full bg-white" />
      <span className="animate-twinkle absolute bottom-10 right-8 h-1.5 w-1.5 rounded-full bg-white" style={{ animationDelay: "-1.2s" }} />

      <svg viewBox="0 0 300 150" className="absolute inset-0 h-full w-full transition duration-500 group-hover/art:scale-110 group-hover/art:-rotate-2 group-hover:scale-110 group-hover:-rotate-2" aria-hidden="true">
        <Scene type={category} />
      </svg>

      <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-xl bg-white/30 text-white shadow ring-1 ring-white/60 backdrop-blur transition duration-500 group-hover/art:rotate-12 group-hover:rotate-12">
        <Icon name={s.icon} className="h-5 w-5" />
      </span>

      <span
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-[22deg] bg-gradient-to-r from-transparent via-white/55 to-transparent transition-all duration-1000 group-hover/art:left-[130%] group-hover:left-[130%]"
        aria-hidden="true"
      />
    </div>
  );
}