import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/product-card";
import { getProduct, listSets, listSingles } from "@/lib/catalog";
import { cedis } from "@/lib/format";

export const Route = createFileRoute("/packages")({
  head: () => ({ meta: [{ title: "Packages · Vickie's Glam" }] }),
  component: PackagesPage,
});

function PackagesPage() {
  const set = getProduct("vickies-set");
  const pieces = (set?.includes ?? []).map((slug) => getProduct(slug)).filter((item) => item != null);
  const alone = pieces.reduce((sum, item) => sum + item.price, 0);

  return (
    <main id="main" className="mx-auto max-w-6xl px-5 py-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Package price list</p>
      <h1 className="mt-1 font-display text-5xl">Sets</h1>
      <p className="mt-3 max-w-lg text-muted">
        Packages are optional. Every gloss, liner, clip, band and cream still has its own page.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {listSets().map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
      <section className="mt-10 rounded-3xl bg-surface p-5 ring-1 ring-line sm:p-8">
        <h2 className="font-display text-4xl">Vickie's set, piece by piece</h2>
        <p className="mt-2 max-w-xl text-muted">
          Bought alone these five are {cedis(alone)}. The set is {cedis(set?.price ?? 100)} — the same pieces, packed as one.
        </p>
        <ul className="mt-5 divide-y divide-line">
          {pieces.map((item) => (
            <li key={item.slug} className="flex items-center justify-between gap-3 py-3">
              <Link to="/p/$slug" params={{ slug: item.slug }} className="font-semibold">
                {item.name}
              </Link>
              <span className="tabular-nums text-sm font-semibold">{cedis(item.price)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          Prefer to mix your own? Start from the{" "}
          <Link to="/shop" className="font-semibold text-primary">
            {listSingles().length} individual pieces
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
