import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, Navigation, Phone } from "lucide-react";

import {
  ADDRESS,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  PRODUCTS,
  TIMINGS,
  orderMessage,
  whatsappLink,
} from "@/lib/site";
import { ApertureGraphic, FilmStripDivider, SectionBackdrop } from "@/components/site-decor";
import filmReels from "@/assets/film-reels.jpg.asset.json";
import lensCloseup from "@/assets/lens-closeup.jpg.asset.json";
import printedPhotos from "@/assets/printed-photos.jpg.asset.json";
import vintageCamera from "@/assets/vintage-film-camera.jpg.asset.json";

const TITLE = "Pavalam Studio & Xerox | Photo Studio in Erode";
const DESCRIPTION =
  "Photo albums, photo frames, calendars, tea cups, pendrives, xerox and printing in Erode. Order an album and get a photo frame and calendar free.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV_LINKS = [
  { href: "#offer", label: "Offer" },
  { href: "#products", label: "Products" },
  { href: "#contact", label: "Contact" },
];

const GENERAL_CHAT = whatsappLink("Hi, I would like to place an order.");
const OFFER_CHAT = whatsappLink(
  "Hi, I want to order an Album and claim the FREE Photo Frame & Calendar offer.",
);

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.5 4.2c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.23-.17-.48-.29-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23a7.5 7.5 0 0 1-1.38-1.72c-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.49-.4-.42-.56-.43h-.45Z" />
    </svg>
  );
}

function WhatsAppButton({
  href,
  children,
  size = "md",
}: {
  href: string;
  children: React.ReactNode;
  size?: "sm" | "md";
}) {
  const sizing = size === "sm" ? "px-4 py-2 text-sm" : "px-6 py-3.5 text-base";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-whatsapp font-bold text-whatsapp-foreground transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp ${sizing}`}
    >
      <WhatsAppIcon className="size-5" />
      {children}
    </a>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 md:flex md:justify-between">
            <a
              href="#top"
              className="min-w-0 font-display text-xs leading-tight font-extrabold tracking-[0.06em] text-primary sm:text-base sm:tracking-[0.12em]"
            >
              PAVALAM STUDIO &amp; XEROX
            </a>
            <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <WhatsAppButton href={GENERAL_CHAT} size="sm">
              WhatsApp
            </WhatsAppButton>
          </div>
          <nav aria-label="Sections" className="flex gap-6 border-t border-border py-2.5 md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <img
            src={lensCloseup.url}
            alt=""
            fetchPriority="high"
            width={1600}
            height={1120}
            className="absolute inset-0 -z-10 size-full scale-105 object-cover blur-[3px]"
          />
          <div className="absolute inset-0 -z-10 bg-overlay/65" aria-hidden="true" />
          <div
            className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-b from-transparent to-background"
            aria-hidden="true"
          />
          <ApertureGraphic className="pointer-events-none absolute -top-12 -right-20 -z-10 size-72 text-primary opacity-25 lg:hidden" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted-foreground">
                <MapPin className="size-3.5 text-primary" />
                Erode, Tamil Nadu
              </p>
              <h1 className="mt-6 font-display text-[2.6rem] leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                Pavalam Studio <span className="text-gradient">&amp; Xerox</span>
              </h1>
              <p className="mt-5 max-w-md text-lg text-muted-foreground sm:text-xl">
                Your memories, printed beautifully
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton href={GENERAL_CHAT}>Order on WhatsApp</WhatsAppButton>
                <a
                  href="#products"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 px-6 py-3.5 text-base font-bold text-primary transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10"
                >
                  See Products
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>

            <div
              className="relative mx-auto hidden h-80 w-full max-w-sm lg:block"
              aria-hidden="true"
            >
              <ApertureGraphic className="absolute top-1/2 left-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 text-primary opacity-45" />
              {[
                { emoji: "📖", label: "Albums", cls: "left-0 top-6 -rotate-8" },
                { emoji: "🖼️", label: "Frames", cls: "right-0 top-0 rotate-6" },
                {
                  emoji: "☕",
                  label: "Tea cups",
                  cls: "left-1/2 top-32 -translate-x-1/2 rotate-2",
                },
              ].map((print) => (
                <div
                  key={print.label}
                  className={`absolute w-40 rounded-2xl border border-border bg-card p-3 pb-4 shadow-card transition-transform duration-300 hover:scale-105 ${print.cls}`}
                >
                  <div className="flex aspect-square items-center justify-center rounded-xl bg-offer text-6xl">
                    {print.emoji}
                  </div>
                  <p className="mt-3 text-center text-sm font-medium text-muted-foreground">
                    {print.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FilmStripDivider />

        {/* Offer */}
        <section id="offer" className="relative isolate px-4 py-16 sm:px-6 sm:py-20">
          <SectionBackdrop src={filmReels.url} width={1600} height={1067} />
          <div className="bg-offer relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-6 py-10 text-primary-foreground shadow-glow sm:px-12 sm:py-14">
            <div
              className="pointer-events-none absolute -top-10 -right-6 text-[11rem] leading-none opacity-15 select-none"
              aria-hidden="true"
            >
              🎁
            </div>
            <div className="relative max-w-2xl">
              <p className="inline-block rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-bold tracking-[0.14em] uppercase">
                Special offer
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight font-extrabold text-balance sm:text-5xl">
                Order an Album, get a Photo Frame &amp; Calendar FREE!
              </h2>
              <p className="mt-4 text-base font-medium opacity-85 sm:text-lg">
                We also make photo tea cups and photo pendrives. Photo Frame and Photo Calendar are
                free with every album.
              </p>
              <a
                href={OFFER_CHAT}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-primary-foreground px-6 py-3.5 font-bold text-primary transition duration-200 hover:-translate-y-0.5 hover:shadow-card"
              >
                <WhatsAppIcon className="size-5" />
                Claim on WhatsApp
              </a>
            </div>
          </div>
        </section>

        <FilmStripDivider />

        {/* Products */}
        <section id="products" className="relative isolate">
          <SectionBackdrop src={printedPhotos.url} width={1600} height={1011} />
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <p className="text-sm font-bold tracking-[0.16em] text-primary uppercase">Products</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              What we make for you
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {PRODUCTS.map((product) => (
                <li key={product.name}>
                  <a
                    href={whatsappLink(orderMessage(product.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order ${product.name} on WhatsApp`}
                    className="group flex h-full flex-col rounded-3xl border border-border bg-card/90 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                        aria-hidden="true"
                      >
                        {product.emoji}
                      </span>
                      {product.free ? (
                        <span className="bg-offer rounded-full px-3 py-1 text-xs font-bold text-primary-foreground">
                          FREE with album
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-5 font-display text-xl font-extrabold">{product.name}</h3>
                    <p className="mt-2 grow text-sm leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                      Order now
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FilmStripDivider />

        {/* Contact */}
        <section id="contact" className="relative isolate">
          <SectionBackdrop src={vintageCamera.url} width={1600} height={1200} />
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <p className="text-sm font-bold tracking-[0.16em] text-primary uppercase">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Visit or message us
            </h2>
            <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-3xl border border-border bg-card/90 p-6 backdrop-blur-sm sm:p-8">
                <dl className="space-y-6">
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                      <MapPin className="size-5" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                        Address
                      </dt>
                      <dd className="mt-1 leading-relaxed">{ADDRESS}</dd>
                    </div>
                  </div>
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Clock className="size-5" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                        Timings
                      </dt>
                      <dd className="mt-1">{TIMINGS}</dd>
                    </div>
                  </div>
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Phone className="size-5" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                        Phone
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`tel:${PHONE_TEL}`}
                          className="font-bold transition-colors hover:text-primary"
                        >
                          {PHONE_DISPLAY}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
                <div className="mt-8">
                  <WhatsAppButton href={GENERAL_CHAT}>Chat on WhatsApp</WhatsAppButton>
                </div>
              </div>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex min-h-56 flex-col justify-end overflow-hidden rounded-3xl border border-border bg-card/90 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow sm:p-8"
              >
                <div
                  className="hero-glow pointer-events-none absolute inset-0 opacity-80"
                  aria-hidden="true"
                />
                <span className="bg-offer relative flex size-14 items-center justify-center rounded-2xl text-primary-foreground transition-transform duration-300 group-hover:scale-110">
                  <Navigation className="size-6" />
                </span>
                <h3 className="relative mt-5 font-display text-2xl font-extrabold">
                  Get Directions
                </h3>
                <p className="relative mt-1 text-sm text-muted-foreground">
                  Open our shop location in Google Maps
                </p>
                <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                  Open map
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <FilmStripDivider />

      <footer>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-center text-sm text-muted-foreground sm:flex-row sm:px-6 sm:text-left">
          <p className="font-display font-extrabold tracking-[0.12em] text-foreground">
            PAVALAM STUDIO &amp; XEROX
          </p>
          <p>© 2026 Pavalam Studio &amp; Xerox, Erode. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
