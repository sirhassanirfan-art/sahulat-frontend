const TONE = {
  Requested: "bg-gradient-to-r from-amber-100 to-gold-soft text-amber-900 ring-amber-400/70",
  Accepted: "bg-gradient-to-r from-pink-100 to-pink-200 text-pink-900 ring-pink-400/70",
  "On the way": "bg-gradient-to-r from-fuchsia-100 to-fuchsia-200 text-fuchsia-900 ring-fuchsia-400/70",
  "In Progress": "bg-gradient-to-r from-purple-100 to-fuchsia-200 text-purple-900 ring-purple-400/70",
  Completed: "bg-gradient-to-r from-brand to-brand-deep text-white ring-brand-deep/60",
  Cancelled: "bg-gradient-to-r from-red-100 to-rose-200 text-red-800 ring-red-400/70",
};

export default function StatusBadge({ status }) {
  const active = status !== "Completed" && status !== "Cancelled";
  return (
    <span
      className={`group relative inline-flex cursor-default items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold shadow-sm ring-1 transition duration-300 hover:-translate-y-0.5 hover:scale-110 hover:shadow-glow ${TONE[status] || "bg-slate-100 text-slate-700"}`}
    >
      <span className="relative flex h-2 w-2">
        {active && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />}
        <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
      </span>
      {status}
      <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-[22deg] bg-gradient-to-r from-transparent via-white/60 to-transparent transition-all duration-700 group-hover:left-[130%]" aria-hidden="true" />
    </span>
  );
}