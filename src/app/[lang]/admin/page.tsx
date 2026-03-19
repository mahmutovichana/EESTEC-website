import { getServerSession } from "next-auth";
import Link from "next/link";

import { authOptions } from "@/lib/auth";
import AdminContentForm from "@/components/admin/AdminContentForm";
import { isAdminEmail } from "@/lib/admin";

export default async function AdminPage({
  params,
}: Readonly<{
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const session = await getServerSession(authOptions);
  const isAdmin = isAdminEmail(session?.user?.email);

  if (!isAdmin) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8">
        <h1 className="text-2xl font-semibold text-white">Admin access only</h1>
        <p className="mt-3 text-sm text-slate-400">
          Please sign in using an approved EESTEC LC Sarajevo admin account.
        </p>
        <Link
          href={`/${lang}/admin/sign-in`}
          className="mt-6 inline-flex rounded-full border border-slate-700 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 transition hover:border-[#e52a30]"
        >
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#e52a30]">Admin</p>
          <h1 className="text-3xl font-semibold text-white">Content manager</h1>
          <p className="mt-2 text-sm text-slate-400">
            Update the public website content from a single place.
          </p>
        </div>
        <Link
          href="/api/auth/signout"
          className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 transition hover:border-[#e52a30]"
        >
          Sign out
        </Link>
      </div>
      <AdminContentForm />
    </div>
  );
}
