import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { areas, payMethods, type PayMethod } from "@/lib/catalog";
import { cedis, isGhPhone, prettyPhone } from "@/lib/format";
import {
  cartSubtotal,
  lineTitle,
  payoutFrom,
  useHydrated,
  useShopStore,
  type ShopOrder,
} from "@/lib/shop-store";
import { btnPrimary, fieldClass } from "@/components/ui";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout · Vickie's Glam" }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const hydrated = useHydrated();
  const cart = useShopStore((state) => state.cart);
  const settings = useShopStore((state) => state.settings);
  const placeOrder = useShopStore((state) => state.placeOrder);
  const navigate = useNavigate();
  const lines = hydrated ? cart : [];
  const payout = payoutFrom(settings);
  const subtotal = cartSubtotal(lines);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [areaId, setAreaId] = useState("");
  const [method, setMethod] = useState<PayMethod | "">("");
  const [payerPhone, setPayerPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const area = areas.find((item) => item.id === areaId);
  const fee = !area || area.zone === "pickup" ? 0 : area.zone === "accra" ? payout.accraFee : payout.outsideFee;
  const total = subtotal + fee;

  if (!hydrated) {
    return (
      <main id="main" className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="font-display text-5xl">Checkout</h1>
        <p className="mt-3 text-muted">Opening your bag…</p>
      </main>
    );
  }

  if (lines.length === 0) {
    return (
      <main id="main" className="mx-auto max-w-lg px-5 py-20">
        <h1 className="font-display text-5xl">Your bag is empty</h1>
        <p className="mt-3 text-muted">Choose a piece first, then come back to pay.</p>
        <Link to="/shop" className={`${btnPrimary} mt-6`}>
          Browse pieces
        </Link>
      </main>
    );
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Add the name for the order.";
    if (!isGhPhone(phone)) next.phone = "Use a Ghana number, like 024 000 0000.";
    if (!area) next.area = "Choose pickup or a delivery area.";
    if (!method) next.method = "Choose how you will pay.";
    if (method && method !== "collection" && !isGhPhone(payerPhone)) {
      next.payerPhone = "Add the Mobile Money number you will send from.";
    }
    setErrors(next);
    if (Object.keys(next).length || !area || !method) return;

    const draft: Omit<ShopOrder, "ref" | "createdAt" | "status"> = {
      lines: lines.map((line) => ({
        slug: line.slug,
        name: line.name,
        variantName: line.variantName,
        unitPrice: line.unitPrice,
        qty: line.qty,
        note: line.note,
        image: line.image,
      })),
      customer: { name: name.trim(), phone: prettyPhone(phone), note: note.trim() },
      fulfilment: { areaLabel: area.label, zone: area.zone, fee },
      payment: {
        method,
        payerPhone: method === "collection" ? "" : prettyPhone(payerPhone),
      },
      payout: {
        momoNumber: prettyPhone(payout.momoNumber),
        momoName: payout.momoName,
        whatsapp: payout.whatsapp,
      },
      subtotal,
      total,
    };
    const ref = placeOrder(draft);
    void navigate({ to: "/order/$ref", params: { ref } });
  }

  return (
    <main id="main" className="mx-auto grid max-w-6xl gap-8 px-5 py-8 lg:grid-cols-[1fr_20rem]">
      <form onSubmit={submit} className="space-y-8" noValidate>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Checkout</p>
          <h1 className="mt-1 font-display text-5xl">Where should it go?</h1>
        </div>

        <fieldset className="space-y-3">
          <legend className="font-display text-3xl">Your details</legend>
          <label className="block text-sm font-semibold" htmlFor="name">
            Name
            <input id="name" value={name} onChange={(event) => setName(event.target.value)} className={`${fieldClass} mt-1`} autoComplete="name" />
          </label>
          {errors.name ? <p className="text-sm font-semibold text-primary">{errors.name}</p> : null}
          <label className="block text-sm font-semibold" htmlFor="phone">
            Phone
            <input
              id="phone"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={`${fieldClass} mt-1`}
              inputMode="tel"
              autoComplete="tel"
              placeholder="024 000 0000"
            />
          </label>
          {errors.phone ? <p className="text-sm font-semibold text-primary">{errors.phone}</p> : null}
          <label className="block text-sm font-semibold" htmlFor="note">
            Note for Vickie
            <textarea id="note" value={note} maxLength={200} onChange={(event) => setNote(event.target.value)} className={`${fieldClass} mt-1 h-24 py-3`} />
          </label>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="font-display text-3xl">Pickup or delivery</legend>
          <label className="block text-sm font-semibold" htmlFor="area">
            Area
            <select id="area" value={areaId} onChange={(event) => setAreaId(event.target.value)} className={`${fieldClass} mt-1`}>
              <option value="">Choose</option>
              {areas.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          {errors.area ? <p className="text-sm font-semibold text-primary">{errors.area}</p> : null}
          <p className="text-sm text-muted">
            {area?.zone === "pickup" || !area
              ? "Pickup in Accra is free."
              : area.zone === "accra"
                ? `Delivery in Accra is ${cedis(payout.accraFee)}.`
                : `Delivery outside Accra is ${cedis(payout.outsideFee)}.`}
          </p>
        </fieldset>

        <fieldset>
          <legend className="font-display text-3xl">How you will pay</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {payMethods.map((item) => {
              const selected = method === item.id;
              const label = item.id === "collection" && area && area.zone !== "pickup" ? "Pay on delivery" : item.id === "collection" ? "Pay when I collect" : item.label;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setMethod(item.id)}
                  className={
                    selected
                      ? "rounded-2xl bg-ink px-4 py-3 text-left text-paper"
                      : "rounded-2xl bg-surface px-4 py-3 text-left ring-1 ring-line"
                  }
                >
                  <span className="block font-semibold">{label}</span>
                  <span className={selected ? "mt-1 block text-sm text-blush" : "mt-1 block text-sm text-muted"}>{item.hint}</span>
                </button>
              );
            })}
          </div>
          {errors.method ? <p className="mt-2 text-sm font-semibold text-primary">{errors.method}</p> : null}
          {method && method !== "collection" ? (
            <label className="mt-4 block text-sm font-semibold" htmlFor="payer">
              MoMo number you will send from
              <input
                id="payer"
                value={payerPhone}
                onChange={(event) => setPayerPhone(event.target.value)}
                className={`${fieldClass} mt-1`}
                inputMode="tel"
                placeholder="024 000 0000"
              />
            </label>
          ) : null}
          {errors.payerPhone ? <p className="mt-2 text-sm font-semibold text-primary">{errors.payerPhone}</p> : null}
          {method && method !== "collection" ? (
            <p className="mt-3 text-sm text-muted">
              {payout.momoNumber
                ? `Pay MoMo. Send ${cedis(total)} to ${prettyPhone(payout.momoNumber)}. The name is ${payout.momoName}, Vickie's Glam Cosmetics. The reference appears on the next screen.`
                : "Vickie will confirm the wallet on the next screen if a number is not published yet. Your reference still ties the payment to this order."}
            </p>
          ) : null}
        </fieldset>

        <button type="submit" className={`${btnPrimary} w-full sm:w-auto`}>
          Place order · {cedis(total)}
        </button>
      </form>

      <aside className="h-fit rounded-3xl bg-surface p-5 ring-1 ring-line">
        <h2 className="font-display text-3xl">This order</h2>
        <ul className="mt-4 space-y-3">
          {lines.map((line) => (
            <li key={line.key} className="flex justify-between gap-3 text-sm">
              <span>
                {line.qty} × {lineTitle(line)}
                {line.note ? <span className="block text-muted">{line.note}</span> : null}
              </span>
              <span className="shrink-0 tabular-nums">{cedis(line.unitPrice * line.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="tabular-nums">{cedis(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Delivery</dt>
            <dd className="tabular-nums">{cedis(fee)}</dd>
          </div>
          <div className="flex justify-between pt-2 text-base font-bold">
            <dt>You pay</dt>
            <dd className="tabular-nums">{cedis(total)}</dd>
          </div>
        </dl>
      </aside>
    </main>
  );
}
