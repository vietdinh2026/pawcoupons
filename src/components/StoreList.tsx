"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import StoreLogo from "@/components/StoreLogo";
import type { Store } from "@/lib/types";

/**
 * Store list with a search box, mirroring the homepage CouponBoard search.
 * Rendered by the server page src/app/stores/page.tsx, which keeps fetching
 * the stores from Supabase and passes them in as `stores`.
 */
export default function StoreList({ stores }: { stores: Store[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return stores;
    return stores.filter((s) =>
      [s.name, s.description ?? "", s.website_url ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [stores, query]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search stores… (try “Chewy”)"
        className="mt-6 w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
      />

      {query.trim() && (
        <p className="mt-3 text-sm text-slate-500">
          Showing {filtered.length} of {stores.length} stores
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border bg-white p-10 text-center">
          <p className="font-semibold">No stores match “{query.trim()}”</p>
          <p className="mt-1 text-sm text-slate-500">
            Try a different search term.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <Link
              key={s.id}
              href={`/stores/${s.slug}`}
              className="rounded-2xl border bg-white p-5 transition hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <StoreLogo name={s.name} websiteUrl={s.website_url} />
                <h2 className="text-lg font-bold">{s.name}</h2>
              </div>
              {s.description && (
                <p className="mt-3 line-clamp-3 text-sm text-slate-600">
                  {s.description}
                </p>
              )}
              {s.website_url && (
                <p className="mt-2 text-xs text-slate-400">
                  {s.website_url.replace(/^https?:\/\//, "")}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
