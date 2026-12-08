"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Settings,
  Package,
  Layers,
  LayoutGrid,
  FileSpreadsheet,
} from "lucide-react";

const ADMIN_LINKS = [
  { href: "/admin", label: "Overview", icon: LayoutGrid, exact: true },
  { href: "/admin/products", label: "Products", icon: Package, exact: false },
  {
    href: "/admin/products/bulk",
    label: "Bulk Import",
    icon: FileSpreadsheet,
    exact: true,
  },
  { href: "/admin/categories", label: "Categories", icon: Layers, exact: false },
  {
    href: "/admin/settings",
    label: "Contact & Settings",
    icon: Settings,
    exact: true,
  },
];

export default function AdminNavLinks() {
  const pathname = usePathname();

  const isLinkActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    if (href === "/admin/products" && pathname === "/admin/products/bulk") {
      return false;
    }
    return pathname?.startsWith(href);
  };

  return (
    <nav
      aria-label="Admin navigation"
      className="flex-1 p-4 flex lg:flex-col gap-1.5 overflow-x-auto"
    >
      {ADMIN_LINKS.map((item) => {
        const active = isLinkActive(item.href, item.exact);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-display font-medium transition-colors shrink-0 ${
              active
                ? "bg-brand-navy-light text-white font-semibold"
                : "text-blue-100 hover:bg-brand-navy-mid hover:text-white"
            }`}
          >
            <Icon size={18} className="text-brand-sun shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
