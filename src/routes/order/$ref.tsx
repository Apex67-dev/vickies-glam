import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { cedis, prettyPhone, whatsappDigits } from "@/lib/format";
import { publishedShop } from "@/lib/shop-public";
import { lineTitle, orderMessage, receiptGmail, receiptMailto, useHydrated, useShopStore } from "@/lib/shop-store";
import { btnGhost, btnPrimary } from "@/components/ui";

export const Route = createFileRoute("/order/$ref")({
  head: ({ params }) => ({ meta: [{ title: `${params.ref} · Vickie's Glam` }] }),
  component: OrderPage,
});

function OrderPage() {
  const { ref } = Route.useParams();
  const hydrated = useHydrated();
  const order = useShopStore((state) => state.orders.find((item) => item.ref === ref));
  const setStatus = useShopStore((state) => state.setStatus);
  const [copied, setCopied] = useState(false);

  if (!hydrated) {
    return (
      <main id="main" className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-muted">Finding your order…</p>
      </main>
    );
  }

  if (!order) {
    return (
      <main id="main" className="mx-auto max-w-lg px-5 py-20">
        <h1 className="font-display text-5xl">Order not on this phone</h1>
        <p className="mt-3 text-muted">Receipts stay on the phone that placed them. If you just ordered, go back and try again.</p>
        <Link to="/shop" className={`${btnPrimary} mt-6`}>
          Back to the shop
        </Link>
      </main>
    );
  }

  const message = orderMessage(order);
  const wallet = order.payout.momoNumber ? prettyPhone(order.payout.momoNumber) : "";
  const wa = whatsappDigits(order.payout.whatsapp);

  async function copyText(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`${label} copied`);
    } catch {
      toast.error("Select the text below and copy it");
    }
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ text: message });
        return;
      } catch {
        return;
      }
    }
    await copyText(message, "Order");
  }

  return (
    <main id="main" className="mx-auto max-w-3xl px-5 py-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Order placed</p>
      <h1 className="mt-1 font-display text-5xl sm:text-6xl">{order.ref}</h1>
      <p className="mt-3 text-muted">
        {order.customer.name} · {order.customer.phone}
        {order.customer.email ? <span className="block">{order.customer.email}</span> : null}
      </p>

      <section className="mt-6 rounded-3xl bg-blush p-5 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Payment details</p>
        <p className="mt-1 font-display text-5xl tabular-nums">{cedis(order.total)}</p>
        {wallet ? (
          <div className="mt-4 space-y-2 text-sm">
            <p className="font-semibold uppercase tracking-wide">Mobile Money</p>
            <p>
              Transfer <span className="font-semibold">{cedis(order.total)}</span> to Victoria Kwao, Vickie's Glam Cosmetics.
            </p>
            <p className="font-display text-4xl text-ink">{wallet}</p>
            <p>
              Name on the wallet: <span className="font-semibold">{order.payout.momoName}</span>
            </p>
            <p>
              Put <span className="font-semibold">{order.ref}</span> in the reference so she can match the alert.
            </p>
            <p>
              This page never asks for your MoMo PIN. Approve the payment only in your MoMo app. The name on the prompt must be {order.payout.momoName}, and the number must be {wallet}.
            </p>
            <p>
              Then email the reference to{" "}
              <a className="font-semibold text-primary" href={`mailto:${publishedShop.email}?subject=${encodeURIComponent(`MoMo ${order.ref}`)}`}>
                {publishedShop.email}
              </a>
              .
            </p>
            {order.payment.payerPhone ? <p>Paying from {order.payment.payerPhone}.</p> : null}
          </div>
        ) : (
          <p className="mt-4 text-sm">
            Your reference is <span className="font-semibold">{order.ref}</span>. Message Vickie with it and she will reply with the wallet to pay {cedis(order.total)}.
          </p>
        )}
        <p className="mt-5 text-sm font-semibold">Send this order</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {wa ? (
            <a className={btnPrimary} href={`https://wa.me/${wa}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          ) : (
            <button type="button" className={btnPrimary} onClick={() => share()}>
              {copied ? "Copied" : "WhatsApp"}
            </button>
          )}
          <a className={btnPrimary} href={receiptGmail(order)} target="_blank" rel="noreferrer">
            Gmail
          </a>
          <a className={btnPrimary} href={receiptMailto(order)}>
            Email
          </a>
          {wallet ? (
            <button type="button" className={btnGhost} onClick={() => copyText(wallet.replace(/\s/g, ""), "Number")}>
              Copy number
            </button>
          ) : null}
        </div>
      </section>

      <section className="mt-4 rounded-3xl bg-surface p-5 ring-1 ring-line sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Confirm the payment</p>
        <h2 className="mt-1 font-display text-3xl">I have paid</h2>
        {order.status === "placed" ? (
          <>
            <p className="mt-3 text-sm text-muted">
              Confirm only after your MoMo app shows {wallet || prettyPhone(publishedShop.momoNumber)} and {order.payout.momoName}. This page does not take the money. Victoria checks the alert before the order is prepared.
            </p>
            <button type="button" className={`${btnPrimary} mt-4`} onClick={() => setStatus(order.ref, "sent")}>
              Confirm I have paid
            </button>
          </>
        ) : null}
        {order.status === "sent" ? (
          <p className="mt-3 text-sm font-semibold">Payment noted. Victoria will match it to the Mobile Money alert.</p>
        ) : null}
        {order.status === "received" || order.status === "done" ? (
          <p className="mt-3 text-sm font-semibold">Payment confirmed. The order can be prepared.</p>
        ) : null}
      </section>

      <section className="mt-6">
        <h2 className="font-display text-3xl">Pieces</h2>
        <ul className="mt-3 divide-y divide-line">
          {order.lines.map((line) => (
            <li key={`${line.slug}-${line.variantName}`} className="flex items-center justify-between gap-3 py-3">
              <span>
                <Link to="/p/$slug" params={{ slug: line.slug }} className="font-semibold">
                  {line.qty} × {lineTitle(line)}
                </Link>
                {line.note ? <span className="block text-sm text-muted">{line.note}</span> : null}
              </span>
              <span className="tabular-nums text-sm">{cedis(line.unitPrice * line.qty)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-muted">
          You pay {cedis(order.total)}. The order stays until the payment is confirmed.
        </p>
      </section>

      <pre className="mt-6 overflow-x-auto rounded-3xl bg-surface p-5 text-sm whitespace-pre-wrap text-ink ring-1 ring-line">{message}</pre>
    </main>
  );
}
