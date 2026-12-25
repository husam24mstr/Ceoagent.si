import { describe, expect, it, vi } from "vitest";
import { subscriptionTiers, waitlistDestination } from "@/lib/pricing";
import { exportBoardDeck } from "@/lib/board-deck";

describe("Pricing rules", () => {
  const price = (name: string) => subscriptionTiers.find(t => t.name === name)?.monthlyUSD;
  it("prices Starter at 29 USD/mo", () => expect(price("Starter")).toBe(29));
  it("prices Pro at 59 USD/mo", () => expect(price("Pro")).toBe(59));
  it("prices Enterprise at 99 USD/mo", () => expect(price("Enterprise")).toBe(99));
  it("sends every tier CTA to the waitlist", () => {
    expect(waitlistDestination).toBe("/#waitlist");
    expect(subscriptionTiers.map(t => t.cta)).toEqual(["Join the waitlist", "Join the waitlist", "Talk to us"]);
  });
  it("marks not-yet-live enterprise features as planned", () => {
    const enterprise = subscriptionTiers.find(t => t.name === "Enterprise");
    expect(enterprise?.features.join(" ")).toContain("(planned)");
    expect(enterprise?.features.join(" ")).not.toContain("SAP");
  });
  it("opens native browser printing for a board report", () => {
    const print = vi.spyOn(window, "print").mockImplementation(() => undefined);
    exportBoardDeck();
    expect(print).toHaveBeenCalledOnce();
    print.mockRestore();
  });
});
