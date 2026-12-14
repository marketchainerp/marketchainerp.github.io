import DocsHomePage, { docsHomeMetadata } from "../../../components/pages/DocsHomePage";

export const metadata = docsHomeMetadata("km");

export default function DocsHomeRoute() {
  return <DocsHomePage locale="km" />;
}
