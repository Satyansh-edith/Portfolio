"use server";

export async function getContributionDays() {
  const response = await fetch("https://github.com/users/Satyansh-edith/contributions", {
    next: { revalidate: 300 },
    headers: { Accept: "text/html", "Accept-Language": "en" },
  });
  if (!response.ok) throw new Error("GitHub calendar unavailable");
  const html = await response.text();
  const counts = new Map<string, number>();
  for (const match of html.matchAll(/<tool-tip\b([^>]*)>\s*(No|[\d,]+) contributions? on /gi)) {
    const id = match[1].match(/\bfor="([^"]+)"/)?.[1];
    if (id) counts.set(id, match[2].toLowerCase() === "no" ? 0 : Number(match[2].replaceAll(",", "")));
  }
  const days = [];
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = tag.match(/\bdata-date="([^"]+)"/)?.[1];
    const level = tag.match(/\bdata-level="([0-4])"/)?.[1];
    const id = tag.match(/\bid="([^"]+)"/)?.[1];
    const count = id ? counts.get(id) : undefined;
    if (!date || level === undefined || count === undefined) throw new Error("Incomplete GitHub calendar");
    days.push({ date, count, level: Number(level) });
  }
  if (!days.length) throw new Error("Empty GitHub calendar");
  return days;
}
