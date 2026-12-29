import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/lib/brand";
import { domainOfferSchema, submitDomainOffer } from "@/lib/domain-offer";

export function OfferForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "stored" | "not_configured" | "error"
  >("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const input = {
      name: data.get("name"),
      email: data.get("email"),
      offerAmount: data.get("offerAmount") ?? "",
      currency: data.get("currency") ?? "USD",
      message: data.get("message") ?? "",
      source: "make-offer",
      companyWebsite: data.get("companyWebsite") ?? "",
    };
    const parsed = domainOfferSchema.safeParse(input);
    if (!parsed.success) {
      setErrors(
        Object.fromEntries(
          parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message]),
        ),
      );
      setStatus("idle");
      return;
    }
    setErrors({});
    setStatus("submitting");
    const result = await submitDomainOffer(parsed.data);
    setStatus(result.status);
    if (result.status === "stored") form.reset();
  }

  const fieldClass = "glass-input h-12 w-full min-w-0 rounded-md px-4 text-base";

  if (status === "stored") {
    return (
      <div role="status" className="rounded-xl border border-border bg-card p-8 text-left">
        <CheckCircle2 className="h-8 w-8 text-primary" />
        <h2 className="mt-4 text-2xl font-semibold">Offer received</h2>
        <p className="mt-2 text-muted-foreground">
          Thank you — your offer for ceoagent.si has been recorded. We will reply to the email
          address you provided.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-label="Make an offer form"
      className="rounded-xl border border-border bg-card p-6 text-left sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="offer-name" className="mb-2 block text-sm font-medium text-foreground">
            Name / Company
          </label>
          <input
            id="offer-name"
            name="name"
            type="text"
            autoComplete="organization"
            maxLength={150}
            required
            aria-invalid={Boolean(errors.name)}
            className={fieldClass}
          />
          {errors.name && <p className="mt-2 text-sm font-medium text-gold">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="offer-email" className="mb-2 block text-sm font-medium text-foreground">
            Email
          </label>
          <input
            id="offer-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={Boolean(errors.email)}
            className={fieldClass}
          />
          {errors.email && <p className="mt-2 text-sm font-medium text-gold">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="offer-amount" className="mb-2 block text-sm font-medium text-foreground">
            Offer amount <span className="text-muted-foreground">(optional)</span>
          </label>
          <input
            id="offer-amount"
            name="offerAmount"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            aria-invalid={Boolean(errors.offerAmount)}
            className={fieldClass}
          />
          {errors.offerAmount && (
            <p className="mt-2 text-sm font-medium text-gold">{errors.offerAmount}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="offer-currency"
            className="mb-2 block text-sm font-medium text-foreground"
          >
            Currency
          </label>
          <select
            id="offer-currency"
            name="currency"
            defaultValue="USD"
            aria-invalid={Boolean(errors.currency)}
            className={fieldClass}
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
          </select>
          {errors.currency && (
            <p className="mt-2 text-sm font-medium text-gold">{errors.currency}</p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="offer-message" className="mb-2 block text-sm font-medium text-foreground">
            Message <span className="text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id="offer-message"
            name="message"
            rows={5}
            maxLength={2000}
            placeholder="Tell us about your company and intended use, or any terms you have in mind."
            aria-invalid={Boolean(errors.message)}
            className="glass-input w-full min-w-0 rounded-md px-4 py-3 text-base"
          />
          {errors.message && <p className="mt-2 text-sm font-medium text-gold">{errors.message}</p>}
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="offer-company-website">Company website</label>
          <input
            id="offer-company-website"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button
          variant="premium"
          type="submit"
          disabled={status === "submitting"}
          className="h-12 px-6"
        >
          {status === "submitting" ? "Sending…" : "Send offer"} <ArrowUpRight />
        </Button>
        <p className="text-sm text-muted-foreground">
          Prefer email? Write to{" "}
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
      {(status === "not_configured" || status === "error") && (
        <p role="alert" className="mt-4 text-sm font-medium text-gold">
          We could not store your offer just now. Please email{" "}
          <a
            className="underline"
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Offer for ceoagent.si domain")}`}
          >
            {CONTACT_EMAIL}
          </a>{" "}
          with your offer and we will reply from there.
        </p>
      )}
    </form>
  );
}
