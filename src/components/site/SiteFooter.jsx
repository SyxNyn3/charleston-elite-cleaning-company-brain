import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";

const LINKS = [
  { to: "/services", label: "Services" },
  { to: "/service-area", label: "Service area" },
  { to: "/offers", label: "Offers" },
  { to: "/quote", label: "Get a free quote" },
];

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white/70">
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="font-heading text-[15px] font-extrabold tracking-tight text-slate-900">
              Charleston Elite Cleaning
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
              Demo website with sample content only. No real bookings, quotes or customer details are collected here.
            </p>
            <p className="mt-3 inline-flex rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
              Demo built by Built by Sixnyn
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <nav className="flex flex-wrap gap-x-4 gap-y-2 sm:justify-end">
              {LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-[13px] font-semibold text-slate-500 transition-colors hover:text-slate-900"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link
              to="/employee-login"
              className="inline-flex w-fit items-center gap-1.5 rounded-xl px-3 py-2 text-[12px] font-bold text-slate-400 ring-1 ring-slate-200 transition-colors hover:text-slate-600"
            >
              <Lock className="h-3.5 w-3.5" strokeWidth={2.4} />
              Employee login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}