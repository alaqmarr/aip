import type { Metadata } from "next";
import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LogOut, ExternalLink } from "lucide-react";
import AdminNavLinks from "@/components/admin/AdminNavLinks";

export const metadata: Metadata = {
  title: {
    default: "Admin Console | Alfa Industrial Products",
    template: "%s | AIP Admin",
  },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-dvh w-full bg-brand-surface flex flex-col lg:flex-row">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Sidebar */}
      <aside className="w-full lg:w-68 shrink-0 bg-brand-navy text-white flex flex-col lg:h-dvh lg:sticky lg:top-0 border-b lg:border-b-0 lg:border-r border-brand-line-dark">
        <div className="p-6 border-b border-brand-line-dark flex items-center justify-between lg:block">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
              <img
                src="/logo.jpeg"
                alt="Alfa Industrial Products"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-base tracking-tight text-white leading-none">
                AIP Console
              </div>
              <div className="font-sans text-xs text-brand-sun mt-1 truncate max-w-[160px]">
                {session.user?.name || session.user?.email}
              </div>
            </div>
          </Link>
        </div>

        <AdminNavLinks />

        <div className="p-4 border-t border-brand-line-dark flex lg:flex-col gap-1.5">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-medium text-blue-200/85 hover:text-white hover:bg-brand-navy-mid transition-colors"
          >
            <ExternalLink size={15} className="text-brand-sun shrink-0" />
            <span>Open Public Site</span>
          </Link>
          <Link
            href="/api/auth/signout"
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-medium text-amber-300 hover:bg-brand-navy-mid transition-colors"
          >
            <LogOut size={15} className="shrink-0" />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Workspace (Full Remaining Width) */}
      <main id="main-content" tabIndex={-1} className="flex-1 w-full min-w-0 focus:outline-none">
        {children}
      </main>
    </div>
  );
}
