"use client";

import { useId, useMemo } from "react";
import { cn } from "@/lib/utils";

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  className,
  size = "md",
  ariaLabel = "Quantity",
}) {
  const inputId = useId();
  const v = useMemo(() => {
    const n = Number(value);
    if (Number.isNaN(n)) return min;
    return Math.max(min, Math.min(max, n));
  }, [value, min, max]);

  const sizes = {
    sm: { wrap: "h-9", btn: "h-9 w-9", input: "h-9 w-12 text-sm" },
    md: { wrap: "h-10", btn: "h-10 w-10", input: "h-10 w-14 text-sm" },
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950",
        sizes[size]?.wrap,
        className
      )}
    >
      <button
        type="button"
        className={cn(
          "grid place-items-center rounded-l-lg text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900",
          sizes[size]?.btn
        )}
        onClick={() => onChange?.(Math.max(min, v - 1))}
        aria-label="Decrease quantity"
      >
        −
      </button>

      <label htmlFor={inputId} className="sr-only">
        {ariaLabel}
      </label>
      <input
        id={inputId}
        inputMode="numeric"
        className={cn(
          "w-14 border-x border-zinc-200 bg-transparent text-center text-zinc-900 outline-none dark:border-zinc-800 dark:text-zinc-100",
          sizes[size]?.input
        )}
        value={v}
        onChange={(e) => {
          const n = Number(e.target.value);
          if (Number.isNaN(n)) return;
          onChange?.(Math.max(min, Math.min(max, n)));
        }}
        aria-label={ariaLabel}
      />

      <button
        type="button"
        className={cn(
          "grid place-items-center rounded-r-lg text-zinc-700 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-zinc-900",
          sizes[size]?.btn
        )}
        onClick={() => onChange?.(Math.min(max, v + 1))}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

