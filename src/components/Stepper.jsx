import { STATUS_ORDER } from "../utils/services.js";

export default function Stepper({ status }) {
  if (status === "Cancelled") {
    return (
      <p className="animate-rise rounded-xl bg-gradient-to-r from-red-50 to-rose-100 px-4 py-3 text-sm font-semibold text-red-800 ring-1 ring-red-300">
        This booking was cancelled.
      </p>
    );
  }

  const current = STATUS_ORDER.indexOf(status);

  return (
    <ol className="flex w-full items-start" aria-label="Booking progress">
      {STATUS_ORDER.map((step, i) => {
        const done = i <= current;
        const isCurrent = i === current;
        return (
          <li key={step} className="group relative flex flex-1 cursor-default flex-col items-center">
            {i > 0 && (
              <span className="absolute left-[-50%] top-4 h-1.5 w-full overflow-hidden rounded-full bg-pink-100">
                <span
                  className={`relative block h-full overflow-hidden rounded-full bg-gradient-to-r from-brand via-fuchsia-500 to-gold transition-all duration-1000 ease-out ${
                    i <= current ? "w-full" : "w-0"
                  }`}
                >
                  {i === current && <span className="animate-stripes absolute inset-0" />}
                </span>
              </span>
            )}
            <span
              className={`relative z-10 grid h-9 w-9 place-items-center rounded-full text-xs font-bold transition-all duration-500 group-hover:-translate-y-1.5 group-hover:scale-125 group-hover:shadow-glow ${
                done
                  ? "bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow ring-2 ring-white"
                  : "border-2 border-pink-200 bg-white text-slate-400 group-hover:border-brand group-hover:text-brand"
              } ${isCurrent ? "animate-pulse-ring" : ""}`}
              style={{ transform: isCurrent ? "scale(1.15)" : undefined }}
            >
              {done && i < current ? "✓" : i + 1}
            </span>
            <span
              className={`mt-2 px-1 text-center text-xs leading-tight transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-brand ${
                done ? "font-bold text-ink" : "text-slate-500"
              } ${isCurrent ? "text-brand-deep" : ""}`}
            >
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}