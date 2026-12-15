import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { products } from "@/lib/catalog";
import { cedis } from "@/lib/format";

const films = products.filter((product) => product.video);
const comboPrice = 100;

export function FilmReel() {
  const [slug, setSlug] = useState(films[0]?.slug ?? "");
  const active = films.find((product) => product.slug === slug) ?? films[0];
  if (!active?.video) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-5" id="films">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Watch the set</p>
      <h2 className="mt-1 font-display text-3xl leading-tight sm:text-5xl">Vickie's Glam Cosmetics lip combo set</h2>
      <p className="mt-2 text-lg font-semibold tabular-nums">{cedis(comboPrice)}</p>
      <p className="mt-2 max-w-xl text-sm text-muted">Watch the video, then open the set if you want it.</p>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,20rem)_1fr]">
        <div className="overflow-hidden rounded-3xl bg-ink">
          <video
            key={active.video}
            className="aspect-video w-full object-cover lg:aspect-[9/16] lg:max-h-[36rem]"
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
          <Link to="/p/$slug" params={{ slug: "vickies-set" }} className="mt-5 inline-flex text-sm font-semibold text-primary">
            Order the lip combo set · {cedis(comboPrice)}
          </Link>
        </div>
      </div>
    </section>
  );
}
