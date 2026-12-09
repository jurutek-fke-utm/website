import { useEffect, useState } from "react";

// Hash routing: #about, #activities and so on. Works on GitHub Pages without
// server rewrites, and inside a published preview.
export const pages = [
  "home",
  "about",
  "activities",
  "resources",
  "gallery",
  "partners",
  "contact",
] as const;

export type Page = (typeof pages)[number] | "notfound";

function currentPage(): Page {
  const name = window.location.hash.replace("#", "") || "home";
  return (pages as readonly string[]).includes(name) ? (name as Page) : "notfound";
}

export function usePage(): Page {
  const [page, setPage] = useState<Page>(currentPage);

  useEffect(() => {
    const onChange = () => {
      setPage(currentPage());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return page;
}
