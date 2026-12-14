import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { btnGhost, btnPrimary } from "@/components/ui";
import { getProduct } from "@/lib/catalog";
import { useShopStore } from "@/lib/shop-store";

type Tone = "pink" | "clear";

export function GlossStudio({ locked }: { locked?: Tone }) {
  const [tone, setTone] = useState<Tone>(locked ?? "pink");
  const [shine, setShine] = useState(70);
  const active = locked ?? tone;
  const pink = active === "pink";
  const addItem = useShopStore((state) => state.addItem);
  const gloss = getProduct(pink ? "pink-lipgloss" : "clear-lipgloss");

  function addGloss() {
    if (!gloss) return;
    addItem({
      key: `${gloss.slug}::default`,
      slug: gloss.slug,
      name: gloss.name,
      variantId: "",
      variantName: "",
      unitPrice: gloss.price,
      qty: 1,
      image: gloss.image,
      note: `Shine preview ${shine}`,
    });
    toast.success(`${gloss.name} added`);
  }

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,20rem)_1fr]">
      <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl bg-blush">
        <img
          src="/products/lips.jpg"
          alt="Close-up of lips wearing a soft gloss"
          className="aspect-[3/4] w-full object-cover"
        />
        <div
          className="lip-mask pointer-events-none absolute inset-0"
          style={{
            backgroundColor: pink ? "#e83888" : "#fff7fb",
            opacity: pink ? 0.22 + shine / 280 : 0.12,
            mixBlendMode: pink ? "multiply" : "soft-light",
          }}
        />
        <div className="lip-mask lip-shine pointer-events-none absolute inset-0" style={{ opacity: shine / 140 }} />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Try the gloss</p>
        <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">See it before you order</h2>
        <p className="mt-3 max-w-md text-muted">
          A preview, not a mirror. Slide the shine, then open the exact tube — pink or clear, each on its own page.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {(["pink", "clear"] as const).map((option) => {
            const selected = active === option;
            const label = option === "pink" ? "Pink lipgloss" : "Clear lipgloss";
            if (locked && option !== locked) {
              return (
                <Link
                  key={option}
                  to="/p/$slug"
                  params={{ slug: option === "pink" ? "pink-lipgloss" : "clear-lipgloss" }}
                  className="inline-flex h-11 items-center rounded-full bg-surface px-4 text-sm font-semibold text-ink ring-1 ring-line"
                >
                  {label}
                </Link>
              );
            }
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setTone(option)}
                className={
                  selected
                    ? "inline-flex h-11 items-center rounded-full bg-ink px-4 text-sm font-semibold text-paper"
                    : "inline-flex h-11 items-center rounded-full bg-surface px-4 text-sm font-semibold text-ink ring-1 ring-line"
                }
              >
                {label}
              </button>
            );
          })}
        </div>
        <label className="mt-6 block text-sm font-semibold text-ink" htmlFor={`shine-${active}`}>
          Shine · {shine}
        </label>
        <input
          id={`shine-${active}`}
          className="shine-range"
          type="range"
          min={15}
          max={100}
          value={shine}
          onChange={(event) => setShine(Number(event.target.value))}
        />
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className={btnPrimary} onClick={addGloss}>
            Add this {pink ? "pink" : "clear"} gloss
          </button>
          <Link
            to="/p/$slug"
            params={{ slug: pink ? "pink-lipgloss" : "clear-lipgloss" }}
            className={btnGhost}
          >
            Open the tube
          </Link>
        </div>
      </div>
    </div>
  );
}
