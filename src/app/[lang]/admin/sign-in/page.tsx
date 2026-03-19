"use client";

import { signIn } from "next-auth/react";
import { useParams } from "next/navigation";

export default function AdminSignInPage() {
  const params = useParams();
  const lang = params.lang as string;

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-10 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-[#e52a30]">Admin</p>
      <h1 className="mt-4 text-2xl font-semibold text-white">Sign in</h1>
      <p className="mt-3 text-sm text-slate-400">
        Use your approved EESTEC LC Sarajevo Google account to access the admin
        dashboard.
      </p>
      <button
        type="button"
        onClick={() => signIn("google", { callbackUrl: `/${lang}/admin` })}
        className="mt-6 inline-flex rounded-full bg-[#e52a30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#cf2429]"
      >
        Continue with Google
      </button>
    </div>
  );
}
