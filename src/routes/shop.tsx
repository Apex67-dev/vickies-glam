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
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Categories">
          {filters.map((item) => {
            const selected = active === item.id;
            return (
              <Link
                key={item.id}
                to="/shop"
                search={{
                  cat: item.id === "all" ? undefined : item.id,
                  sort: sort === "featured" ? undefined : sort,
                }}
                aria-current={selected ? "page" : undefined}
                className={
                  selected
                    ? "inline-flex h-11 shrink-0 items-center rounded-full bg-ink px-4 text-sm font-semibold text-paper"
                    : "inline-flex h-11 shrink-0 items-center rounded-full bg-surface px-4 text-sm font-semibold text-ink ring-1 ring-line"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <span className="sr-only">Sort</span>
          <select
            className="h-11 rounded-full bg-surface px-4 text-sm font-semibold text-ink ring-1 ring-line"
            value={sort}
            aria-label="Sort"
            onChange={(event) => {
              const next = event.target.value;
              if (!isSort(next)) return;
              void navigate({
                to: "/shop",
                search: {
                  cat,
                  sort: next === "featured" ? undefined : next,
                },
              });
            }}
          >
            <option value="featured">Featured</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        </label>
      </div>
      <p className="mt-4 text-sm text-muted">
        {items.length} {items.length === 1 ? "piece" : "pieces"}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {items.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </main>
  );
}
