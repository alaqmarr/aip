"use client";

import React, { useEffect, useState, useTransition } from "react";
import { Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import InlineLoader from "@/components/ui/InlineLoader";

interface ConfirmDeleteButtonProps {
  itemName: string;
  deleteAction: () => Promise<{ error?: string } | void>;
}

export default function ConfirmDeleteButton({
  itemName,
  deleteAction,
}: ConfirmDeleteButtonProps) {
  const [armed, setArmed] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!armed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setArmed(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [armed]);

  const handleConfirm = () => {
    startTransition(async () => {
      const res = await deleteAction();
      if (res && typeof res === "object" && "error" in res && res.error) {
        toast.error(res.error);
        setArmed(false);
      } else {
        toast.success(`Removed "${itemName}"`);
        setArmed(false);
      }
    });
  };

  if (armed) {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleConfirm}
          disabled={isPending}
          aria-label={`Confirm delete ${itemName}`}
          className="btn-press h-10 px-3 rounded-md bg-red-600 hover:bg-red-700 text-white font-display text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-70"
        >
          {isPending ? (
            <InlineLoader size="xs" tone="light" label="Deleting..." />
          ) : (
            <span>Confirm</span>
          )}
        </button>
        <button
          type="button"
          onClick={() => setArmed(false)}
          disabled={isPending}
          aria-label={`Cancel delete ${itemName}`}
          className="btn-press h-10 w-10 rounded-md border border-brand-line bg-white hover:bg-brand-surface text-brand-navy inline-flex items-center justify-center"
        >
          <X size={15} />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setArmed(true)}
      aria-label={`Delete ${itemName}`}
      title={`Delete ${itemName}`}
      className="btn-press h-10 w-10 rounded-md border border-brand-line hover:border-red-500 bg-white text-brand-muted hover:text-red-600 inline-flex items-center justify-center"
    >
      <Trash2 size={16} />
    </button>
  );
}
