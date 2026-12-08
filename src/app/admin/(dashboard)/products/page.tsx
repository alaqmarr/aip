import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Edit, FileSpreadsheet } from "lucide-react";
import prisma from "@/lib/prisma";
import { deleteProduct } from "./actions";
import ConfirmDeleteButton from "@/components/admin/ConfirmDeleteButton";

export const metadata: Metadata = {
  title: "Manage Products",
};

export default async function ProductsAdminPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  return (
    <div className="w-full">
      <div className="w-full bg-white border-b border-brand-line px-6 sm:px-10 py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-navy">
            All Listed Products
          </h1>
          <p className="text-sm text-brand-muted mt-1 tabular">
            {products.length} products currently stored in the catalog database
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/products/bulk"
            className="btn-press rounded-lg border border-brand-navy text-brand-navy hover:bg-brand-surface font-display text-xs font-bold px-5 py-3.5 inline-flex items-center gap-2"
          >
            <FileSpreadsheet size={15} />
            <span>Bulk Import</span>
          </Link>
          <Link
            href="/admin/products/new"
            className="btn-press rounded-lg bg-brand-sun hover:bg-brand-sun-light text-brand-navy font-display text-xs font-bold px-6 py-3.5 inline-flex items-center gap-2"
          >
            <Plus size={16} />
            <span>Add Product</span>
          </Link>
        </div>
      </div>

      <div className="w-full p-6 sm:p-10">
        {products.length === 0 ? (
          <div className="w-full rounded-xl bg-white border border-brand-line p-10 text-center text-brand-muted text-sm">
            No products found yet. Click Add Product or Bulk Import to start
            listing stock.
          </div>
        ) : (
          <>
            {/* Mobile Card List (No horizontal table scrolling on phones) */}
            <div className="md:hidden space-y-3">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="rounded-xl bg-white border border-brand-line p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-display font-bold text-base text-brand-navy [overflow-wrap:anywhere]">
                        {product.name}
                      </h2>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-brand-surface-alt border border-brand-line text-brand-navy px-2.5 py-0.5 text-xs font-medium">
                          {product.category.name}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="font-mono text-xs text-brand-muted break-all">
                    /products/{product.slug}
                  </div>

                  <div className="pt-3 border-t border-brand-line flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/products/${product.id}`}
                      aria-label={`Edit ${product.name}`}
                      className="btn-press h-10 px-4 rounded-md border border-brand-line hover:border-brand-navy bg-white text-brand-navy text-xs font-display font-semibold inline-flex items-center gap-1.5"
                    >
                      <Edit size={14} />
                      <span>Edit</span>
                    </Link>
                    <ConfirmDeleteButton
                      itemName={product.name}
                      deleteAction={deleteProduct.bind(null, product.id)}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Full-Width Table */}
            <div className="hidden md:block w-full rounded-xl bg-white border border-brand-line overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-brand-surface border-b border-brand-line font-sans text-xs font-semibold text-brand-steel">
                    <th className="p-4 sm:p-5">Product Name</th>
                    <th className="p-4 sm:p-5">Category</th>
                    <th className="p-4 sm:p-5">URL Slug</th>
                    <th className="p-4 sm:p-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-line text-sm">
                  {products.map((product) => (
                    <tr
                      key={product.id}
                      className="hover:bg-brand-surface/50 transition-colors"
                    >
                      <td className="p-4 sm:p-5 font-display font-bold text-brand-navy [overflow-wrap:anywhere]">
                        {product.name}
                      </td>
                      <td className="p-4 sm:p-5">
                        <span className="rounded-md bg-brand-surface-alt border border-brand-line text-brand-navy px-2.5 py-1 text-xs font-medium">
                          {product.category.name}
                        </span>
                      </td>
                      <td className="p-4 sm:p-5 font-mono text-xs text-brand-muted">
                        /products/{product.slug}
                      </td>
                      <td className="p-4 sm:p-5">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/products/${product.id}`}
                            aria-label={`Edit ${product.name}`}
                            title={`Edit ${product.name}`}
                            className="btn-press h-10 w-10 rounded-md border border-brand-line hover:border-brand-navy bg-white text-brand-navy inline-flex items-center justify-center"
                          >
                            <Edit size={16} />
                          </Link>
                          <ConfirmDeleteButton
                            itemName={product.name}
                            deleteAction={deleteProduct.bind(null, product.id)}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
