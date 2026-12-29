import { createFileRoute } from "@tanstack/react-router";
import { SeoPageView } from "@/components/seo-page";
import { TemplateBlock } from "@/components/seo-page";
import { seoHead } from "@/lib/seo-head";
import { seoPages } from "@/lib/seo-content";

const page = seoPages.decisionMemoTemplate;

export const Route = createFileRoute("/decision-memo-template")({
  staticData: { sitemap: true },
  head: () =>
    seoHead({
      title: page.title,
      description: page.description,
      path: page.path,
      faqs: page.faqs,
    }),
  component: DecisionMemoTemplatePage,
});

function DecisionMemoTemplatePage() {
  return (
    <SeoPageView page={page}>
      <TemplateBlock />
    </SeoPageView>
  );
}
