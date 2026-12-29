import { createFileRoute, notFound } from "@tanstack/react-router";
import { SeoPageView } from "@/components/seo-page";
import { seoHead } from "@/lib/seo-head";
import { guideBySlug, guides, type SeoPage } from "@/lib/seo-content";

export const Route = createFileRoute("/guides/$slug")({
  staticData: {
    sitemap: true,
    sitemapParams: guides.map((guide) => ({ slug: guide.slug })),
  },
  loader: ({ params }) => {
    const guide = guideBySlug(params.slug);
    if (!guide) throw notFound();
    return { guide };
  },
  head: ({ loaderData }) => {
    const guide = loaderData?.guide;
    if (!guide) return {};
    return seoHead({
      title: guide.title,
      description: guide.description,
      path: `/guides/${guide.slug}`,
      type: "article",
      article: true,
      faqs: guide.faqs,
    });
  },
  component: GuidePage,
});

function GuidePage() {
  const { guide } = Route.useLoaderData();
  const page: SeoPage = {
    path: `/guides/${guide.slug}`,
    keyword: guide.keyword,
    title: guide.title,
    description: guide.description,
    eyebrow: "Guide",
    h1: guide.h1,
    intro: guide.intro,
    sections: guide.sections,
    faqs: guide.faqs,
    showSample: true,
  };
  return <SeoPageView page={page} />;
}
