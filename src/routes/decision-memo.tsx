import { createFileRoute } from "@tanstack/react-router";
import { SeoPageView } from "@/components/seo-page";
import { seoHead } from "@/lib/seo-head";
import { seoPages } from "@/lib/seo-content";

const page = seoPages.decisionMemo;

export const Route = createFileRoute("/decision-memo")({
  staticData: { sitemap: true },
  head: () =>
    seoHead({
      title: page.title,
      description: page.description,
      path: page.path,
      faqs: page.faqs,
    }),
  component: DecisionMemoPage,
});

function DecisionMemoPage() {
  return <SeoPageView page={page} />;
}
