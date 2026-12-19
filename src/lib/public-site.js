// Presentation helpers for the public website.
// All wording shown to visitors comes from the knowledge base; nothing here is content.

// Reading order for the public services list (titles as written in the knowledge base).
export const SERVICE_ORDER = [
  "Standard cleaning",
  "Deep cleaning",
  "Move-in and move-out cleaning",
  "Routine maintenance cleaning",
  "Commercial cleaning",
  "Organization and decluttering",
];

// Restates the knowledge base's pricing entry: prices are quoted per home.
export const PRICING_LINE = "Pricing is a free quote per home.";

export function sortServices(services = []) {
  return [...services].sort((a, b) => {
    const aIndex = SERVICE_ORDER.indexOf(a.title);
    const bIndex = SERVICE_ORDER.indexOf(b.title);
    return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex);
  });
}

export function findEntry(entries = [], titlePart) {
  const needle = titlePart.toLowerCase();
  return entries.find((entry) => entry.title?.toLowerCase().includes(needle)) ?? null;
}