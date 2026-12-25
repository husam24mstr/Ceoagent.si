import { describe, expect, it, vi } from "vitest";
import { submitWaitlist, waitlistSchema } from "@/lib/waitlist";

describe("Waitlist", () => {
  it("accepts founders, executives, and agencies", () => {
    for (const audience of ["founder", "executive", "agency"]) {
      expect(waitlistSchema.safeParse({ name: "Acme", email: "a@example.com", audience }).success).toBe(true);
    }
  });
  it("rejects malformed email and unknown audiences", () => {
    expect(waitlistSchema.safeParse({ name: "Acme", email: "invalid", audience: "founder" }).success).toBe(false);
    expect(waitlistSchema.safeParse({ name: "Acme", email: "a@example.com", audience: "buyer" }).success).toBe(false);
  });
  it("reports not_configured instead of faking storage", async () => {
    await expect(submitWaitlist({ name: "Acme", email: "a@example.com", audience: "founder" }, {})).resolves.toEqual({ status: "not_configured" });
  });
  it("stores through the Supabase REST endpoint when configured", async () => {
    const fetchImpl = vi.fn(async () => new Response(null, { status: 201 }));
    const result = await submitWaitlist(
      { name: "Acme", email: "a@example.com", audience: "agency" },
      { url: "https://example.supabase.co", publishableKey: "publishable" },
      fetchImpl as unknown as typeof fetch,
    );
    expect(result).toEqual({ status: "stored" });
    expect(fetchImpl).toHaveBeenCalledWith("https://example.supabase.co/rest/v1/waitlist_signups", expect.objectContaining({ method: "POST" }));
  });
  it("reports storage failures honestly", async () => {
    const fetchImpl = vi.fn(async () => new Response(null, { status: 500 }));
    const result = await submitWaitlist(
      { name: "Acme", email: "a@example.com", audience: "executive" },
      { url: "https://example.supabase.co", publishableKey: "publishable" },
      fetchImpl as unknown as typeof fetch,
    );
    expect(result).toEqual({ status: "error" });
  });
});
