"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project, ThematicArea } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { ActiveFilters, FilterBar, ResultCount, SearchField, SelectField } from "./FilterControls";
import ProjectVisual from "./ProjectVisual";
import { ArrowIcon, Card, EmptyState, StatusTag, Tag } from "./ui";

type Props = {
  projects: Project[];
  areas: ThematicArea[];
  basePath: string;
};

const sortOptions = [
  { value: "recent", label: "Recently updated" },
  { value: "ending", label: "Ending soonest" },
  { value: "az", label: "Title A–Z" },
];

/**
 * In v1 the filter row was decorative: five dropdowns, no result count, and the
 * same three records repeated six times. Here the controls actually narrow the
 * set, the active filters are visible as removable chips, and the result count
 * is announced to screen readers.
 */
export default function ProjectExplorer({ projects, areas, basePath }: Props) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("recent");

  const countries = useMemo(
    () => Array.from(new Set(projects.flatMap((project) => project.countries))).sort(),
    [projects],
  );

  const areaLabel = (slug: string) => areas.find((item) => item.slug === slug)?.title ?? slug;

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = projects.filter((project) => {
      if (area && !project.thematicAreas.includes(area)) return false;
      if (country && !project.countries.includes(country)) return false;
      if (status && project.status !== status) return false;
      if (!needle) return true;
      return [project.title, project.summary, project.code, ...project.countries]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });

    return [...filtered].sort((a, b) => {
      if (sort === "az") return a.title.localeCompare(b.title);
      if (sort === "ending") return a.endDate.localeCompare(b.endDate);
      return b.updatedOn.localeCompare(a.updatedOn);
    });
  }, [projects, query, area, country, status, sort]);

  const activeFilters = [
    query.trim() ? { key: "query", label: `“${query.trim()}”` } : null,
    area ? { key: "area", label: areaLabel(area) } : null,
    country ? { key: "country", label: country } : null,
    status ? { key: "status", label: status === "open" ? "Open" : "Closed" } : null,
  ].filter(Boolean) as { key: string; label: string }[];

  function clearFilter(key: string) {
    if (key === "query") setQuery("");
    if (key === "area") setArea("");
    if (key === "country") setCountry("");
    if (key === "status") setStatus("");
  }

  function clearAll() {
    setQuery("");
    setArea("");
    setCountry("");
    setStatus("");
  }

  return (
    <div className="grid gap-6">
      <FilterBar>
        <SearchField
          value={query}
          onChange={setQuery}
          label="Search projects"
          placeholder="Search by title, project number or country"
        />
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <SelectField
              label="Thematic area"
              value={area}
              onChange={setArea}
              allLabel="All areas"
              options={areas.map((item) => ({ value: item.slug, label: item.title }))}
            />
            <SelectField
              label="Country"
              value={country}
              onChange={setCountry}
              allLabel="All countries"
              options={countries.map((item) => ({ value: item, label: item }))}
            />
            <SelectField
              label="Status"
              value={status}
              onChange={setStatus}
              allLabel="Any status"
              options={[
                { value: "open", label: "Open" },
                { value: "closed", label: "Closed" },
              ]}
            />
            <SelectField
              label="Sort"
              value={sort}
              onChange={setSort}
              allLabel="Recently updated"
              options={sortOptions}
            />
          </div>
        </div>
        <ActiveFilters filters={activeFilters} onClear={clearFilter} onClearAll={clearAll} />
      </FilterBar>

      <ResultCount count={results.length} noun="project" />

      {results.length === 0 ? (
        <EmptyState
          title="No projects match those filters"
          hint="Try removing a filter, or search for a project number such as GE-2506."
        />
      ) : (
        <ul
          data-results=""
          key={`${query}|${area}|${country}|${status}|${sort}`}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {results.map((project) => (
            <li key={project.slug}>
              <Card interactive className="group flex h-full flex-col overflow-hidden">
                <ProjectVisual
                  code={project.code}
                  area={areas.find((item) => item.slug === project.thematicAreas[0])}
                />
                <div className="flex flex-1 flex-col p-5">
                  <StatusTag status={project.status} />

                  <h3 className="mt-3 text-[17px] font-semibold leading-snug">
                    <Link
                      href={`${basePath}/${project.slug}`}
                      className="after:absolute after:inset-0 hover:text-brand-strong"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.thematicAreas.map((slug) => (
                      <li key={slug}>
                        <Tag tone="brand">{areaLabel(slug)}</Tag>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-4 grid gap-1.5 border-t border-border pt-4 text-[13px]">
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Countries</dt>
                      <dd className="text-right">{project.countries.join(", ")}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Runs until</dt>
                      <dd className="tabular">{formatDate(project.endDate)}</dd>
                    </div>
                  </dl>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-strong">
                    Project details <ArrowIcon />
                  </span>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
