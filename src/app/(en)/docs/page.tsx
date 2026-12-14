import DocsHomePage, { docsHomeMetadata } from "../../../components/pages/DocsHomePage";

export const metadata = docsHomeMetadata("en");

export default function DocsHomeRoute() {
  return <DocsHomePage locale="en" />;
}
