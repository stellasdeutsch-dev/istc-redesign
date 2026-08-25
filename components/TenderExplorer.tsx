"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Tender } from "@/lib/types";
import { daysUntil, deadlineLabel, formatDate } from "@/lib/format";
import { ActiveFilters, FilterBar, ResultCount, SearchField, SelectField } from "./FilterControls";
import { EmptyState, StatusTag } from "./ui";

/**
 * v1 signalled a near deadline with orange text alone. Here every row carries a
 * worded deadline ("Closes in 6 days"), so urgency survives greyscale printing,
 * colour-blindness and screen readers.
 */
export default function TenderExplorer({ tenders, today }: { tenders: Tender[]; today: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("open");
  const [country, setCountry] = useState("");

  const now = new Date(`${today}T00:00:00Z`);
  const countries = useMemo(
    () => Array.from(new Set(tenders.map((tender) => tender.country))).sort(),
    [tenders],
  );

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tenders
      .filter((tender) => {
        if (category && tender.category !== category) return false;
        if (status && tender.status !== status) return false;
        if (country && tender.country !== country) return false;
        if (!needle) return true;
        return `${tender.title} ${tender.reference} ${tender.location}`.toLowerCase().includes(needle);
      })
      .sort((a, b) => a.deadline.localeCompare(b.deadline));
  }, [tenders, query, category, status, country]);

  const activeFilters = [
    query.trim() ? { key: "query", label: `“${query.trim()}”` } : null,
    category ? { key: "category", label: category } : null,
    status ? { key: "status", label: status === "open" ? "Open" : "Closed" } : null,
    country ? { key: "country", label: country } : null,
  ].filter(Boolean) as { key: string; label: string }[];

  function clearFilter(key: string) {
    if (key === "query") setQuery("");
    if (key === "category") setCategory("");
    if (key === "status") setStatus("");
    if (key === "country") setCountry("");
  }

  return (
    <div className="grid gap-6">
      <FilterBar>
        <SearchField
          value={query}
          onChange={setQuery}
          label="Search tenders"
          placeholder="Search by title or reference number"
        />
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <SelectField
              label="Type"
              value={category}
              onChange={setCategory}
              allLabel="All types"
              options={[
                { value: "Goods", label: "Goods" },
                { value: "Services", label: "Services" },
                { value: "Consultancy", label: "Consultancy" },
              ]}
            />
            <SelectField
              label="Status"
              value={status}
              onChange={setStatus}
              allLabel="All statuses"
              options={[
                { value: "open", label: "Open" },
                { value: "closed", label: "Closed" },
              ]}
            />
            <SelectField
              label="Country"
              value={country}
              onChange={setCountry}
              allLabel="All countries"
              options={countries.map((item) => ({ value: item, label: item }))}
            />
          </div>
        </div>
        <ActiveFilters
          filters={activeFilters}
          onClear={clearFilter}
          onClearAll={() => {
            setQuery("");
            setCategory("");
            setStatus("");
            setCountry("");
          }}
        />
      </FilterBar>

      <ResultCount count={results.length} noun="tender" />

      {results.length === 0 ? (
        <EmptyState
          title="No tenders match those filters"
          hint="Closed tenders are hidden by default — switch Status to “All statuses” to include them."
        />
      ) : (
        <>
          {/* Table on wide screens, stacked cards on small ones. */}
          <div className="hidden overflow-x-auto rounded-xl border border-border md:block">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <caption className="sr-only">Open and closed ISTC tenders</caption>
              <thead>
                <tr className="bg-surface-muted text-[11.5px] uppercase tracking-[0.06em] text-muted">
                  <th scope="col" className="px-4 py-3 font-semibold">Tender</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Type</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Location</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Published</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Deadline</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody data-results="" key={`${query}|${category}|${status}|${country}`} className="text-sm">
                {results.map((tender) => {
                  const remaining = daysUntil(tender.deadline, now);
                  const urgent = tender.status === "open" && remaining >= 0 && remaining <= 14;
                  return (
                    <tr key={tender.slug} className="border-t border-border align-top">
                      <th scope="row" className="px-4 py-4 font-normal">
                        <Link
                          href={`/opportunities/tenders/${tender.slug}`}
                          className="font-medium text-brand-strong hover:underline"
                        >
                          {tender.title}
                        </Link>
                        <span className="mt-1 block text-[12px] text-muted tabular">{tender.reference}</span>
                      </th>
                      <td className="px-4 py-4 text-muted">{tender.category}</td>
                      <td className="px-4 py-4 text-muted">{tender.location}</td>
                      <td className="px-4 py-4 text-muted tabular">{formatDate(tender.publishedOn)}</td>
                      <td className="px-4 py-4">
                        <span className="block tabular">{formatDate(tender.deadline)}</span>
                        {/* Second line only when it adds something the date does not. */}
                        {urgent || remaining < 0 ? (
                          <span
                            className={`mt-1 block text-[12px] ${
                              urgent ? "font-medium text-accent-strong" : "text-muted"
                            }`}
                          >
                            {deadlineLabel(tender.deadline, now)}
                          </span>
                        ) : null}
                      </td>
                      <td className="px-4 py-4">
                        <StatusTag status={tender.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <ul
            data-results=""
            key={`${query}|${category}|${status}|${country}`}
            className="grid gap-4 md:hidden"
          >
            {results.map((tender) => {
              const remaining = daysUntil(tender.deadline, now);
              const urgent = tender.status === "open" && remaining >= 0 && remaining <= 14;
              return (
                <li key={tender.slug} className="rounded-xl border border-border bg-surface p-4">
                  <div className="flex items-center justify-between gap-3">
                    <StatusTag status={tender.status} />
                    <span className="text-[12px] text-muted tabular">{tender.reference}</span>
                  </div>
                  <h3 className="mt-2 text-[15px] font-semibold leading-snug">
                    <Link href={`/opportunities/tenders/${tender.slug}`} className="hover:text-brand-strong">
                      {tender.title}
                    </Link>
                  </h3>
                  <dl className="mt-3 grid gap-1.5 text-[13px]">
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Type</dt>
                      <dd>{tender.category}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Location</dt>
                      <dd>{tender.location}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Deadline</dt>
                      <dd className={urgent ? "font-medium text-accent-strong" : ""}>
                        {deadlineLabel(tender.deadline, now)}
                      </dd>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
