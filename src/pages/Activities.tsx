import { useMemo, useState } from "react";
import { ActivityCard } from "../components/ActivityCard";
import { PageHeader, SectionLabel } from "../components/PageHeader";
import { PixelPanel } from "../components/pixels";
import { activities } from "../data/activities";
import { formatDate } from "../lib/format";
import { categories, filterAndSort, type CategoryFilter } from "../lib/activities";
import type { SortKey } from "../types";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "az", label: "Name A–Z" },
  { value: "za", label: "Name Z–A" },
];

export function Activities() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("newest");

  const list = useMemo(() => filterAndSort(activities, { category, query, sort }), [category, query, sort]);
  const [featured, ...rest] = list;

  const reset = () => {
    setCategory("All");
    setQuery("");
    setSort("newest");
  };

  return (
    <>
      <PageHeader label="Activity archive" title="Activities">
        <p>Workshops, talks, visits and competitions. Filter by category or search by name.</p>
      </PageHeader>

      <section className="wrap section">
        <div className="filters reveal" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button key={c} type="button" className="pill" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="toolbar reveal">
          <label>
            Search
            <input
              type="search"
              placeholder="Activity, description or speaker"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label>
            Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {!featured ? (
          <div className="empty-state reveal">
            <p className="muted">No activities match that category and search. Try another term.</p>
            <button type="button" className="btn btn-outline btn-sm" onClick={reset}>
              Reset filters
            </button>
          </div>
        ) : (
          <>
            <SectionLabel index={1} total={2} label="Latest" />
            <article className="feature reveal">
              <div>
                <div className="card-top">
                  <span className="tag-row">
                    <span className="tag">{featured.category}</span>
                    {featured.demo && <span className="tag tag-demo">Sample</span>}
                  </span>
                  <span className="mono-label">{formatDate(featured.date)}</span>
                </div>
                <h2>{featured.title}</h2>
                <p>{featured.recap}</p>
              </div>
              <div className="feature-art" aria-hidden="true">
                <PixelPanel label={`${featured.category} · ${formatDate(featured.date)}`} seed={featured.title.length} />
              </div>
            </article>

            {rest.length > 0 && (
              <>
                <SectionLabel index={2} total={2} label="All activities" />
                <div className="activity-list">
                  {rest.map((a) => (
                    <ActivityCard key={a.id} activity={a} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </section>
    </>
  );
}
