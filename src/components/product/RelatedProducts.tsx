import type { CatalogItem } from "@/types/product";
import { ProductCard } from "@/components/product/Card";

export function RelatedProducts({ items }: { items: CatalogItem[] }) {
  if (items.length === 0) return null;

  return (
    <section className="section-y border-t border-border">
      <div className="container-page">
        <h2 className="titulo-2 mb-8">También te puede interesar</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
