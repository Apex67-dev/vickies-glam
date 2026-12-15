import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { FilmReel } from "@/components/film-reel";
import { ProductCard } from "@/components/product-card";
import { btnPrimary } from "@/components/ui";
import { publishedShop } from "@/lib/shop-public";
import { imageUrl } from "@/lib/cdn";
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
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-5 lg:grid-cols-2 lg:gap-10 lg:py-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">The house</p>
          <h1 className="mt-3 font-display text-4xl leading-[0.95] sm:text-6xl">Vickie's Glam Cosmetics</h1>
          <p className="mt-3 font-script text-4xl text-primary">Beauty at Its Best</p>
          <h2 className="mt-5 font-display text-2xl">Our mission</h2>
          <p className="mt-2 max-w-lg leading-relaxed text-ink">
            To provide high-quality, affordable luxury beauty products and accessories that enhance confidence, celebrate individuality, and make beauty accessible to everyone.
          </p>
          <h2 className="mt-4 font-display text-2xl">Our vision</h2>
          <p className="mt-2 max-w-lg leading-relaxed text-muted">
            To become one of Ghana's leading and most trusted beauty brands, known for quality, innovation, affordability, and customer satisfaction.
          </p>
          <p className="mt-4 flex flex-col gap-1 text-sm font-semibold sm:flex-row sm:items-center">
            <span>Instagram: @{publishedShop.instagram}</span>
            <span className="hidden text-muted sm:inline">·</span>
            <span>Snapchat: {publishedShop.snapchat}</span>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/about" className={`${btnPrimary} w-full sm:w-auto`}>
              About the house
            </Link>
            <a href="#shop" className="inline-flex h-12 w-full items-center justify-center rounded-full px-6 text-sm font-semibold text-ink ring-1 ring-line sm:w-auto">
              Continue to the shop
            </a>
          </div>
        </div>
        <figure>
          <img
            src={imageUrl("/products/owner.jpg")}
            alt="Victoria Kwao, founder of Vickie's Glam Cosmetics"
            className="aspect-[4/5] w-full rounded-3xl object-cover ring-1 ring-line"
          />
          <figcaption className="mt-3 flex items-baseline justify-between gap-3">
            <span className="font-display text-2xl">Victoria Kwao</span>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Founder</span>
          </figcaption>
        </figure>
      </section>

      <section className="relative isolate overflow-hidden sm:min-h-[78vh]" id="shop">
        <img
          src={imageUrl("/products/order-lips.jpg")}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a1220]/88 via-[#2a1220]/62 to-[#2a1220]/30" />
        <div className="relative mx-auto flex max-w-6xl items-center px-4 py-16 sm:min-h-[78vh] sm:px-5 sm:py-16">
          <div className="max-w-xl text-paper">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-paper/80">Lip gloss and lip care</p>
            <p className="mt-3 font-script text-4xl text-bright sm:text-5xl">Beauty at its best.</p>
            <h1 className="mt-2 font-display text-4xl leading-none sm:text-6xl">
              Lip gloss, <span className="italic">chosen piece by piece.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-paper/85">
              Pink colour-changing gloss, clear gloss, liner, and the little glam extras. Order the exact piece, then pay with Mobile Money.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/shop" className={`${btnPrimary} w-full sm:w-auto`}>
                Shop the pieces
              </Link>
              <Link to="/p/$slug" params={{ slug: "pink-lipgloss" }} className="inline-flex h-12 w-full items-center justify-center rounded-full px-6 text-sm font-semibold text-paper ring-1 ring-paper/50 hover:bg-paper/10 sm:w-auto">
                Colour changing gloss
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-5" id="pieces">
        <div className="mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Price list</p>
            <h2 className="mt-1 font-display text-3xl sm:text-5xl">Pick a piece, then a shade</h2>
          </div>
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

      <section className="mx-auto max-w-6xl px-5 py-10" id="look">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Pink colour changing gloss</p>
        <h2 className="mt-1 font-display text-3xl sm:text-5xl">The colour shifts on the lip</h2>
        <p className="mt-3 max-w-xl text-muted">
          Pink colour changing gloss, caught as the colour moves. One tube, GHC 35.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            ["/products/look-vickie.jpg", "Victoria Kwao wearing the colour changing gloss"],
            ["/products/look-pink.jpg", "The gloss turning pink"],
            ["/products/look-magenta.jpg", "A brighter pink moment"],
            ["/products/look-berry.jpg", "A deeper berry moment"],
          ].map(([src, alt]) => (
            <img key={src} src={imageUrl(src)} alt={alt} className="aspect-[4/3] w-full rounded-3xl object-cover" />
          ))}
        </div>
        <Link to="/p/$slug" params={{ slug: "pink-lipgloss" }} className={`${btnPrimary} mt-5`}>
          Order the colour changing gloss
        </Link>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Why this gloss</p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl">Made to be worn, not just seen</h2>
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
            className="aspect-video w-full object-cover lg:aspect-[9/16] lg:max-h-[36rem]"
            controls
            playsInline
            preload="metadata"
            poster={imageUrl("/products/lips.jpg")}
          >
            <source src="/why-gloss.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Package price list</p>
            <h2 className="mt-1 font-display text-3xl sm:text-5xl">Pick a set</h2>
          </div>
          <Link to="/packages" className="text-sm font-semibold text-primary">
            All sets
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {sets.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Vickie's Glam Cosmetics</p>
        <h2 className="mt-1 font-display text-3xl uppercase leading-tight sm:text-5xl">Payment details</h2>
        <p className="mt-3 text-sm font-semibold uppercase tracking-wide">Strictly payment before delivery</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="rounded-3xl bg-blush p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Payment method</p>
            <h3 className="mt-2 font-display text-4xl">Mobile Money</h3>
            <p className="mt-2 text-sm text-muted">MTN MoMo, Telecel Cash, and AirtelTigo Money are accepted.</p>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted">Account name</dt>
                <dd className="mt-1 font-semibold">Victoria Kwao</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted">Business</dt>
                <dd className="mt-1 font-semibold">Vickie's Glam Cosmetics</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted">Mobile Money number</dt>
                <dd className="mt-1 font-display text-4xl tabular-nums">{prettyPhone(publishedShop.momoNumber)}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted">Reference</dt>
                <dd className="mt-1 text-sm">Enter your order reference on the transfer. The order is prepared only after the payment is confirmed.</dd>
              </div>
            </dl>
          </article>
          <ol className="grid gap-3">
            {[
              ["1", "Place the order", "Select each piece, shade, and quantity. Your reference is issued with the order."],
              ["2", "Transfer the total", "Pay the exact amount by Mobile Money to the account shown."],
              ["3", "Confirmation", "Victoria confirms the alert. Delivery follows only after payment."],
            ].map(([step, title, body]) => (
              <li key={step} className="rounded-3xl bg-surface p-5 ring-1 ring-line">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">Step {step}</p>
                <p className="mt-1 font-semibold">{title}</p>
                <p className="mt-1 text-sm text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
        <article className="mt-4 rounded-3xl bg-surface p-5 ring-1 ring-line">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Payment notice</p>
          <p className="mt-2 text-sm text-muted">
            Send the order reference by Gmail or email to{" "}
            <a className="font-semibold text-primary" href={`mailto:${publishedShop.email}`}>
              {publishedShop.email}
            </a>{" "}
            after you pay, so the transfer can be matched. This page does not collect a Mobile Money PIN.
          </p>
        </article>
      </section>
    </main>
  );
}
