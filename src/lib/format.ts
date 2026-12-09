const formatter = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" });

// ISO dates in the data files are yyyy-mm-dd. Formatting them as "18 Oct 2026" keeps the
// mono date labels consistent on the home page and the archive.
export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  return Number.isNaN(date.getTime()) ? iso : formatter.format(date);
}
