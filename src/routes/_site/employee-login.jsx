import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";

export const Route = createFileRoute("/_site/employee-login")({
  validateSearch: (search) => ({
    returnTo: typeof search.returnTo === "string" ? search.returnTo : undefined,
  }),
  head: () => ({ meta: [{ title: "Employee login · Charleston Elite Cleaning" }] }),
  component: EmployeeLoginPage,
});

function EmployeeLoginPage() {
  const { returnTo } = Route.useSearch();
  const { user, isLoadingAuth } = useAuth();

  const signIn = () => {
    const next = returnTo || `${window.location.origin}/brain`;
    base44.auth.redirectToLogin(next);
  };

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-5 py-12">
      <div className="rounded-3xl bg-white p-6 shadow-xl shadow-sky-900/5 ring-1 ring-slate-200/80 sm:p-8">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 text-white">
          <Lock className="h-5 w-5" strokeWidth={2.2} />
        </span>
        <h1 className="mt-5 font-heading text-[24px] font-extrabold tracking-tight text-slate-900">Employee login</h1>
        <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
          The Company Brain, Knowledge, Gaps and Quote Requests are for Charleston Elite staff only.
        </p>

        {user ? (
          <Link
            to="/brain"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-[15px] font-bold text-primary-foreground shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-[0.99]"
          >
            Open the Company Brain
            <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
          </Link>
        ) : (
          <button
            type="button"
            onClick={signIn}
            disabled={isLoadingAuth}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-[15px] font-bold text-primary-foreground shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-70"
          >
            Sign in with your work account
          </button>
        )}

        <p className="mt-4 text-center text-[12px] leading-relaxed text-slate-400">
          Customers don't need an account — use the free quote form instead.
        </p>
      </div>

      <Link
        to="/"
        className="mx-auto mt-6 inline-flex items-center gap-1.5 text-[13px] font-bold text-slate-500 transition-colors hover:text-slate-800"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.6} />
        Back to the website
      </Link>
    </div>
  );
}