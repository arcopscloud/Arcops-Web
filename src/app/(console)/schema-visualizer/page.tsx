import { ProtectedRoute } from "@/components/protected-route";
import { SchemaVisualizerPage } from "@/components/schema-visualizer";

export default function SchemaVisualizer() {
  return (
    <ProtectedRoute>
      <SchemaVisualizerPage />
    </ProtectedRoute>
  );
}
