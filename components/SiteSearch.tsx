"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState, Tag } from "./ui";
import { SearchField } from "./FilterControls";

export type SearchDoc = {
  type: string;
  title: string;
  summary: string;
  href: string;
  keywords: string;
};

/**
 * v1 had a search box in the header that went nowhere. This one searches the
 * whole content set client-side — enough for a site of this size, and it keeps
 * the static build with no search service to run.
 */
export default function SiteSearch({ docs }: { docs: SearchDoc[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string>("");

  const types = useMemo(() => Array.from(new Set(docs.map((doc) => doc.type))).sort(), [docs]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    return docs
      .filter((doc) => (type ? doc.type === type : true))
      .map((doc) => {
        const haystack = `${doc.title} ${doc.summary} ${doc.keywords}`.toLowerCase();
        if (!haystack.includes(needle)) return null;
        const score = doc.title.toLowerCase().includes(needle) ? 0 : 1;
        return { doc, score };
      })
      .filter(Boolean)
      .sort((a, b) => a!.score - b!.score)
      .map((entry) => entry!.doc);
  }, [docs, query, type]);

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchField
          value={query}
          onChange={setQuery}
          label="Search the site"
          placeholder="Search projects, tenders, news, vacancies…"
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setType("")}
            aria-pressed={type === ""}
            className={`rounded-full border px-3 py-1.5 text-[13px] transition ${
              type === "" ? "border-brand bg-brand-soft text-brand-strong" : "border-border text-muted hover:text-text"
            }`}
          >
            Everything
          </button>
          {types.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setType(item === type ? "" : item)}
              aria-pressed={type === item}
              className={`rounded-full border px-3 py-1.5 text-[13px] transition ${
                type === item
                  ? "border-brand bg-brand-soft text-brand-strong"
                  : "border-border text-muted hover:text-text"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {query.trim() === "" ? (
        <EmptyState
          title="Search across the whole site"
          hint="Try a project number such as GE-2506, a country, a thematic area, or a phrase like “water monitoring”."
        />
      ) : results.length === 0 ? (
        <EmptyState
          title={`Nothing found for “${query.trim()}”`}
          hint="Check the spelling, try a shorter phrase, or clear the type filter."
        />
      ) : (
        <>
          <p aria-live="polite" className="text-[13px] text-muted">
            <span className="font-medium text-text tabular">{results.length}</span>{" "}
            {results.length === 1 ? "result" : "results"} for “{query.trim()}”
          </p>
          <ul data-results="" key={`${query}|${type}`} className="grid gap-3">
            {results.map((doc) => (
              <li key={doc.href}>
                <Link
                  href={doc.href}
                  className="block rounded-xl border border-border bg-surface p-5 transition hover:border-border-strong hover:shadow-card"
                >
                  <Tag tone="brand">{doc.type}</Tag>
                  <h2 className="mt-2 text-[16px] font-semibold">{doc.title}</h2>
                  <p className="mt-1 line-clamp-2 text-[14px] leading-relaxed text-muted">{doc.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
