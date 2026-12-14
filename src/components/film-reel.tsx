import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { products } from "@/lib/catalog";

const films = products.filter((product) => product.video);

export function FilmReel() {
  const [slug, setSlug] = useState(films[0]?.slug ?? "");
  const active = films.find((product) => product.slug === slug) ?? films[0];
  if (!active?.video) return null;

  return (
    <section className="mx-auto max-w-6xl px-5 py-8" id="films">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Watch a shade</p>
      <h2 className="mt-1 font-display text-4xl sm:text-5xl">See the colour, then order that shade</h2>
      <ol className="mt-3 max-w-xl list-decimal space-y-1 pl-5 text-sm text-muted">
        <li>Press play. Each clip opens with the name, the shades, and the price.</li>
        <li>Tap a picture below to switch film.</li>
        <li>Open the product and tap one shade. Only that shade is added to the bag.</li>
      </ol>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,20rem)_1fr]">
        <div className="overflow-hidden rounded-3xl bg-ink">
          <video
            key={active.video}
            className="aspect-video w-full object-cover sm:aspect-[9/16] sm:max-h-[36rem]"
            controls
            playsInline
            preload="metadata"
            poster={active.image}
          >
            <source src={active.video} type="video/mp4" />
          </video>
        </div>
        <div>
          <p className="font-display text-4xl">{active.name}</p>
          <p className="mt-2 max-w-md text-muted">{active.tagline}</p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Gloss films">
            {films.map((product) => {
              const selected = product.slug === active.slug;
              return (
                <button
                  key={product.slug}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSlug(product.slug)}
                  className={
                    selected
                      ? "overflow-hidden rounded-2xl text-left ring-2 ring-ink"
                      : "overflow-hidden rounded-2xl text-left ring-1 ring-line"
                  }
                >
                  <img src={product.image} alt="" className="aspect-[3/4] w-full object-cover" />
                  <span className="block px-2 py-2 text-sm font-semibold">{product.name}</span>
                </button>
              );
            })}
          </div>
          <Link to="/p/$slug" params={{ slug: active.slug }} className="mt-5 inline-flex text-sm font-semibold text-primary">
            Pick a shade of {active.name}
          </Link>
        </div>
      </div>
    </section>
  );
}
