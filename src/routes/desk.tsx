import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { cedis, prettyPhone } from "@/lib/format";
import {
  defaultSettings,
  lineTitle,
  methodLabel,
  payoutFrom,
  useHydrated,
  useShopStore,
  type OrderStatus,
  type Settings,
} from "@/lib/shop-store";
import { btnGhost, btnPrimary, fieldClass } from "@/components/ui";

export const Route = createFileRoute("/desk")({
  head: () => ({ meta: [{ title: "For Vickie · Vickie's Glam" }] }),
  component: DeskPage,
});

const statuses: { id: OrderStatus; label: string }[] = [
  { id: "placed", label: "Placed" },
  { id: "sent", label: "Customer sent money" },
  { id: "received", label: "Money received" },
  { id: "done", label: "Handed over" },
];

function DeskPage() {
  const hydrated = useHydrated();
  const settings = useShopStore((state) => state.settings);
  const orders = useShopStore((state) => state.orders);
  const setSettings = useShopStore((state) => state.setSettings);
  const setStatus = useShopStore((state) => state.setStatus);
  const [draft, setDraft] = useState<Settings>(defaultSettings);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (hydrated && !ready) {
      setDraft(settings);
      setReady(true);
    }
  }, [hydrated, ready, settings]);

  if (!hydrated || !ready) {
    return (
      <main id="main" className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="font-display text-5xl">For Vickie</h1>
        <p className="mt-3 text-muted">Opening the counter…</p>
      </main>
    );
  }

  const preview = payoutFrom(draft);

  function save(event: React.FormEvent) {
    event.preventDefault();
    const accraFee = Number(draft.accraFee);
    const outsideFee = Number(draft.outsideFee);
    setSettings({
      ...draft,
      whatsapp: draft.whatsapp.trim(),
      momoNumber: draft.momoNumber.trim(),
      momoName: draft.momoName.trim() || "Vickie's Glam",
      accraFee: Number.isFinite(accraFee) && accraFee >= 0 ? accraFee : 0,
      outsideFee: Number.isFinite(outsideFee) && outsideFee >= 0 ? outsideFee : 0,
    });
    toast.success("Saved on this phone");
  }

  return (
    <main id="main" className="mx-auto max-w-3xl px-5 py-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Shop desk</p>
      <h1 className="mt-1 font-display text-5xl">For Vickie</h1>
      <p className="mt-3 text-pretty text-muted">
        Customers pay you directly. Money lands in your Mobile Money wallet, and the order message is what you match to the alert. This page is not a customer account.
      </p>

      <form onSubmit={save} className="mt-8 space-y-4 rounded-3xl bg-surface p-5 ring-1 ring-line">
        <h2 className="font-display text-3xl">Where the money goes</h2>
        <label className="block text-sm font-semibold" htmlFor="momo">
          MoMo number customers should send to
          <input
            id="momo"
            value={draft.momoNumber}
            onChange={(event) => setDraft({ ...draft, momoNumber: event.target.value })}
            className={`${fieldClass} mt-1`}
            inputMode="tel"
            placeholder="024 000 0000"
          />
        </label>
        <label className="block text-sm font-semibold" htmlFor="momo-name">
          Name on the wallet
          <input
            id="momo-name"
            value={draft.momoName}
            onChange={(event) => setDraft({ ...draft, momoName: event.target.value })}
            className={`${fieldClass} mt-1`}
          />
        </label>
        <label className="block text-sm font-semibold" htmlFor="wa">
          WhatsApp that receives the order
          <input
            id="wa"
            value={draft.whatsapp}
            onChange={(event) => setDraft({ ...draft, whatsapp: event.target.value })}
            className={`${fieldClass} mt-1`}
            inputMode="tel"
            placeholder="024 000 0000"
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm font-semibold" htmlFor="accra">
            Accra delivery, GHC
            <input
              id="accra"
              type="number"
              min={0}
              value={draft.accraFee}
              onChange={(event) => setDraft({ ...draft, accraFee: Number(event.target.value) })}
              className={`${fieldClass} mt-1`}
            />
          </label>
          <label className="block text-sm font-semibold" htmlFor="outside">
            Outside Accra, GHC
            <input
              id="outside"
              type="number"
              min={0}
              value={draft.outsideFee}
              onChange={(event) => setDraft({ ...draft, outsideFee: Number(event.target.value) })}
              className={`${fieldClass} mt-1`}
            />
          </label>
        </div>
        <p className="text-sm text-muted">
          {preview.momoNumber
            ? `Customers on this phone will be told to pay ${prettyPhone(preview.momoNumber)} (${preview.momoName}).`
            : "No wallet yet. Orders can still be placed, and the receipt asks you where to pay."}{" "}
          Saved here stays on this phone. Send the MoMo and WhatsApp in chat if every customer's phone should show them.
        </p>
        <button type="submit" className={btnPrimary}>
          Save
        </button>
      </form>

      <section className="mt-10">
        <h2 className="font-display text-3xl">Orders on this phone</h2>
        {orders.length === 0 ? <p className="mt-3 text-muted">None yet. A placed order shows up here and on its receipt.</p> : null}
        <ul className="mt-4 space-y-4">
          {orders.map((order) => (
            <li key={order.ref} className="rounded-3xl bg-surface p-5 ring-1 ring-line">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <Link to="/order/$ref" params={{ ref: order.ref }} className="font-display text-3xl">
                  {order.ref}
                </Link>
                <p className="font-bold tabular-nums">{cedis(order.total)}</p>
              </div>
              <p className="mt-1 text-sm text-muted">
                {order.customer.name} · {order.customer.phone} · {methodLabel(order.payment.method)}
              </p>
              <ul className="mt-2 text-sm">
                {order.lines.map((line) => (
                  <li key={`${order.ref}-${line.slug}-${line.variantName}`}>
                    {line.qty} × {lineTitle(line)}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">
                Mark money received only when the MoMo SMS or the app shows this amount and {order.ref}. A WhatsApp screenshot can be edited.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {statuses.map((status) => (
                  <button
                    key={status.id}
                    type="button"
                    aria-pressed={order.status === status.id}
                    onClick={() => setStatus(order.ref, status.id)}
                    className={
                      order.status === status.id
                        ? "h-11 rounded-full bg-ink px-3 text-sm font-semibold text-paper"
                        : `${btnGhost} h-11 px-3`
                    }
                  >
                    {status.label}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
