import LicensePage from "../../../../components/pages/LicensePage";
import { licenseMetadata } from "../../../../components/pages/LicensePage";

export const metadata = licenseMetadata("km");

export default function LicensePageRoute() {
  return <LicensePage locale="km" />;
}
