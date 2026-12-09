import { ProtectedRoute } from "@/components/protected-route";
import { FrontedgeConsolePage } from "@/components/frontedge-console";

export default function FrontedgeConsole() {
  return (
    <ProtectedRoute>
      <FrontedgeConsolePage />
    </ProtectedRoute>
  );
}
