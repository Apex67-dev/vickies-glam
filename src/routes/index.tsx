import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { FilmReel } from "@/components/film-reel";
import { GlossStudio } from "@/components/gloss-studio";
import { ProductCard } from "@/components/product-card";
import { btnPrimary } from "@/components/ui";
import { publishedShop } from "@/lib/shop-public";
import { prettyPhone } from "@/lib/format";
import { categories, glossReasons, listSets, listSingles, type Category } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const singles = listSingles();
  const sets = listSets();
  const [cat, setCat] = useState<"all" | Category>("all");
  const shown = cat === "all" ? singles : singles.filter((product) => product.category === cat);
  const [reason, setReason] = useState<(typeof glossReasons)[number]["id"]>("hydrate");
  const active = glossReasons.find((item) => item.id === reason) ?? glossReasons[0];

  return (
    <main id="main">
      <section className="relative isolate min-h-[78vh] overflow-hidden">
        <img
          src="/products/order-lips.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a1220]/85 via-[#2a1220]/55 to-[#2a1220]/15" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl items-center px-5 py-16">
          <div className="max-w-xl text-paper">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-paper/80">Lip gloss and lip care</p>
            <p className="mt-4 font-script text-5xl text-bright">Beauty at its best.</p>
            <h1 className="mt-2 font-display text-5xl leading-none sm:text-7xl">
              Lip gloss, <span className="text-[#f0c56e]">sold piece by piece.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-paper/85">
              Pink gloss, clear gloss, liner, and the little glam extras from the price list. Order the exact piece, then pay with Mobile Money.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/shop" className={btnPrimary}>
                Shop the pieces
              </Link>
              <Link
                to="/"
                hash="gloss"
                className="inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold text-paper ring-1 ring-paper/50 hover:bg-paper/10"
              >
                Try the gloss
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8" id="pieces">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Price list</p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl">Pick a piece, then a shade</h2>
          </div>
          <Link to="/shop" className="hidden text-sm font-semibold text-primary sm:inline">
            All pieces
          </Link>
        </div>
        <div className="mb-5 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter pieces">
          {([{ id: "all", label: "All" }, ...categories.filter((item) => item.id !== "set")] as const).map((item) => {
            const selected = cat === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setCat(item.id)}
                className={
                  selected
                    ? "h-11 shrink-0 rounded-full bg-ink px-4 text-sm font-semibold text-paper"
                    : "h-11 shrink-0 rounded-full bg-surface px-4 text-sm font-semibold text-ink ring-1 ring-line"
                }
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {shown.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <FilmReel />

      <section className="mx-auto max-w-6xl px-5 py-10" id="gloss">
        <GlossStudio />
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Why this gloss</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl">Made to be worn, not just seen</h2>
          <div className="mt-5 grid gap-2">
            {glossReasons.map((item) => {
              const selected = item.id === reason;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setReason(item.id)}
                  className={
                    selected
                      ? "rounded-2xl bg-ink px-4 py-3 text-left text-paper"
                      : "rounded-2xl bg-surface px-4 py-3 text-left ring-1 ring-line"
                  }
                >
                  <span className="font-semibold">{item.title}</span>
                  {selected ? <span className="mt-1 block text-sm text-blush">{item.body}</span> : null}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-muted">{active.body}</p>
        </div>
        <div className="overflow-hidden rounded-3xl bg-ink">
          <video
            className="aspect-[9/16] max-h-[36rem] w-full object-cover sm:aspect-video sm:max-h-none lg:aspect-[9/16]"
            controls
            playsInline
            preload="metadata"
            poster="/products/lips.jpg"
          >
            <source src="/why-gloss.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Package price list</p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl">Or a set, if you want the lot</h2>
          </div>
          <Link to="/packages" className="text-sm font-semibold text-primary">
            Sets
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {sets.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Victoria Kwao · Vickie's Glam Cosmetics</p>
        <h2 className="mt-1 font-display text-4xl sm:text-5xl">How the money gets to Vickie</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["1", "Pick each piece", "Shade, scent and colour are chosen on that product's own page."],
            ["2", "Leave your name and number", "Say if you will pick up in Accra or want it delivered."],
            ["3", "Pay MoMo", `Send the total to ${prettyPhone(publishedShop.momoNumber)}. The name on the wallet is Victoria Kwao.`],
          ].map(([step, title, body]) => (
            <li key={step} className="rounded-3xl bg-surface p-5 ring-1 ring-line">
              <p className="font-display text-3xl text-bright">{step}</p>
              <p className="mt-2 font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <article className="rounded-3xl bg-blush p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Payment details</p>
            <h3 className="mt-2 font-display text-4xl">Pay MoMo</h3>
            <p className="mt-3 font-display text-4xl tabular-nums">{prettyPhone(publishedShop.momoNumber)}</p>
            <p className="mt-2 text-sm">
              Name: <span className="font-semibold">Victoria Kwao</span>
            </p>
            <p className="text-sm text-muted">Vickie's Glam Cosmetics. Put your order reference on the transfer.</p>
          </article>
          <article className="rounded-3xl bg-surface p-5 ring-1 ring-line">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Email</p>
            <h3 className="mt-2 font-display text-4xl">After you pay</h3>
            <p className="mt-3 text-sm text-muted">
              Email the reference to Victoria so she can match the MoMo alert on her phone.
            </p>
            <a className="mt-3 inline-flex text-sm font-semibold text-primary" href={`mailto:${publishedShop.email}`}>
              {publishedShop.email}
            </a>
          </article>
        </div>
      </section>
    </main>
  );
}
