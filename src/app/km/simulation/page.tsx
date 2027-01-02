import SimulationPage, { simulationMetadata } from "../../../components/pages/SimulationPage";

export const metadata = simulationMetadata("km");

export default function SimulationRoute() {
  return <SimulationPage locale="km" />;
}
