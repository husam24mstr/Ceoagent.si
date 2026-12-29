import { createFileRoute } from "@tanstack/react-router";
import { SeoPageView } from "@/components/seo-page";
import { seoHead } from "@/lib/seo-head";
import { seoPages } from "@/lib/seo-content";

const page = seoPages.forExecutives;

export const Route = createFileRoute("/for-executives")({
  staticData: { sitemap: true },
  head: () =>
    seoHead({
      title: page.title,
      description: page.description,
      path: page.path,
      faqs: page.faqs,
    }),
  component: ForExecutivesPage,
});

function ForExecutivesPage() {
  return <SeoPageView page={page} />;
}
