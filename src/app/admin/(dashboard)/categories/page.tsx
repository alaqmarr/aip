import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Edit } from "lucide-react";
import prisma from "@/lib/prisma";
import { deleteCategory } from "./actions";
import ConfirmDeleteButton from "@/components/admin/ConfirmDeleteButton";

export const metadata: Metadata = {
  title: "Manage Categories",
};

export default async function CategoriesAdminPage() {
  const categories = await prisma.category.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div className="w-full">
      <div className="w-full bg-white border-b border-brand-line px-6 sm:px-10 py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-navy">
            Product Categories
          </h1>
          <p className="text-sm text-brand-muted mt-1 tabular">
            {categories.length} categories configured in catalog
          </p>
        </div>
        <Link
          href="/admin/categories/new"
          className="btn-press rounded-lg bg-brand-sun hover:bg-brand-sun-light text-brand-navy font-display text-xs font-bold px-6 py-3.5 inline-flex items-center gap-2"
        >
          <Plus size={16} />
          <span>New Category</span>
        </Link>
      </div>

      <div className="w-full p-6 sm:p-10">
        {categories.length === 0 ? (
          <div className="w-full rounded-xl bg-white border border-brand-line p-10 text-center text-brand-muted text-sm">
            No categories created yet. Click New Category to add your first
            product category.
          </div>
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="md:hidden space-y-3">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="rounded-xl bg-white border border-brand-line p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display font-bold text-base text-brand-navy [overflow-wrap:anywhere]">
                      {category.name}
                    </h2>
                    <span className="font-mono tabular text-xs text-brand-navy bg-brand-surface px-2.5 py-0.5 rounded border border-brand-line shrink-0">
                      {category._count.products} products
                    </span>
                  </div>

                  <div className="font-mono text-xs text-brand-muted break-all">
                    /categories/{category.slug}
                  </div>

                  <div className="pt-3 border-t border-brand-line flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/categories/${category.id}`}
                      aria-label={`Edit ${category.name}`}
                      className="btn-press h-10 px-4 rounded-md border border-brand-line hover:border-brand-navy bg-white text-brand-navy text-xs font-display font-semibold inline-flex items-center gap-1.5"
                    >
                      <Edit size={14} />
                      <span>Edit</span>
                    </Link>
                    <ConfirmDeleteButton
                      itemName={category.name}
                      deleteAction={deleteCategory.bind(null, category.id)}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block w-full rounded-xl bg-white border border-brand-line overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-brand-surface border-b border-brand-line font-sans text-xs font-semibold text-brand-steel">
                    <th className="p-4 sm:p-5">Category Name</th>
                    <th className="p-4 sm:p-5">URL Slug</th>
                    <th className="p-4 sm:p-5">Products Count</th>
                    <th className="p-4 sm:p-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-line text-sm">
                  {categories.map((category) => (
                    <tr
                      key={category.id}
                      className="hover:bg-brand-surface/50 transition-colors"
                    >
                      <td className="p-4 sm:p-5 font-display font-bold text-brand-navy [overflow-wrap:anywhere]">
                        {category.name}
                      </td>
                      <td className="p-4 sm:p-5 font-mono text-xs text-brand-muted">
                        /categories/{category.slug}
                      </td>
                      <td className="p-4 sm:p-5 font-mono tabular text-xs text-brand-navy">
                        {category._count.products} products
                      </td>
                      <td className="p-4 sm:p-5">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/categories/${category.id}`}
                            aria-label={`Edit ${category.name}`}
                            title={`Edit ${category.name}`}
                            className="btn-press h-10 w-10 rounded-md border border-brand-line hover:border-brand-navy bg-white text-brand-navy inline-flex items-center justify-center"
                          >
                            <Edit size={16} />
                          </Link>
                          <ConfirmDeleteButton
                            itemName={category.name}
                            deleteAction={deleteCategory.bind(null, category.id)}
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
