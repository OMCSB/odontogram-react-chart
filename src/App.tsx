import { Odontogram } from "./components/Odontogram";
import type { Procedure } from "./types";

export default function App() {
  const externalProcedures: Procedure[] = [];
  return <Odontogram externalProcedures={externalProcedures} />;
}
