import DownloadPage from "../../../components/pages/DownloadPage";
import { downloadMetadata } from "../../../components/pages/DownloadPage";

export const metadata = downloadMetadata("km");

export default function DownloadPageRoute() {
  return <DownloadPage locale="km" />;
}
