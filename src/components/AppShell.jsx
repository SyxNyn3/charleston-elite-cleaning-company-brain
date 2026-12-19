import { Link, useRouterState } from "@tanstack/react-router";
import { AlertCircle, BookOpen, Inbox, LogOut, MessageSquare, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/AuthContext";

const NAV = [
  { to: "/brain", label: "Chat", icon: MessageSquare },
  { to: "/knowledge", label: "Knowledge", icon: BookOpen },
  { to: "/gaps", label: "Gaps", icon: AlertCircle },
  { to: "/quotes", label: "Quotes", icon: Inbox },
];

export function BrandMark({ className }) {
  return (
    <div
      className={cn(
        "grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-lg shadow-sky-500/25",
        className,
      )}
    >
      <Sparkles className="h-5 w-5" strokeWidth={2.2} />
    </div>
  );
}

function NavLinks({ pathname, variant = "sidebar" }) {
  return NAV.map(({ to, label, icon: Icon }) => {
    const active = pathname === to;
    if (variant === "tabs") {
      return (
        <Link
          key={to}
          to={to}
          className={cn(
            "flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-semibold tracking-wide transition-colors",
            active ? "text-sky-700" : "text-slate-400 hover:text-slate-600",
          )}
        >
          <span
            className={cn(
              "grid h-9 w-12 place-items-center rounded-xl transition-all",
              active ? "bg-sky-100 text-sky-700" : "text-slate-400",
            )}
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
          </span>
          {label}
        </Link>
      );
    }
    return (
      <Link
        key={to}
        to={to}
        className={cn(
          "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
          active
            ? "bg-sky-50 text-sky-800 shadow-[inset_0_0_0_1px_hsl(199_90%_88%)]"
            : "text-slate-500 hover:bg-slate-50 hover:text-slate-800",
        )}
      >
        <Icon className={cn("h-[18px] w-[18px]", active ? "text-sky-600" : "text-slate-400")} strokeWidth={2.2} />
        {label}
      </Link>
    );
  });
}

export default function AppShell({ children }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, logout } = useAuth();

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background brain-canvas md:pl-[17rem]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[17rem] flex-col border-r border-slate-200/80 bg-white/85 px-5 py-6 backdrop-blur-xl md:flex">
        <div className="flex items-center gap-3">
          <BrandMark />
          <div className="min-w-0">
            <p className="truncate font-heading text-[15px] font-extrabold leading-tight tracking-tight text-slate-900">
              Charleston Elite
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-600">Company Brain</p>
          </div>
        </div>

        <nav className="mt-8 flex flex-col gap-1">
          <NavLinks pathname={pathname} />
        </nav>

        <div className="mt-auto space-y-4">
          <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4">
            <p className="font-heading text-[13px] font-bold text-sky-900">Answers only from the brain</p>
            <p className="mt-1 text-[12px] leading-relaxed text-sky-800/70">
              Nothing is invented. Unknown questions land in Gaps for Neide.
            </p>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold text-slate-700">{user?.full_name || user?.email}</p>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
                Demo built by Built by Sixnyn
              </p>
            </div>
            <button
              type="button"
              onClick={logout}
              title="Sign out"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <header className="flex items-center gap-3 border-b border-slate-200/70 bg-white/85 px-4 py-3 backdrop-blur-xl md:hidden">
        <BrandMark className="h-9 w-9 rounded-xl" />
        <div className="min-w-0">
          <p className="truncate font-heading text-[13px] font-extrabold leading-tight text-slate-900">
            Charleston Elite
          </p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-600">Company Brain</p>
        </div>
      </header>

      <main className="flex min-h-0 flex-1 flex-col">{children}</main>

      <nav className="flex shrink-0 items-stretch gap-1 border-t border-slate-200/70 bg-white/90 px-3 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-xl md:hidden">
        <NavLinks pathname={pathname} variant="tabs" />
      </nav>
    </div>
  );
}