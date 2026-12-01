"use client";

import { useId, type ReactNode } from "react";
import { SearchIcon } from "./ui";

export function SearchField({
  value,
  onChange,
  label,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
}) {
  const id = useId();

  return (
    <div className="relative flex-1">
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-lg border border-border bg-surface pl-10 pr-4 text-sm text-text placeholder:text-muted focus:border-brand focus:outline-none"
      />
    </div>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  allLabel,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  allLabel: string;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-muted">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-text focus:border-brand focus:outline-none"
      >
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ActiveFilters({
  filters,
  onClear,
  onClearAll,
}: {
  filters: { key: string; label: string }[];
  onClear: (key: string) => void;
  onClearAll: () => void;
}) {
  if (filters.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[12.5px] text-muted">Filtering by</span>
      {filters.map((filter) => (
        <button
          key={filter.key}
          type="button"
          onClick={() => onClear(filter.key)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3 py-1 text-[12.5px] transition hover:border-accent hover:text-accent-strong"
        >
          {filter.label}
          <span aria-hidden>×</span>
          <span className="sr-only">Remove filter</span>
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="text-[12.5px] text-brand-strong underline underline-offset-2"
      >
        Clear all
      </button>
    </div>
  );
}

export function ResultCount({ count, noun }: { count: number; noun: string }) {
  return (
    <p aria-live="polite" className="text-[13px] text-muted">
      <span className="font-medium text-text tabular">{count}</span>{" "}
      {count === 1 ? noun : `${noun}s`}
    </p>
  );
}

export function FilterBar({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}
