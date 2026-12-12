import LicensePage from "../../../../components/pages/LicensePage";
import { licenseMetadata } from "../../../../components/pages/LicensePage";

export const metadata = licenseMetadata("en");

export default function LicensePageRoute() {
  return <LicensePage locale="en" />;
}
