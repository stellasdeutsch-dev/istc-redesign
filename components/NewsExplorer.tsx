"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { NewsArticle, ThematicArea } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { ActiveFilters, FilterBar, ResultCount, SearchField, SelectField } from "./FilterControls";
import { ArrowIcon, Card, EmptyState, Tag } from "./ui";

export default function NewsExplorer({
  articles,
  areas,
  mediaUrls,
}: {
  articles: NewsArticle[];
  areas: ThematicArea[];
  mediaUrls: Record<string, string>;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [area, setArea] = useState("");
  const [year, setYear] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(articles.map((article) => article.category))).sort(),
    [articles],
  );
  const years = useMemo(
    () =>
      Array.from(new Set(articles.map((article) => article.publishedOn.slice(0, 4)))).sort(
        (a, b) => b.localeCompare(a),
      ),
    [articles],
  );

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return articles
      .filter((article) => {
        if (category && article.category !== category) return false;
        if (area && !article.thematicAreas.includes(area)) return false;
        if (year && !article.publishedOn.startsWith(year)) return false;
        if (!needle) return true;
        return `${article.title} ${article.standfirst} ${article.countries.join(" ")}`
          .toLowerCase()
          .includes(needle);
      })
      .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
  }, [articles, query, category, area, year]);

  const activeFilters = [
    query.trim() ? { key: "query", label: `“${query.trim()}”` } : null,
    category ? { key: "category", label: category } : null,
    area ? { key: "area", label: areas.find((item) => item.slug === area)?.title ?? area } : null,
    year ? { key: "year", label: year } : null,
  ].filter(Boolean) as { key: string; label: string }[];

  function clearFilter(key: string) {
    if (key === "query") setQuery("");
    if (key === "category") setCategory("");
    if (key === "area") setArea("");
    if (key === "year") setYear("");
  }

  const [lead, ...rest] = results;

  return (
    <div className="grid gap-6">
      <FilterBar>
        <SearchField
          value={query}
          onChange={setQuery}
          label="Search news"
          placeholder="Search news, events and publications"
        />
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <SelectField
              label="Type"
              value={category}
              onChange={setCategory}
              allLabel="All types"
              options={categories.map((item) => ({ value: item, label: item }))}
            />
            <SelectField
              label="Thematic area"
              value={area}
              onChange={setArea}
              allLabel="All areas"
              options={areas.map((item) => ({ value: item.slug, label: item.title }))}
            />
            <SelectField
              label="Year"
              value={year}
              onChange={setYear}
              allLabel="All years"
              options={years.map((item) => ({ value: item, label: item }))}
            />
          </div>
        </div>
        <ActiveFilters
          filters={activeFilters}
          onClear={clearFilter}
          onClearAll={() => {
            setQuery("");
            setCategory("");
            setArea("");
            setYear("");
          }}
        />
      </FilterBar>

      <ResultCount count={results.length} noun="item" />

      {results.length === 0 ? (
        <EmptyState title="Nothing matches those filters" hint="Try a broader year or clear the search term." />
      ) : (
        <div data-results="" key={`${query}|${category}|${area}|${year}`} className="grid gap-6">
          {/* The newest item gets a wider card so the page has a clear entry point. */}
          <Card interactive className="group grid overflow-hidden md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
            <img src={mediaUrls[lead.slug]} alt="" aria-hidden className="h-56 w-full object-cover md:h-full" />
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Tag tone="accent">{lead.category}</Tag>
                <span className="text-[12.5px] text-muted tabular">{formatDate(lead.publishedOn)}</span>
              </div>
              <h3 className="mt-3 text-[22px] font-semibold leading-snug">
                <Link href={`/news/${lead.slug}`} className="after:absolute after:inset-0 hover:text-brand-strong">
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{lead.standfirst}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-strong">
                {lead.format === "watch" ? "Watch" : "Read the story"} <ArrowIcon />
              </span>
            </div>
          </Card>

          {rest.length > 0 ? (
            <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {rest.map((article) => (
                <li key={article.slug}>
                  <Card interactive className="group flex h-full flex-col overflow-hidden">
                    <img
                      src={mediaUrls[article.slug]}
                      alt=""
                      aria-hidden
                      className="h-[132px] w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Tag>{article.category}</Tag>
                        <span className="text-[12px] text-muted tabular">
                          {formatDate(article.publishedOn)}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-[16px] font-semibold leading-snug">
                        <Link
                          href={`/news/${article.slug}`}
                          className="after:absolute after:inset-0 hover:text-brand-strong"
                        >
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-muted">
                        {article.standfirst}
                      </p>
                      <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-strong">
                        {article.format === "watch" ? "Watch" : "Read"} <ArrowIcon />
                      </span>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      )}
    </div>
  );
}
