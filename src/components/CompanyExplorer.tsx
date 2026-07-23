"use client";

import { useMemo, useState } from "react";
import type { Company } from "@/lib/companies";
import CompanyCard from "@/components/CompanyCard";

type SortKey = "name" | "healthScore" | "revenueCr";

export default function CompanyExplorer({
  companies,
  sectors,
}: {
  companies: Company[];
  sectors: string[];
}) {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState<string>("All");
  const [sortKey, setSortKey] = useState<SortKey>("healthScore");

  const filtered = useMemo(() => {
    let list = companies;

    if (sector !== "All") {
      list = list.filter((c) => c.sector === sector);
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.sector.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q)
      );
    }

    return [...list].sort((a, b) => {
      if (sortKey === "name") return a.name.localeCompare(b.name);
      return b[sortKey] - a[sortKey];
    });
  }, [companies, query, sector, sortKey]);

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by company, sector, or city…"
            className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-muted2 shadow-[0_1px_3px_rgba(16,36,26,0.06)] focus:outline-none focus:border-[#16a34a80] transition-colors"
          />
        </div>

        <select
          value={sector}
          onChange={(e) => setSector(e.target.value)}
          className="bg-surface border border-border rounded-xl px-4 py-3 text-sm text-text shadow-[0_1px_3px_rgba(16,36,26,0.06)] focus:outline-none focus:border-[#16a34a80] transition-colors"
        >
          <option value="All">All sectors</option>
          {sectors.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value as SortKey)}
          className="bg-surface border border-border rounded-xl px-4 py-3 text-sm text-text shadow-[0_1px_3px_rgba(16,36,26,0.06)] focus:outline-none focus:border-[#16a34a80] transition-colors"
        >
          <option value="healthScore">Sort: Health score</option>
          <option value="revenueCr">Sort: Revenue</option>
          <option value="name">Sort: Name (A–Z)</option>
        </select>
      </div>

      <div className="font-mono text-[11px] font-semibold tracking-wide uppercase text-muted mb-4">
        {filtered.length} {filtered.length === 1 ? "company" : "companies"}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-border2 rounded-xl">
          <p className="text-muted text-sm">
            No companies match &ldquo;{query}&rdquo;. Try a different search or sector.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((c) => (
            <CompanyCard key={c.slug} company={c} />
          ))}
        </div>
      )}
    </div>
  );
}
