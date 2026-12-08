import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext.jsx";
import { errorMessage } from "../api/client.js";
import { homeFor } from "../utils/roles.js";
import Icon from "../components/Icon.jsx";
import HeroArt from "../components/HeroArt.jsx";
import { useFx } from "../components/Layout.jsx";
import { input, btn, errorText, label } from "../utils/ui.js";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  useFx();

  const onSubmit = async (values) => {
    setError("");
    try {
      const user = await login(values.email, values.password);
      navigate(homeFor(user.role), { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-brand via-fuchsia-600 to-brand-deep p-12 text-white animate-gradient lg:flex lg:flex-col lg:justify-between">
        <span className="animate-morph absolute -bottom-32 -right-24 h-96 w-96 bg-gold/40 blur-3xl" aria-hidden="true" />
        <span className="animate-morph absolute -left-20 top-10 h-64 w-64 bg-white/15 blur-2xl" aria-hidden="true" />
        <span
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1.4px)", backgroundSize: "24px 24px" }}
          aria-hidden="true"
        />
        <Link to="/" className="group relative flex items-center gap-2 font-display text-2xl font-extrabold">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/20 text-gold ring-1 ring-white/40 backdrop-blur transition duration-300 group-hover:-rotate-12 group-hover:scale-110">S</span>
          Sahulat
        </Link>
        <div className="relative animate-rise">
          <h2 className="text-5xl font-extrabold leading-tight">Your services, all in one place.</h2>
          <ul className="mt-8 space-y-3 text-white/95">
            {[["clock", "Live status at every step"], ["wallet", "One-tap payment from your wallet"], ["shieldCheck", "Verified providers"]].map(([ic, text]) => (
              <li key={text} className="group glass-dark flex cursor-default items-center gap-3 rounded-2xl px-4 py-3 transition duration-300 hover:translate-x-2 hover:bg-white/20">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/20 transition duration-300 group-hover:rotate-12 group-hover:bg-gold group-hover:text-ink">
                  <Icon name={ic} className="h-5 w-5" />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <div data-tilt className="mt-8 max-w-xs rounded-3xl bg-white/15 p-3 ring-1 ring-white/30 backdrop-blur">
            <HeroArt />
          </div>
        </div>
        <p className="relative text-sm text-white/80">Everyday services, made simple.</p>
      </aside>

      <div className="relative flex items-center justify-center overflow-hidden p-6">
        <span className="animate-morph absolute -right-24 -top-24 h-72 w-72 bg-brand/15 blur-3xl" aria-hidden="true" />
        <span className="animate-morph absolute -bottom-24 -left-24 h-72 w-72 bg-gold/25 blur-3xl" aria-hidden="true" />
        <form onSubmit={handleSubmit(onSubmit)} className="animate-rise card relative w-full max-w-sm space-y-5 p-8 shadow-[0_30px_60px_-30px_rgba(157,23,77,0.55)]">
          <div>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow animate-float">
              <Icon name="lock" className="h-6 w-6" />
            </span>
            <h1 className="mt-4 text-3xl font-bold">Welcome back</h1>
            <p className="mt-1 text-slate-700">Log in to your account.</p>
          </div>
          {error && <p className={errorText}>{error}</p>}
          <div>
            <label className={label}>Email</label>
            <div className="group relative">
              <Icon name="mail" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition group-focus-within:text-brand" />
              <input className={`${input} pl-10`} type="email" placeholder="you@example.com" {...register("email", { required: true })} />
            </div>
          </div>
          <div>
            <label className={label}>Password</label>
            <div className="group relative">
              <Icon name="lock" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition group-focus-within:text-brand" />
              <input className={`${input} pl-10 pr-11`} type={show ? "text" : "password"} placeholder="Password" {...register("password", { required: true })} />
              <button
                type="button"
                onClick={() => setShow((v) => !v)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-500 transition hover:bg-brand-soft hover:text-brand active:scale-90"
              >
                <Icon name={show ? "eyeOff" : "eye"} className="h-5 w-5" />
              </button>
            </div>
          </div>
          <button className={`${btn} w-full py-3`} disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Log in"}
          </button>
          <p className="text-center text-sm text-slate-700">
            New here? <Link to="/register" className="link-grow font-bold text-brand transition hover:text-brand-deep">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}