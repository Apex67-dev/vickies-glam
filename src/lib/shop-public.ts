import { prettyPhone, whatsappDigits } from "@/lib/format";

/** Numbers baked into the shop so every customer sees them. */
export const publishedShop = {
  whatsapp: "0547692549",
  momoNumber: "0547692549",
  momoName: "Victoria Kwao",
  instagram: "vickielipgloss",
  snapchat: "vickie.xxxx",
  email: "vickiesglam25@gmail.com",
  location: "Madina, Ashaley Botwe",
  accraFee: 20,
  outsideFee: 45,
};

export type ShopLink = {
  id: "phone" | "whatsapp" | "gmail" | "email" | "instagram" | "snapchat";
  title: string;
  label: string;
  href: string;
  external: boolean;
};

/** One set of links for the footer and the contact page. */
export function shopLinks(): ShopLink[] {
  const ig = publishedShop.instagram.replace(/^@/, "").trim();
  const snap = publishedShop.snapchat.replace(/^@/, "").trim();
  const wa = whatsappDigits(publishedShop.whatsapp);
  const hello = encodeURIComponent("Hello Vickie's Glam,");
  return [
    {
      id: "phone",
      title: "Call",
      label: prettyPhone(publishedShop.whatsapp),
      href: `tel:+${wa}`,
      external: false,
    },
    {
      id: "whatsapp",
      title: "WhatsApp",
      label: "Message the shop",
      href: `https://wa.me/${wa}?text=${hello}`,
      external: true,
    },
    {
      id: "gmail",
      title: "Gmail",
      label: publishedShop.email,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(publishedShop.email)}`,
      external: true,
    },
    {
      id: "email",
      title: "Email",
      label: publishedShop.email,
      href: `mailto:${publishedShop.email}`,
      external: false,
    },
    {
      id: "instagram",
      title: "Instagram",
      label: `@${ig}`,
      href: `https://www.instagram.com/${ig}/`,
      external: true,
    },
    {
      id: "snapchat",
      title: "Snapchat",
      label: snap,
      href: `https://www.snapchat.com/add/${snap}`,
      external: true,
    },
  ];
}
