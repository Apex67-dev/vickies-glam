import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cartCount, cartSubtotal, lineTitle, useHydrated, useShopStore } from "@/lib/shop-store";
import { cedis } from "@/lib/format";
import { shopLinks, publishedShop } from "@/lib/shop-public";
import { imageUrl } from "@/lib/cdn";
import { btnPrimary } from "@/components/ui";

const nav = [
  { to: "/about", label: "About" },
  { to: "/shop", label: "Shop" },
  { to: "/packages", label: "Sets" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const hydrated = useHydrated();
  const cart = useShopStore((state) => state.cart);
  const setCartOpen = useShopStore((state) => state.setCartOpen);
  const count = hydrated ? cartCount(cart) : 0;
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:h-[4.5rem] sm:gap-4 sm:px-5">
        <Link to="/" className="mr-auto flex min-w-0 items-center gap-2 sm:gap-3" aria-label="Vickie's Glam Cosmetics, home">
          <img src={imageUrl("/mark.png")} alt="" className="h-9 w-auto shrink-0 sm:h-11" />
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-display text-2xl leading-none tracking-tight sm:text-[1.7rem]">Vickie's Glam</span>
            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted sm:mt-1 sm:text-[10px] sm:tracking-[0.28em]">Cosmetics</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Shop">
          {nav.map((item) => {
            const current = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={current ? "page" : undefined}
                className={
                  current
                    ? "inline-flex h-11 items-center rounded-full px-3 text-sm font-semibold text-primary"
                    : "inline-flex h-11 items-center rounded-full px-3 text-sm font-semibold text-ink"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-line md:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <button
          type="button"
          className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface ring-1 ring-line"
          aria-label={count ? `Open bag, ${count} pieces` : "Open bag"}
          onClick={() => setCartOpen(true)}
        >
          <ShoppingBag className="h-5 w-5" aria-hidden />
          {count > 0 ? (
            <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-paper tabular-nums">
              {count}
            </span>
          ) : null}
        </button>
      </div>
      {menuOpen ? (
        <nav className="border-t border-line px-4 py-2 md:hidden" aria-label="Shop">
          {nav.map((item) => (
            <Link key={item.to} to={item.to} className="flex h-12 items-center text-base font-semibold text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1fr_1.4fr] md:items-start">
        <div>
          <p className="font-display text-4xl leading-none">Vickie's Glam</p>
          <p className="mt-2 text-sm text-muted">Cosmetics · {publishedShop.location}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">Beauty at Its Best. Lip gloss and finishing pieces, priced in Ghana cedis.</p>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">Shop</p>
            <div className="mt-2 flex flex-col gap-2 text-sm font-semibold">
              <Link to="/shop" className="text-ink">
                All pieces
              </Link>
              <Link to="/packages" className="text-ink">
                Sets
              </Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">The shop</p>
            <div className="mt-2 flex flex-col gap-2 text-sm font-semibold">
              <Link to="/about" className="text-ink">
                About us
              </Link>
              <Link to="/contact" className="text-ink">
                Contact us
              </Link>
            </div>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">Reach us</p>
            <div className="mt-2 flex flex-col gap-2 text-sm">
              {shopLinks().map((item) => (
                <a
                  key={item.id}
                  className="font-semibold break-words text-ink"
                  href={item.href}
                  aria-label={item.id === "phone" ? `Call ${item.label}` : `${item.title} ${item.label}`}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.title}
                  {item.id === "phone" || item.id === "gmail" || item.id === "email" || item.id === "instagram" || item.id === "snapchat" ? ` ${item.label}` : ""}
                </a>
              ))}
            </div>
            <Link to="/desk" className="mt-2 inline-flex text-sm text-muted">
              Order desk
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs tracking-wide text-muted">
          © {new Date().getFullYear()} Vickie's Glam Cosmetics. {publishedShop.location}.
        </p>
      </div>
    </footer>
  );
}

export function CartDrawer() {
  const open = useShopStore((state) => state.cartOpen);
  const setCartOpen = useShopStore((state) => state.setCartOpen);
  const cart = useShopStore((state) => state.cart);
  const setQty = useShopStore((state) => state.setQty);
  const removeItem = useShopStore((state) => state.removeItem);
  const hydrated = useHydrated();
  const lines = hydrated ? cart : [];
  const total = cartSubtotal(lines);

  return (
    <Dialog.Root open={open} onOpenChange={setCartOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-surface shadow-xl">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Dialog.Title className="font-display text-3xl">Your bag</Dialog.Title>
            <Dialog.Close className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-line" aria-label="Close bag">
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>
          {lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-start justify-center px-5">
              <p className="font-display text-3xl">Nothing in here yet</p>
              <p className="mt-2 text-muted">Each gloss, liner and extra is added on its own.</p>
              <Dialog.Close asChild>
                <Link to="/shop" className={`${btnPrimary} mt-6`}>
                  See the pieces
                </Link>
              </Dialog.Close>
            </div>
          ) : (
            <>
              <ul className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                {lines.map((item) => (
                  <li key={item.key} className="flex gap-3">
                    <img src={item.image} alt="" className="h-20 w-20 rounded-2xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold leading-tight">{lineTitle(item)}</p>
                      {item.note ? <p className="mt-1 text-sm text-muted">{item.note}</p> : null}
                      <p className="mt-1 text-sm font-bold tabular-nums">{cedis(item.unitPrice)}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-line"
                          aria-label={`Fewer ${lineTitle(item)}`}
                          onClick={() => setQty(item.key, item.qty - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold tabular-nums">{item.qty}</span>
                        <button
                          type="button"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-line"
                          aria-label={`More ${lineTitle(item)}`}
                          onClick={() => setQty(item.key, item.qty + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full text-muted"
                          aria-label={`Remove ${lineTitle(item)}`}
                          onClick={() => removeItem(item.key)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-line px-5 py-4">
                <div className="mb-3 flex items-center justify-between font-semibold">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{cedis(total)}</span>
                </div>
                <Dialog.Close asChild>
                  <Link to="/checkout" className={`${btnPrimary} w-full`}>
                    Checkout · {cedis(total)}
                  </Link>
                </Dialog.Close>
                <p className="mt-2 text-center text-xs text-muted">The order goes out only after the payment is confirmed.</p>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
