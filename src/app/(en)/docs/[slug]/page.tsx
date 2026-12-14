import DocsGuidePage, { docsGuideMetadata, docsGuideParams } from "../../../../components/pages/DocsGuidePage";

// Only the guides listed here are built. No dynamicParams = false: with output: "export", Next 14's dev server
// then reports generateStaticParams as missing. Unknown slugs show the not-found page instead.
export function generateStaticParams() {
  return docsGuideParams();
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return docsGuideMetadata("en", params.slug);
}

export default function DocsGuideRoute({ params }: { params: { slug: string } }) {
  return <DocsGuidePage locale="en" slug={params.slug} />;
}
