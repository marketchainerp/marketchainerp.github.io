import SimulationPage, { simulationMetadata } from "../../../components/pages/SimulationPage";

export const metadata = simulationMetadata("en");

export default function SimulationRoute() {
  return <SimulationPage locale="en" />;
}
