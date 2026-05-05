import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { InsuranceProduct } from "@prisma/client";
import { Badge } from "@/components/ui/badge";

type ProductCardProps = {
  product: Pick<InsuranceProduct, "slug" | "title" | "excerpt" | "startingPrice"> & {
    isFeatured?: boolean;
    href?: string;
  };
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="card-base flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-foreground">{product.title}</h3>
          <p className="mt-3 text-sm leading-7 text-muted">{product.excerpt}</p>
        </div>
        {product.isFeatured ? <Badge tone="success">แนะนำ</Badge> : null}
      </div>
      <div className="mt-5 rounded-2xl bg-primary-soft px-4 py-3 text-sm font-semibold text-primary-strong">
        {product.startingPrice}
      </div>
      <div className="mt-auto pt-6">
        <Link
          href={product.href ?? `/${product.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-strong"
        >
          ดูรายละเอียด
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
