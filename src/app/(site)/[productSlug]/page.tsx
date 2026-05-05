import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/shared/product-detail";
import { getProductBySlug, getProductContent, getPublishedProducts } from "@/lib/queries";
import { isCarProductSlug } from "@/lib/product-routes";

const supportedTopLevelProductSlugs = [
  "compulsory-insurance",
  "road-tax-renewal",
  "health-insurance",
  "accident-insurance",
  "home-insurance",
  "travel-insurance",
  "life-insurance",
];

export default async function TopLevelProductPage({
  params,
}: {
  params: Promise<{ productSlug: string }>;
}) {
  const { productSlug } = await params;

  if (!supportedTopLevelProductSlugs.includes(productSlug) || isCarProductSlug(productSlug)) {
    notFound();
  }

  const [product, products] = await Promise.all([
    getProductBySlug(productSlug),
    getPublishedProducts(),
  ]);

  if (!product || !getProductContent(productSlug)) {
    notFound();
  }

  const relatedProducts = products.filter((item: any) =>
    getProductContent(productSlug)?.relatedSlugs.includes(item.slug)
  );

  return <ProductDetail product={product} relatedProducts={relatedProducts} />;
}
