import { createFileRoute } from "@tanstack/react-router";
import { SeoPageView } from "@/components/seo-page";
import { seoHead } from "@/lib/seo-head";
import { seoPages } from "@/lib/seo-content";

const page = seoPages.forFounders;

export const Route = createFileRoute("/for-founders")({
  staticData: { sitemap: true },
  head: () =>
    seoHead({
      title: page.title,
      description: page.description,
      path: page.path,
      faqs: page.faqs,
    }),
  component: ForFoundersPage,
});

function ForFoundersPage() {
  return <SeoPageView page={page} />;
}
