import type { Activity, Category, SortKey } from "../types";

export const categories = ["All", "Career", "Industry", "Technical", "Academic"] as const;
export type CategoryFilter = (typeof categories)[number];

export interface ArchiveQuery {
  category: CategoryFilter;
  query: string;
  sort: SortKey;
}

// Filters, searches and sorts activities. Pure function, so it's easy to test.
export function filterAndSort(items: Activity[], opts: ArchiveQuery): Activity[] {
  const q = opts.query.trim().toLowerCase();

  const matches = items.filter((a) => {
    const inCategory = opts.category === "All" || a.category === (opts.category as Category);
    if (!inCategory) return false;
    if (q === "") return true;
    const haystack = [a.title, a.recap, ...a.speakers.map((s) => s.name)].join(" ").toLowerCase();
    return haystack.includes(q);
  });

  const byDate = (x: Activity, y: Activity) => x.date.localeCompare(y.date);
  const byName = (x: Activity, y: Activity) => x.title.localeCompare(y.title);

  switch (opts.sort) {
    case "newest":
      return matches.sort((x, y) => byDate(y, x));
    case "oldest":
      return matches.sort(byDate);
    case "az":
      return matches.sort(byName);
    case "za":
      return matches.sort((x, y) => byName(y, x));
  }
}
