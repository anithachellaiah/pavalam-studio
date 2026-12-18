// Business details and WhatsApp link helpers for Pavalam Studio & Xerox.
export const WHATSAPP_NUMBER = "919787978093";
export const PHONE_DISPLAY = "+91 97879 78093";
export const PHONE_TEL = "+919787978093";
export const MAPS_URL = "https://maps.app.goo.gl/hm8923fQtV28mD1W8";
export const ADDRESS = "Hospital Street, Sathy Main Road, Elathur Chettipalayam, Erode - 638 458";
export const TIMINGS = "7:00 AM - 9:00 PM";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function orderMessage(product: string): string {
  return `Hi, I want to order: ${product}`;
}

export type Product = {
  name: string;
  emoji: string;
  description: string;
  free?: boolean;
};

export const PRODUCTS: Product[] = [
  { name: "Photo Album", emoji: "📖", description: "Wedding, birthday and family albums with rich, lasting prints." },
  { name: "Photo Tea Cup", emoji: "☕", description: "Your favourite photo printed on a cup. A lovely gift." },
  { name: "Photo Pendrive", emoji: "💾", description: "Custom pendrive with your photo, loaded with your memories." },
  { name: "Photo Calendar", emoji: "🗓️", description: "A year of your best moments on the wall.", free: true },
  { name: "Photo Frame", emoji: "🖼️", description: "Framed prints ready to hang at home.", free: true },
  { name: "Xerox & Printing", emoji: "🖨️", description: "Quick xerox, colour prints and document printing." },
];
