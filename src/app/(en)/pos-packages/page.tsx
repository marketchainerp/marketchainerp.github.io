import PosPackagesPage, { posPackagesMetadata } from "../../../components/pages/PosPackagesPage";

export const metadata = posPackagesMetadata("en");

export default function PosPackagesRoute() {
  return <PosPackagesPage locale="en" />;
}
