import { describe, expect, it } from "vitest";
import { orderMessage, whatsappLink } from "@/lib/site";

describe("WhatsApp links", () => {
  it("builds the order message for a product", () => {
    expect(orderMessage("Photo Album")).toBe("Hi, I want to order: Photo Album");
  });

  it("points every link at the shop's WhatsApp number with the message", () => {
    const url = new URL(whatsappLink(orderMessage("Xerox & Printing")));
    expect(url.origin + url.pathname).toBe("https://wa.me/919787978093");
    expect(url.searchParams.get("text")).toBe("Hi, I want to order: Xerox & Printing");
  });
});
