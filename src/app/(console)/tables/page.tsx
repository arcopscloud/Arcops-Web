import { ProtectedRoute } from "@/components/protected-route";
import { TablesPage } from "@/components/tables-page";

export default function Tables() {
  return (
    <ProtectedRoute>
      <TablesPage />
    </ProtectedRoute>
  );
}
