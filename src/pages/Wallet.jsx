import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import api, { errorMessage } from "../api/client.js";
import Icon from "../components/Icon.jsx";
import CountUp from "../components/CountUp.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { btn, card, errorText, input, label } from "../utils/ui.js";

const QUICK = [500, 1000, 2000, 5000, 10000];

export default function Wallet() {
  const { user } = useAuth();
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { register, handleSubmit, reset, setValue, watch, formState: { isSubmitting } } = useForm();
  const topupKey = useRef(null);
  const amount = Number(watch("amount")) || 0;

  const load = () =>
    api.get("/wallet").then((r) => setBalance(r.data.balance)).catch((e) => setError(errorMessage(e)));

  useEffect(() => { load(); }, []);

  const onTopUp = async (v) => {
    setError("");
    setMessage("");
    topupKey.current = topupKey.current || crypto.randomUUID();
    try {
      const { data } = await api.post(
        "/wallet/topup",
        { amount: Number(v.amount) },
        { headers: { "Idempotency-Key": topupKey.current } }
      );
      topupKey.current = null;
      setMessage(data.replayed ? "This top-up was already processed." : "Money added to your wallet.");
      reset();
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      {/* virtual card */}
      <section
        data-tilt
        className="spotlight animate-rise group relative min-h-[260px] overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-fuchsia-600 to-brand-deep p-7 text-white shadow-[0_30px_60px_-24px_rgba(157,23,77,0.85)] animate-gradient"
      >
        <span className="animate-morph absolute -right-12 -top-12 h-52 w-52 bg-gold/40 blur-2xl" aria-hidden="true" />
        <span className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/10" aria-hidden="true" />
        <span
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1.4px)", backgroundSize: "22px 22px" }}
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-between">
          <span className="font-display text-lg font-bold">Sahulat Wallet</span>
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/20 backdrop-blur transition duration-500 group-hover:rotate-[20deg] group-hover:scale-110">
            <Icon name="wallet" className="h-6 w-6 text-gold" />
          </span>
        </div>
        {/* chip */}
        <div className="relative mt-6 h-9 w-12 rounded-lg bg-gradient-to-br from-gold to-amber-500 shadow-inner">
          <span className="absolute inset-x-0 top-1/2 h-px bg-black/20" />
          <span className="absolute inset-y-0 left-1/3 w-px bg-black/20" />
          <span className="absolute inset-y-0 left-2/3 w-px bg-black/20" />
        </div>
        <p className="relative mt-5 text-sm text-white/80">Available balance</p>
        <p className="relative font-display text-5xl font-extrabold">
          Rs <CountUp value={balance ?? 0} />
        </p>
        <div className="relative mt-6 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/60">Card holder</p>
            <p className="font-semibold">{user.name}</p>
          </div>
          <p className="font-mono text-sm tracking-widest text-white/80">•••• 2026</p>
        </div>
        <p className="relative mt-3 text-xs text-white/65">Simulated balance, not real money</p>
      </section>

      <form onSubmit={handleSubmit(onTopUp)} className={`${card} animate-rise space-y-5`} style={{ animationDelay: "120ms" }}>
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow">
            <Icon name="plus" className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-2xl font-bold">Add money</h2>
            <p className="text-sm text-slate-700">You need a wallet balance to pay for bookings.</p>
          </div>
        </div>
        {error && <p className={errorText}>{error}</p>}
        {message && (
          <p className="animate-rise rounded-xl bg-gradient-to-r from-brand-soft to-pink-100 px-3.5 py-2.5 text-sm font-semibold text-brand-deep ring-1 ring-brand/40">
            {message}
          </p>
        )}
        <div>
          <label className={label}>Amount (Rs)</label>
          <input className={input} type="number" min="1" placeholder="e.g. 5000" {...register("amount", { required: true, min: 1 })} />
          <div className="mt-3 flex flex-wrap gap-2">
            {QUICK.map((v) => (
              <button type="button" key={v} className="chip" onClick={() => setValue("amount", v, { shouldValidate: true })}>
                Rs {v.toLocaleString()}
              </button>
            ))}
          </div>
        </div>
        <div className={`flex items-center justify-between rounded-xl bg-brand-soft px-4 py-3 text-sm transition duration-300 ${amount > 0 ? "scale-100 opacity-100" : "scale-95 opacity-50"}`}>
          <span className="font-semibold text-brand-deep">Balance after top-up</span>
          <span className="font-display text-lg font-extrabold text-brand-deep">Rs {((balance ?? 0) + amount).toLocaleString()}</span>
        </div>
        <button className={`${btn} w-full py-3`} disabled={isSubmitting}>Top up</button>
      </form>
    </div>
  );
}