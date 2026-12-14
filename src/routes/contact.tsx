import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { btnPrimary, fieldClass } from "@/components/ui";
import { isGhPhone, prettyPhone, whatsappDigits } from "@/lib/format";
import { shopLinks, publishedShop } from "@/lib/shop-public";
import { payoutFrom, useHydrated, useShopStore } from "@/lib/shop-store";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact us · Vickie's Glam" },
      {
        name: "description",
        content: "Message Vickie's Glam Cosmetics in Accra about a shade, a set, or an order.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const hydrated = useHydrated();
  const settings = useShopStore((state) => state.settings);
  const payout = payoutFrom(settings);
  const wa = hydrated ? whatsappDigits(payout.whatsapp) : "";
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function composed() {
    return [
      "Hello Vickie's Glam,",
      "",
      `Name: ${name.trim()}`,
      phone.trim() ? `Phone: ${prettyPhone(phone)}` : "",
      "",
      message.trim(),
    ]
      .filter((line) => line !== "")
      .join("\n");
  }

  function validate() {
    if (name.trim().length < 2) return "Add your name.";
    if (phone.trim() && !isGhPhone(phone)) return "Use a Ghana number, like 024 000 0000.";
    if (message.trim().length < 4) return "Write a short message.";
    return "";
  }

  async function copyMessage() {
    const problem = validate();
    setError(problem);
    if (problem) return;
    try {
      await navigator.clipboard.writeText(composed());
      toast.success("Message copied");
    } catch {
      toast.error("Could not copy. Select the text and copy it yourself.");
    }
  }

  function send(event: FormEvent) {
    const problem = validate();
    setError(problem);
    if (problem || !wa) {
      event.preventDefault();
      if (!problem) void copyMessage();
    }
  }

  return (
    <main id="main" className="mx-auto grid max-w-6xl gap-10 px-5 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Contact us</p>
        <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">Ask about a piece, or an order.</h1>
        <p className="mt-4 max-w-lg text-muted">
          Shade questions, a birthday set, or a receipt that needs a look. Send it on WhatsApp and Vickie replies from the shop phone.
        </p>

        <form className="mt-8 space-y-3" onSubmit={send} action={wa ? `https://wa.me/${wa}` : undefined} method="get" target="_blank">
          {wa ? <input type="hidden" name="text" value={composed()} /> : null}
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Name</span>
            <input className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Phone</span>
            <input
              className={fieldClass}
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              inputMode="tel"
              autoComplete="tel"
              placeholder="024 000 0000"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Message</span>
            <textarea
              className="h-32 w-full rounded-2xl bg-surface px-4 py-3 text-base text-ink ring-1 ring-line outline-none"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
          </label>
          {error ? <p className="text-sm font-semibold text-primary">{error}</p> : null}
          <div className="flex flex-wrap gap-3 pt-1">
            {wa ? (
              <button type="submit" className={btnPrimary}>
                Send on WhatsApp
              </button>
            ) : (
              <button type="button" className={btnPrimary} onClick={() => void copyMessage()}>
                Copy message
              </button>
            )}
          </div>
          {!wa && hydrated ? (
            <p className="text-sm text-muted">The shop WhatsApp is not on this phone yet. Copy the message and send it when you have the number.</p>
          ) : null}
        </form>
      </div>

      <aside className="space-y-4 lg:self-start">
        <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-line">
          <img
            src="/products/glow-up.jpg?v=thank-you"
            alt="Thank you for your purchase from Vickie's Glam Cosmetics"
            className="w-full object-contain"
          />
        </div>
        <div className="rounded-3xl bg-surface p-5 ring-1 ring-line">
          <dl className="space-y-3 text-sm">
            {shopLinks().map((item) => (
              <div key={item.id}>
                <dt className="font-semibold">{item.title}</dt>
                <dd>
                  <a
                    className="text-primary"
                    href={item.href}
                    aria-label={`${item.title} ${item.label}`}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {item.label}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt className="font-semibold">Where</dt>
              <dd className="text-muted">{publishedShop.location}. Pickup there, or delivery across Greater Accra.</dd>
            </div>
            <div>
              <dt className="font-semibold">Pay</dt>
              <dd className="text-muted">Pay MoMo to 0547692549, name Victoria Kwao, or in person when it is handed over.</dd>
            </div>
            <div>
              <dt className="font-semibold">Orders</dt>
              <dd className="text-muted">
                Already ordered? Your receipt stays on the phone that placed it. Mention the reference in your message.
              </dd>
            </div>
          </dl>
          <Link to="/shop" className="mt-5 inline-flex text-sm font-semibold text-primary">
            Keep shopping
          </Link>
        </div>
      </aside>
    </main>
  );
}
