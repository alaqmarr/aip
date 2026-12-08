"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-dvh w-full bg-brand-navy bg-honeycomb-navy text-white flex flex-col justify-between">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 py-6 border-b border-brand-line-dark flex items-center justify-between">
        <Link
          href="/"
          className="font-display font-bold text-lg tracking-tight"
        >
          ALFA INDUSTRIAL PRODUCTS
        </Link>
        <span className="font-mono text-xs text-brand-sun">
          Temporary Issue
        </span>
      </div>

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 py-20">
        <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight mb-5">
          Something interrupted this page.
        </h1>
        <p className="text-base sm:text-lg text-blue-100/85 max-w-xl mb-9 leading-relaxed">
          Please try loading the page again, or return to the catalog home page.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={reset}
            className="btn-press bg-brand-sun hover:bg-brand-sun-light text-brand-navy font-display font-bold text-sm px-7 py-4 rounded-xl inline-flex items-center gap-2"
          >
            <RefreshCw size={16} />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="btn-press border border-brand-line-dark bg-brand-navy-mid hover:bg-brand-navy-light text-white font-display font-semibold text-sm px-7 py-4 rounded-xl"
          >
            Return Home
          </Link>
        </div>
      </div>

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 py-5 border-t border-brand-line-dark font-sans text-xs text-blue-200/70">
        Alfa Industrial Products, Ranigunj, Secunderabad, Telangana 500003
      </div>
    </div>
  );
}
