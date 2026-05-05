const carProductSlugs = [
  "type-1",
  "type-2-plus",
  "type-3-plus",
  "type-3",
  "ev",
  "motorcycle",
  "van",
  "taxi",
  "truck",
];

export function buildProductHref(slug: string, categorySlug?: string | null) {
  return categorySlug === "car-insurance" || carProductSlugs.includes(slug)
    ? `/car-insurance/${slug}`
    : `/${slug}`;
}

export function isCarProductSlug(slug: string) {
  return carProductSlugs.includes(slug);
}
