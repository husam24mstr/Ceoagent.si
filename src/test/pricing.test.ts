import { describe, expect, it, vi } from "vitest";
import { subscriptionTiers, waitlistDestination } from "@/lib/pricing";
import { exportBoardDeck } from "@/lib/board-deck";

describe("Pricing rules", () => {
  const price = (name: string) => subscriptionTiers.find((t) => t.name === name)?.monthlyUSD;
  it("prices Starter at 29 USD/mo", () => expect(price("Starter")).toBe(29));
  it("prices Pro at 59 USD/mo", () => expect(price("Pro")).toBe(59));
  it("prices Enterprise at 99 USD/mo", () => expect(price("Enterprise")).toBe(99));
  it("starts checkout for every paid tier (waitlist stays secondary)", () => {
    expect(waitlistDestination).toBe("/#waitlist");
    expect(subscriptionTiers.map((t) => t.plan)).toEqual(["starter", "pro", "enterprise"]);
    expect(subscriptionTiers.map((t) => t.cta)).toEqual([
      "Start Starter",
      "Start Pro",
      "Start Enterprise",
    ]);
  });
  it("advertises the enforced memo limits", () => {
    expect(subscriptionTiers[0]?.features[0]).toContain("30 decision memos");
    expect(subscriptionTiers[1]?.features[0]).toContain("150 decision memos");
    expect(subscriptionTiers[2]?.features[0]).toContain("500 decision memos");
  });
  it("marks not-yet-live enterprise features as planned", () => {
    const enterprise = subscriptionTiers.find((t) => t.name === "Enterprise");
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
