import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/client.js";
import usePolling from "../hooks/usePolling.js";
import Icon from "./Icon.jsx";
import { navFor } from "../utils/roles.js";
import { initials } from "../utils/services.js";

// Visual effects shared by every page (also imported by Landing and Login):
// cursor spotlight on cards, 3D tilt on [data-tilt] and scroll reveal on .reveal.
export function useFx() {
  useEffect(() => {
    const move = (e) => {
      const target = e.target;
      if (!target || !target.closest) return;
      const lit = target.closest(".card, .spotlight");
      if (lit) {
        const r = lit.getBoundingClientRect();
        lit.style.setProperty("--mx", `${e.clientX - r.left}px`);
        lit.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      const tilt = target.closest("[data-tilt]");
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.transform = `perspective(900px) rotateY(${px * 12}deg) rotateX(${-py * 12}deg) scale(1.03)`;
      }
    };
    const leave = (e) => {
      const tilt = e.target && e.target.closest ? e.target.closest("[data-tilt]") : null;
      if (tilt && !tilt.contains(e.relatedTarget)) tilt.style.transform = "";
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerout", leave);

    let io = null;
    const watch = (root) => {
      root.querySelectorAll(".reveal:not(.in)").forEach((el) => {
        if (io) io.observe(el);
        else el.classList.add("in");
      });
    };
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              io.unobserve(en.target);
            }
          }),
        { threshold: 0.12 }
      );
    }
    watch(document);
    const mo = new MutationObserver(() => watch(document));
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      mo.disconnect();
      if (io) io.disconnect();
    };
  }, []);
}

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unread, setUnread] = useState(0);
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  useFx();

  usePolling(async () => {
    try {
      const { data } = await api.get("/notifications/unread-count");
      setUnread(data.count);
    } catch {
      // handled by the API interceptor
    }
  }, 10000, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
      setScrolled(h.scrollTop > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  useEffect(() => {
    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenu(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  useEffect(() => setMenu(false), [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const links = navFor(user.role);

  return (
    <div className="min-h-screen">
      <div className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent">
        <div className="h-full bg-gradient-to-r from-brand via-fuchsia-500 to-gold transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>

      <header className={`sticky top-0 z-30 border-b-2 border-pink-200 bg-white/75 backdrop-blur-xl transition duration-300 ${scrolled ? "shadow-[0_14px_40px_-18px_rgba(157,23,77,0.6)]" : ""}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="group flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-deep font-display text-lg font-extrabold text-gold shadow-glow transition duration-300 group-hover:-rotate-12 group-hover:scale-110">
              S
            </span>
            <span className="font-display text-xl font-extrabold text-brand-deep transition duration-300 group-hover:text-brand">Sahulat</span>
          </Link>

          <nav className="hidden gap-1 rounded-full bg-pink-100/80 p-1 shadow-inner ring-1 ring-pink-200 sm:flex">
            {links.map(([to, label, icon]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/bookings"}
                className={({ isActive }) =>
                  `group/nav flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-brand to-brand-deep text-white shadow-glow"
                      : "text-slate-700 hover:-translate-y-0.5 hover:bg-white hover:text-brand hover:shadow-md"
                  }`
                }
              >
                <Icon name={icon} className="h-4 w-4 transition duration-300 group-hover/nav:-rotate-12 group-hover/nav:scale-125" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <NavLink
              to="/notifications"
              aria-label="Notifications"
              className={`relative grid h-10 w-10 place-items-center rounded-full bg-white text-slate-700 shadow-sm ring-1 ring-pink-200 transition duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-brand hover:text-white hover:shadow-glow ${unread > 0 ? "animate-pulse-ring" : ""}`}
            >
              <Icon name="bell" />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gradient-to-br from-gold to-amber-400 px-1 text-xs font-bold text-ink shadow animate-wiggle">
                  {unread}
                </span>
              )}
            </NavLink>

            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenu((v) => !v)}
                aria-label="Account menu"
                aria-expanded={menu}
                className="flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 shadow-sm ring-1 ring-pink-200 transition duration-300 hover:-translate-y-0.5 hover:shadow-glow"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-deep text-sm font-bold text-white ring-2 ring-white">
                  {initials(user.name)}
                </span>
                <span className="hidden text-left leading-tight sm:block">
                  <span className="block text-sm font-semibold">{user.name}</span>
                  <span className="block text-xs capitalize text-slate-600">{user.role}</span>
                </span>
                <Icon name="chevron" className={`h-4 w-4 text-slate-600 transition duration-300 ${menu ? "rotate-180" : ""}`} />
              </button>

              <div
                className={`absolute right-0 mt-3 w-60 origin-top-right rounded-2xl border border-pink-200 bg-white p-2 shadow-pink transition duration-300 ${
                  menu ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
                }`}
              >
                <div className="rounded-xl bg-gradient-to-br from-brand-soft to-white p-3">
                  <p className="font-display font-bold">{user.name}</p>
                  <p className="text-xs capitalize text-slate-600">{user.role} account</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="group mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition duration-300 hover:translate-x-1 hover:bg-red-50 hover:text-red-600"
                >
                  <Icon name="logout" className="h-4 w-4 transition group-hover:-rotate-12" />
                  Log out
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 pb-28 sm:pb-10">
        <div key={location.pathname} className="page-enter">
          <Outlet />
        </div>
      </main>

      {/* mobile bottom navigation */}
      <nav className="glass fixed inset-x-3 bottom-3 z-30 flex justify-around rounded-2xl p-1.5 sm:hidden">
        {links.map(([to, label, icon]) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/bookings"}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-0.5 rounded-xl px-2 py-2 text-[11px] font-semibold transition duration-300 active:scale-90 ${
                isActive ? "bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow" : "text-slate-700"
              }`
            }
          >
            <Icon name={icon} className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}