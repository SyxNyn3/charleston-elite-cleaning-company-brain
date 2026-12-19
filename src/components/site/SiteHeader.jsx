import { Link, useRouterState } from "@tanstack/react-router";
import { Lock, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/service-area", label: "Service area" },
  { to: "/offers", label: "Offers" },
];

export default function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-5 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-lg shadow-sky-500/25">
            <Sparkles className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-heading text-[14px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-[15px]">
              Charleston Elite Cleaning
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-600">
              Residential &amp; commercial
            </span>
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <Link
              to="/brain"
              className="hidden rounded-xl px-3 py-2 text-[12.5px] font-bold text-slate-500 ring-1 ring-slate-200 transition-colors hover:text-slate-800 sm:inline-flex"
            >
              Company Brain
            </Link>
          ) : (
            <Link
              to="/employee-login"
              className="hidden items-center gap-1.5 rounded-xl px-3 py-2 text-[12.5px] font-bold text-slate-400 ring-1 ring-slate-200 transition-colors hover:text-slate-600 sm:inline-flex"
            >
              <Lock className="h-3.5 w-3.5" strokeWidth={2.4} />
              Employee login
            </Link>
          )}
          <Link
            to="/quote"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-[13px] font-bold text-primary-foreground shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-[0.98]"
          >
            Get a free quote
          </Link>
        </div>
      </div>

      <nav className="no-scrollbar mx-auto flex w-full max-w-6xl gap-1 overflow-x-auto px-4 pb-2">
        {LINKS.map((link) => {
          const active = link.to === "/" ? pathname === "/" : pathname.startsWith(link.to);
          return (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-2 text-[13px] font-bold transition-colors",
                active ? "bg-sky-50 text-sky-800" : "text-slate-500 hover:text-slate-800",
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}