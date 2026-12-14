import { createFileRoute, Link } from "@tanstack/react-router";
import { btnGhost, btnPrimary } from "@/components/ui";
import { imageUrl } from "@/lib/cdn";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us · Vickie's Glam" },
      {
        name: "description",
        content:
          "Victoria Kwao owns Vickie's Glam Cosmetics in Madina, Ashaley Botwe. Beauty at its best: quality, affordable luxury, and a promise that every customer feels confident.",
      },
    ],
  }),
  component: AboutPage,
});

const facts = [
  ["Payment first", "The Mobile Money is confirmed before the order goes out."],
  ["One piece at a time", "Gloss, liner, clips, bands and cream each have a price and their own page."],
  ["Mobile Money", "MTN MoMo, Telecel Cash, or AirtelTigo. The wallet is shown after you place the order."],
];

function AboutPage() {
  return (
    <main id="main">
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 lg:grid-cols-2 lg:py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">About us</p>
          <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">Victoria Kwao</h1>
          <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-muted">Vickie's Glam Cosmetics</p>
          <p className="mt-4 font-script text-4xl text-bright">Beauty at Its Best!</p>
          <p className="mt-4 max-w-lg text-lg text-muted">
            Victoria Kwao is the owner of Vickie's Glam Cosmetics. From Madina, Ashaley Botwe she sells colour-changing lip gloss and the little pieces that finish a look: clear gloss, liner, hair bands, claw clips, hand cream, and a few sets.
          </p>
          <p className="mt-3 max-w-lg text-muted">
            She packs the order herself. You choose the shade, scent, or colour on the product page, then pay MoMo to 0547692549 in the name Victoria Kwao.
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
            src={imageUrl("/products/owner.jpg")}
            alt="Victoria Kwao, owner of Vickie's Glam Cosmetics"
            className="aspect-[4/5] w-full rounded-3xl object-cover ring-1 ring-line"
          />
          <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-muted">Owner</p>
          <p className="font-display text-3xl">Victoria Kwao</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 pb-4 lg:grid-cols-2">
        <article className="rounded-3xl bg-surface p-6 ring-1 ring-line">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Our mission</p>
          <h2 className="mt-2 font-display text-4xl">Our Mission</h2>
          <p className="mt-3 text-muted">
            To provide high-quality, affordable luxury beauty products and accessories that enhance confidence, celebrate individuality and make beauty accessible to everyone. We are committed to delivering exceptional products and customer experiences while making every customer feel beautiful, valued and confident.
          </p>
        </article>
        <article className="rounded-3xl bg-surface p-6 ring-1 ring-line">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Our vision</p>
          <h2 className="mt-2 font-display text-4xl">Our Vision</h2>
          <p className="mt-3 text-muted">
            To become one of Ghana's leading and most trusted beauty brands, recognised for quality, innovation, affordability and exceptional customer satisfaction, while expanding our reach to international markets and building a global community of beauty lovers.
          </p>
        </article>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-6">
        <article className="rounded-3xl bg-blush p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Our brand promise</p>
          <h2 className="mt-2 font-display text-4xl">Beauty at Its Best!</h2>
          <p className="mt-3 max-w-3xl text-muted">
            At Vickie's Glam Cosmetics, we believe beauty should be accessible, enjoyable and confidence-boosting. Every product is an opportunity to help you express yourself, embrace your beauty and glow effortlessly.
          </p>
        </article>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-6">
        <h2 className="font-display text-4xl">Our Core Values</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Quality", "We prioritise quality in every product we offer."],
            ["Affordability", "Luxury and beauty should be accessible."],
            ["Customer Satisfaction", "Our customers are at the heart of everything we do."],
            ["Innovation", "We continuously seek new ways to improve and serve our customers."],
            ["Integrity", "We believe in honesty, trust and excellent service."],
          ].map(([title, body]) => (
            <li key={title} className="rounded-3xl bg-surface p-5 ring-1 ring-line">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </li>
          ))}
        </ul>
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
            src={imageUrl("/products/order-lips.jpg")}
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
              ["Leave a name and number", "Pay first. The order goes out only after the payment is confirmed."],
              ["Pay MoMo", "Send the total to 0547692549. The name is Victoria Kwao, Vickie's Glam Cosmetics."],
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
