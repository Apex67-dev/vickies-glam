import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { categoryLabel, formatProductPrice, type Product } from "@/lib/catalog";
import { cedis } from "@/lib/format";
import { useShopStore } from "@/lib/shop-store";
import { btnSmall } from "@/components/ui";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useShopStore((state) => state.addItem);
  const variants = product.variants ?? [];
  const [variantId, setVariantId] = useState(variants[0]?.id ?? "");
  const [added, setAdded] = useState(false);
  const variant = variants.find((item) => item.id === variantId) ?? variants[0];
  const price = variant?.price ?? product.price;
  const swatched = variants.length > 0 && variants.every((item) => item.swatch);

  function add() {
    addItem({
      key: `${product.slug}::${variant?.id ?? "default"}`,
      slug: product.slug,
      name: product.name,
      variantId: variant?.id ?? "",
      variantName: variant?.name ?? "",
      unitPrice: price,
      qty: 1,
      image: product.image,
      note: "",
    });
    toast.success(variant ? `${product.name} · ${variant.name} added` : `${product.name} added`);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-surface shadow-[0_1px_0_rgba(36,16,24,0.04)] ring-1 ring-line">
      <Link to="/p/$slug" params={{ slug: product.slug }} className="relative block overflow-hidden bg-blush">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-105"
        />
        {product.video ? (
          <span className="absolute top-3 left-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-paper">
            Watch
          </span>
        ) : null}
        {variant?.swatch ? (
          <span
            className="pointer-events-none absolute right-3 bottom-3 h-8 w-8 rounded-full ring-2 ring-paper"
            style={{ background: variant.swatch }}
            aria-hidden
          />
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">{categoryLabel(product.category)}</p>
        <Link to="/p/$slug" params={{ slug: product.slug }} className="font-display text-xl leading-tight text-ink sm:text-2xl">
          {product.name}
        </Link>
        {variants.length ? (
          <div>
            <p className="text-xs font-semibold text-muted">
              {product.variantLabel}
              {variant ? ` · ${variant.name}` : ""}
            </p>
            {swatched ? (
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={product.variantLabel ?? "Options"}>
                {variants.map((item) => {
                  const selected = item.id === variant?.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      aria-label={item.name}
                      onClick={() => setVariantId(item.id)}
                      className={
                        selected
                          ? "h-8 w-8 rounded-full ring-2 ring-ink ring-offset-2"
                          : "h-8 w-8 rounded-full ring-1 ring-line"
                      }
                      style={{ background: item.swatch }}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={product.variantLabel ?? "Options"}>
                {variants.map((item) => {
                  const selected = item.id === variant?.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setVariantId(item.id)}
                      className={
                        selected
                          ? "h-9 rounded-full bg-ink px-3 text-xs font-semibold text-paper"
                          : "h-9 rounded-full bg-paper px-3 text-xs font-semibold text-ink ring-1 ring-line"
                      }
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <p className="line-clamp-2 text-sm text-muted">{product.tagline}</p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <p className="text-sm font-bold tabular-nums text-ink">
            {variant ? cedis(price) : formatProductPrice(product)}
          </p>
          <button type="button" className={`${btnSmall} shrink-0`} onClick={add}>
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
