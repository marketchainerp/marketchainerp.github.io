import DownloadPage from "../../../components/pages/DownloadPage";
import { downloadMetadata } from "../../../components/pages/DownloadPage";

export const metadata = downloadMetadata("en");

export default function DownloadPageRoute() {
  return <DownloadPage locale="en" />;
}
