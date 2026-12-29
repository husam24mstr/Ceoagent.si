import { useState, type FormEvent } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/lib/brand";
import { submitWaitlist, waitlistSchema } from "@/lib/waitlist";

export function WaitlistForm({ source = "website" }: { source?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "stored" | "not_configured" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const input = { name: data.get("name"), email: data.get("email"), audience: data.get("audience"), source, companyWebsite: data.get("companyWebsite") ?? "" };
    const parsed = waitlistSchema.safeParse(input);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message])));
      setStatus("idle");
      return;
    }
    setErrors({});
    setStatus("submitting");
    const result = await submitWaitlist(parsed.data);
    setStatus(result.status);
    if (result.status === "stored") form.reset();
  }
  const fieldClass = "glass-input h-12 w-full min-w-0 rounded-md px-4 text-base";
  return (
    <form onSubmit={submit} noValidate className="mt-10 border-t border-border pt-8 text-left">
      <h3 className="flex items-center gap-2 text-xl font-semibold"><Sparkles className="h-5 w-5 shrink-0 text-gold icon-pulse" /> Join the early-access waitlist</h3>
      <p className="mt-2 text-sm text-muted-foreground">For founders, executives, and agencies. No charge today — we will email you when accounts open.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="waitlist-name" className="mb-2 block text-sm font-medium text-muted-foreground">Name / Company</label>
          <input id="waitlist-name" name="name" type="text" autoComplete="organization" maxLength={150} required aria-invalid={Boolean(errors.name)} className={fieldClass} />
          {errors.name && <p className="mt-2 text-sm font-medium text-gold">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="waitlist-email" className="mb-2 block text-sm font-medium text-muted-foreground">Email</label>
          <input id="waitlist-email" name="email" type="email" autoComplete="email" maxLength={254} required aria-invalid={Boolean(errors.email)} className={fieldClass} />
          {errors.email && <p className="mt-2 text-sm font-medium text-gold">{errors.email}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="waitlist-audience" className="mb-2 block text-sm font-medium text-muted-foreground">I am joining as</label>
          <select id="waitlist-audience" name="audience" defaultValue="founder" required aria-invalid={Boolean(errors.audience)} className={fieldClass}>
            <option value="founder">Solo founder / small team</option>
            <option value="executive">SMB CEO / executive</option>
            <option value="agency">Agency / consultant</option>
          </select>
          {errors.audience && <p className="mt-2 text-sm font-medium text-gold">{errors.audience}</p>}
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="waitlist-company-website">Company website</label>
          <input id="waitlist-company-website" name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button variant="gold" type="submit" disabled={status === "submitting"} className="h-12 px-6 shadow-[0_0_24px_-6px_var(--gold)] hover:shadow-[0_0_36px_-4px_var(--gold)]">{status === "submitting" ? "Joining…" : "Join the waitlist"} <ArrowUpRight /></Button>
        <p className="text-sm text-muted-foreground">Early access is opening in stages.</p>
      </div>
      {status === "stored" && <p role="status" className="mt-4 text-sm font-medium text-gold">You are on the waitlist. We will be in touch when early access opens.</p>}
      {(status === "not_configured" || status === "error") && <p role="alert" className="mt-4 text-sm font-medium text-gold">We could not store your signup just now. Please email <a className="underline" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("CeoAgent.si early access")}`}>{CONTACT_EMAIL}</a> and we will add you manually.</p>}
    </form>
  );
}
