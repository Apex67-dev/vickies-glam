import { createFileRoute, Link } from "@tanstack/react-router";
import { btnGhost, btnPrimary } from "@/components/ui";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us · Vickie's Glam" },
      {
        name: "description",
        content:
          "Vickie owns Vickie's Glam Cosmetics in Accra. She sells lip gloss and small glam pieces one by one, and checks every Mobile Money payment herself.",
      },
    ],
  }),
  component: AboutPage,
});

const facts = [
  ["Accra", "Pickup in town, or delivery across Greater Accra. The fee is shown before you pay."],
  ["One piece at a time", "Gloss, liner, clips, bands and cream each have a price and their own page."],
  ["Mobile Money", "MTN MoMo, Telecel Cash, AirtelTigo, or pay when the order is handed over."],
];

function AboutPage() {
  return (
    <main id="main">
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 lg:grid-cols-2 lg:py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">About us</p>
          <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">Vickie, and the shop she runs.</h1>
          <p className="mt-4 font-script text-4xl text-bright">Beauty at its best.</p>
          <p className="mt-4 max-w-lg text-lg text-muted">
            Vickie is the owner of Vickie's Glam Cosmetics. From Accra she sells lip gloss and the little pieces that finish a look: pink and clear gloss, liner, hair bands, claw clips, hand cream, and a few sets.
          </p>
          <p className="mt-3 max-w-lg text-muted">
            She packs the order herself. You choose the shade, scent, or colour on the product page, then pay by Mobile Money. She matches the alert on her phone before anything leaves.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/shop" className={btnPrimary}>
              Shop the pieces
            </Link>
            <Link to="/contact" className={btnGhost}>
              Contact us
            </Link>
          </div>
        </div>
        <div>
          <img
            src="/products/owner.jpg"
            alt="Vickie, owner of Vickie's Glam Cosmetics"
            className="aspect-[4/5] w-full rounded-3xl object-cover ring-1 ring-line"
          />
          <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-muted">Owner</p>
          <p className="font-display text-3xl">Vickie</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 pb-6 sm:grid-cols-3">
        {facts.map(([title, body]) => (
          <article key={title} className="rounded-3xl bg-surface p-5 ring-1 ring-line">
            <h2 className="font-display text-3xl">{title}</h2>
            <p className="mt-2 text-sm text-muted">{body}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-ink">
          <img
            src="/products/order-lips.jpg"
            alt="A close look at glossy lips"
            className="aspect-[3/4] w-full object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">How an order works</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl">Bag, details, then MoMo.</h2>
          <ol className="mt-5 space-y-4">
            {[
              ["Add the exact piece", "Open a product, pick the shade or scent, and put only that in the bag."],
              ["Leave a name and number", "Say if you will pick up in Accra or want it delivered."],
              ["Send the total", "You get a reference. Vickie matches it to the alert on her phone."],
            ].map(([title, body], index) => (
              <li key={title} className="flex gap-4">
                <span className="font-display text-3xl text-bright">{index + 1}</span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="mt-1 text-sm text-muted">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
