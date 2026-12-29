import { createFileRoute } from "@tanstack/react-router";
import { OfferForm } from "@/components/offer-form";
import { SiteFooter } from "@/components/site-footer";
import { CONTACT_EMAIL } from "@/lib/brand";
import { seoHead } from "@/lib/seo-head";

export const Route = createFileRoute("/make-offer")({
  staticData: { sitemap: true },
  head: () =>
    seoHead({
      title: "Make an offer for ceoagent.si | CeoAgent",
      description:
        "The ceoagent.si domain is available for acquisition. Send an offer or an enquiry and we will reply by email.",
      path: "/make-offer",
    }),
  component: MakeOfferPage,
});

function MakeOfferPage() {
  return (
    <>
      <main className="mx-auto max-w-3xl px-6 pb-16 pt-16 sm:pt-24">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold">Domain for sale</p>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Make an offer for ceoagent.si</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          The ceoagent.si domain is available for acquisition. Send your offer below — the amount is
          optional if you would rather start a conversation first — and we will reply to your email.
          You can also write directly to{" "}
          <a
            className="font-medium text-primary underline-offset-4 hover:underline"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <div className="mt-10">
          <OfferForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
