import { describe, expect, it, vi } from "vitest";
import { subscriptionTiers, acquisitionTier, acquisitionDestination, offerDestination } from "@/lib/pricing";
import { exportBoardDeck } from "@/lib/board-deck";

describe("Pricing rules", () => {
  const price = (name: string) => subscriptionTiers.find(t => t.name === name)?.monthlyUSD;
  it("prices Starter at 29 USD/mo", () => expect(price("Starter")).toBe(29));
  it("prices Pro at 59 USD/mo", () => expect(price("Pro")).toBe(59));
  it("prices Enterprise at 99 USD/mo", () => expect(price("Enterprise")).toBe(99));
  it("links the acquisition CTA to the Dynadot listing", () => {
    expect(acquisitionTier.cta).toBe("Acquire Project & Domain");
    expect(acquisitionDestination).toBe("https://www.dynadot.com/market/user-listings/ceoagent.si");
  });
  it("keeps private offers going to the contact email", () => expect(offerDestination).toBe("mailto:houssamlahrazli16@gmail.com"));
  it("opens native browser printing for a board report", () => {
    const print = vi.spyOn(window, "print").mockImplementation(() => undefined);
    exportBoardDeck();
    expect(print).toHaveBeenCalledOnce();
    print.mockRestore();
  });
});
