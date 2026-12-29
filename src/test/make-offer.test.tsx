import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SiteFooter } from "@/components/site-footer";
import { domainOfferSchema, submitDomainOffer } from "@/lib/domain-offer";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("Make an offer", () => {
  it("validates name/email and optional amount/currency", () => {
    expect(domainOfferSchema.safeParse({ name: "Acme", email: "a@example.com" }).success).toBe(
      true,
    );
    expect(
      domainOfferSchema.safeParse({
        name: "Acme",
        email: "a@example.com",
        offerAmount: "25,000",
        currency: "EUR",
        message: "Interested.",
      }).success,
    ).toBe(true);
    expect(domainOfferSchema.safeParse({ name: "", email: "a@example.com" }).success).toBe(false);
    expect(domainOfferSchema.safeParse({ name: "Acme", email: "invalid" }).success).toBe(false);
    expect(
      domainOfferSchema.safeParse({ name: "Acme", email: "a@example.com", offerAmount: "-5" })
        .success,
    ).toBe(false);
    expect(
      domainOfferSchema.safeParse({ name: "Acme", email: "a@example.com", currency: "MAD" })
        .success,
    ).toBe(false);
  });

  it("stores through Supabase REST with the domain_offers payload", async () => {
    const fetchImpl = vi.fn(async () => new Response(null, { status: 201 }));
    const result = await submitDomainOffer(
      {
        name: "Acme",
        email: "a@example.com",
        offerAmount: "25000",
        currency: "USD",
        message: "Hi",
      },
      { url: "https://example.supabase.co", publishableKey: "publishable" },
      fetchImpl as unknown as typeof fetch,
    );
    expect(result).toEqual({ status: "stored" });
    expect(fetchImpl).toHaveBeenCalledWith(
      "https://example.supabase.co/rest/v1/domain_offers",
      expect.objectContaining({ method: "POST" }),
    );
    const body = JSON.parse((fetchImpl.mock.calls[0][1] as RequestInit).body as string);
    expect(body).toEqual({
      name: "Acme",
      email: "a@example.com",
      offer_amount: 25000,
      currency: "USD",
      message: "Hi",
      source: "website",
    });
  });

  it("reports not_configured and storage failures honestly", async () => {
    await expect(submitDomainOffer({ name: "Acme", email: "a@example.com" }, {})).resolves.toEqual({
      status: "not_configured",
    });
    const fetchImpl = vi.fn(async () => new Response(null, { status: 404 }));
    await expect(
      submitDomainOffer(
        { name: "Acme", email: "a@example.com" },
        { url: "https://example.supabase.co", publishableKey: "publishable" },
        fetchImpl as unknown as typeof fetch,
      ),
    ).resolves.toEqual({ status: "error" });
  });

  it("footer Make an offer links to /make-offer, not mailto, with no asking price", () => {
    render(<SiteFooter />);
    const link = screen.getByText("Make an offer").closest("a");
    expect(link).toHaveAttribute("href", "/make-offer");
    const page = source("src/routes/make-offer.tsx");
    const form = source("src/components/offer-form.tsx");
    expect(page).toContain("sitemap: true");
    expect(page).toContain("CONTACT_EMAIL");
    expect(form).toContain("Offer received");
    expect(form).toContain("could not store your offer");
    for (const text of [page, form, source("src/components/site-footer.tsx")]) {
      expect(text).not.toMatch(/\$\s?\d|asking price|minimum offer/i);
    }
  });

  it("migration is insert-only RLS", () => {
    const sql = source("supabase/migrations/20261229160000_domain_offers.sql");
    expect(sql).toContain("create table if not exists public.domain_offers");
    expect(sql).toContain("enable row level security");
    expect(sql).toContain("for insert");
    expect(sql).not.toMatch(/for select|for update|for delete/);
  });
});
