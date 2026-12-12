import RequestDemoPage from "../../../components/pages/RequestDemoPage";
import { requestDemoMetadata } from "../../../components/pages/RequestDemoPage";

export const metadata = requestDemoMetadata("km");

export default function RequestDemoPageRoute() {
  return <RequestDemoPage />;
}
