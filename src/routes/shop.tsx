import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ProductCard } from "@/components/product-card";
import {
  categories,
  categoryLabel,
  filterProducts,
  isCategory,
  isSort,
  type Category,
  type SortId,
} from "@/lib/catalog";

type ShopSearch = {
  cat?: Category;
  sort?: SortId;
};

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const next: ShopSearch = {};
    if (isCategory(search.cat)) next.cat = search.cat;
    if (isSort(search.sort) && search.sort !== "featured") next.sort = search.sort;
    return next;
  },
  head: ({ match }) => {
    const cat = match.search.cat;
    const name = cat ? categoryLabel(cat) : "Shop";
    return { meta: [{ title: `${name} · Vickie's Glam` }] };
  },
  component: ShopPage,
});

const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  ...categories.map((item) => ({ id: item.id, label: item.label })),
];

function ShopPage() {
  const { cat, sort: sortParam } = Route.useSearch();
  const sort = sortParam ?? "featured";
  const active = cat ?? "all";
  const items = filterProducts(active, sort);
  const navigate = useNavigate();
  const current = categories.find((item) => item.id === cat);

  return (
    <main id="main" className="mx-auto max-w-6xl px-5 py-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Shop</p>
      <h1 className="mt-1 font-display text-5xl">{current ? current.label : "All pieces"}</h1>
      <p className="mt-3 max-w-lg text-muted">
        {current ? current.blurb : "Filter by category, or sort by price. Every piece still has its own page."}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {items.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </main>
  );
}
