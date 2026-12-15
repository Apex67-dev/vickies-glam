import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "@/components/product-card";
import { btnGhost, btnPrimary, fieldClass } from "@/components/ui";
import { getProduct, resolvePrice, categoryLabel, type Product } from "@/lib/catalog";
import { imageUrl } from "@/lib/cdn";
import { cedis } from "@/lib/format";
import { useShopStore } from "@/lib/shop-store";

export const Route = createFileRoute("/p/$slug")({
  head: ({ params }) => {
    const product = getProduct(params.slug);
    return { meta: [{ title: product ? `${product.name} · Vickie's Glam` : "Vickie's Glam" }] };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProduct(slug);
  if (!product) {
    return (
      <main id="main" className="mx-auto max-w-lg px-5 py-24 text-center">
        <h1 className="font-display text-4xl">That piece is not on the list</h1>
        <p className="mt-3 text-muted">The price list is still here.</p>
        <Link to="/shop" className={`${btnPrimary} mt-6`}>
          Back to the pieces
        </Link>
      </main>
    );
  }
  return <ProductView key={product.slug} product={product} />;
}

function ProductView({ product }: { product: Product }) {
  const navigate = useNavigate();
  const addItem = useShopStore((state) => state.addItem);
  const [variantId, setVariantId] = useState(product.variants?.[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const variant = product.variants?.find((item) => item.id === variantId) ?? product.variants?.[0];
  const unit = resolvePrice(product, variant?.id ?? "");
  const line = unit * qty;

  function payload() {
    return {
      key: `${product.slug}::${variant?.id ?? "default"}`,
      slug: product.slug,
      name: product.name,
      variantId: variant?.id ?? "",
      variantName: variant?.name ?? "",
      unitPrice: unit,
      qty,
      image: product.image,
      note: note.trim(),
    };
  }

  function add(thenCheckout: boolean) {
    addItem(payload());
    if (thenCheckout) {
      void navigate({ to: "/checkout" });
      return;
    }
    toast.success(`${product.name} added`);
  }

  const includes = (product.includes ?? []).map((slug) => getProduct(slug)).filter((item) => item != null);
  const related = product.related.map((slug) => getProduct(slug)).filter((item) => item != null);

  return (
    <main id="main" className="mx-auto max-w-6xl px-5 py-6 lg:py-10">
      <p className="text-sm text-muted">
        <Link to="/shop" search={{ cat: product.category }} className="font-semibold text-ink">
          {categoryLabel(product.category)}
        </Link>
        <span aria-hidden> · </span>
        {product.name}
      </p>
      <div className="mt-4 grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
        {product.video ? (
          <div className="order-2 overflow-hidden rounded-3xl bg-ink lg:order-1">
            <video
              key={product.video}
              className="aspect-video max-h-72 w-full bg-ink object-cover lg:aspect-[9/16] lg:max-h-[40rem]"
              controls
              playsInline
              preload="metadata"
              poster={product.image}
            >
              <source src={product.video} type="video/mp4" />
            </video>
            {variant ? (
              <p className="bg-paper px-4 py-3 text-sm">
                <span className="font-semibold">In the bag: {variant.name} only.</span>{" "}
                <span className="text-muted">Play the film, then tap a different shade if you want another tube.</span>
              </p>
            ) : null}
          </div>
        ) : (
          <div className="relative order-2 overflow-hidden rounded-3xl bg-blush lg:order-1">
            <img src={product.image} alt={product.imageAlt} className="aspect-square w-full object-cover" />
            {variant?.swatch ? (
              <div
                className="pointer-events-none absolute inset-0 transition-colors duration-300"
                style={{ backgroundColor: variant.swatch, opacity: 0.22, mixBlendMode: "multiply" }}
              />
            ) : null}
            {variant ? (
              <p className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-4 py-2 text-sm font-semibold text-ink">
                {product.variantLabel}: {variant.name}
              </p>
            ) : null}
          </div>
        )}
        <div className="order-1 lg:order-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            {product.kind === "single" ? "Individual piece" : "Package"}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-none sm:text-6xl">{product.name}</h1>
          <p className="mt-3 text-2xl font-bold tabular-nums text-primary">{cedis(unit)}</p>
          <p className="mt-3 max-w-md text-muted">{product.tagline}</p>

          {product.variants?.length ? (
            <fieldset className="mt-6">
              <legend className="text-sm font-semibold">
                {product.variantLabel}
                {variant ? <span className="text-muted"> · {variant.name}</span> : null}
              </legend>
              {product.variants.every((item) => item.swatch) ? (
                <div className="mt-3 flex flex-wrap gap-3">
                  {product.variants.map((item) => {
                    const selected = item.id === (variant?.id ?? "");
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        aria-label={item.name}
                        onClick={() => setVariantId(item.id)}
                        className="flex w-16 flex-col items-center gap-1"
                      >
                        <span
                          className={
                            selected
                              ? "h-12 w-12 rounded-full ring-2 ring-ink ring-offset-2"
                              : "h-12 w-12 rounded-full ring-1 ring-line"
                          }
                          style={{ background: item.swatch }}
                        />
                        <span className="text-center text-xs font-semibold">{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((item) => {
                    const selected = item.id === (variant?.id ?? "");
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setVariantId(item.id)}
                        className={
                          selected
                            ? "inline-flex h-11 items-center gap-2 rounded-full bg-ink px-3 text-sm font-semibold text-paper"
                            : "inline-flex h-11 items-center gap-2 rounded-full bg-surface px-3 text-sm font-semibold text-ink ring-1 ring-line"
                        }
                      >
                        {item.name}
                        {item.price ? <span className="tabular-nums font-medium">{cedis(item.price)}</span> : null}
                      </button>
                    );
                  })}
                </div>
              )}
            </fieldset>
          ) : null}

          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm font-semibold">Quantity</span>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-line"
              aria-label="Decrease quantity"
              onClick={() => setQty((value) => Math.max(1, value - 1))}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-6 text-center font-semibold tabular-nums">{qty}</span>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-line"
              aria-label="Increase quantity"
              onClick={() => setQty((value) => Math.min(10, value + 1))}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          {product.notePrompt ? (
            <label className="mt-5 block text-sm font-semibold" htmlFor="piece-note">
              {product.notePrompt}
              <textarea
                id="piece-note"
                value={note}
                maxLength={140}
                onChange={(event) => setNote(event.target.value)}
                className={`${fieldClass} mt-2 h-24 py-3`}
              />
            </label>
          ) : null}

          <p className="mt-5 text-sm text-muted" aria-live="polite">
            This order line · {qty} × {product.name}
            {variant ? ` · ${variant.name}` : ""} · <span className="font-semibold text-ink tabular-nums">{cedis(line)}</span>
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button type="button" className={`${btnPrimary} w-full sm:w-auto`} onClick={() => add(false)}>
              Add this piece
            </button>
            <button type="button" className={`${btnGhost} w-full sm:w-auto`} onClick={() => add(true)}>
              Buy now
            </button>
          </div>
          <p className="mt-6 text-pretty leading-relaxed">{product.story}</p>
          {includes.length ? (
            <ul className="mt-5 divide-y divide-line rounded-2xl bg-blush px-4">
              {includes.map((item) => (
                <li key={item.slug} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <Link to="/p/$slug" params={{ slug: item.slug }} className="font-semibold">
                    {item.name}
                  </Link>
                  <span className="tabular-nums">{cedis(item.price)}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      {product.slug === "pink-lipgloss" ? (
        <section className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">The colour change</p>
          <h2 className="mt-1 font-display text-4xl">Same gloss, different moments</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              ["/products/look-pink.jpg", "Turning pink"],
              ["/products/look-magenta.jpg", "Brighter pink"],
              ["/products/look-berry.jpg", "Deeper berry"],
            ].map(([src, alt]) => (
              <img key={src} src={imageUrl(src)} alt={alt} className="aspect-[4/3] w-full rounded-3xl object-cover" />
            ))}
          </div>
        </section>
      ) : null}

      {related.length ? (
        <section className="mt-14">
          <h2 className="font-display text-4xl">Goes with it</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
