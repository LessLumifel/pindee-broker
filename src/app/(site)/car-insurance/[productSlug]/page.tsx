import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/shared/product-detail";
import { getProductBySlug, getProductContent, getPublishedProducts } from "@/lib/queries";
import { isCarProductSlug } from "@/lib/product-routes";

export default async function CarInsuranceProductPage({
  params,
}: {
  params: Promise<{ productSlug: string }>;
}) {
  const { productSlug } = await params;

  if (!isCarProductSlug(productSlug)) {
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
