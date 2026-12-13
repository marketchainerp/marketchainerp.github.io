import PosPackagesPage, { posPackagesMetadata } from "../../../components/pages/PosPackagesPage";

export const metadata = posPackagesMetadata("km");

export default function PosPackagesRoute() {
  return <PosPackagesPage locale="km" />;
}
