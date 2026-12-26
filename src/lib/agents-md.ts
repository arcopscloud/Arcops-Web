import { GATEWAY_URL } from "@/config";

export const MCP_URL = "https://mcp.arcopscloud.in/mcp";

// In-memory only: persists across client-side tab/route switches,
// clears automatically on full page refresh (F5).
let recentSbxKeyInMemory: string | null = null;

export function saveRecentSbxKey(rawKey: string | null | undefined): void {
  if (!rawKey) return;
  const trimmed = rawKey.trim();
  if (!trimmed.startsWith("sbx_")) return;
  recentSbxKeyInMemory = trimmed;
}

export function getRecentSbxKey(): string | null {
  return recentSbxKeyInMemory;
}

export function buildMcpConfig(options?: {
  apiKey?: string | null;
  role?: "sbx" | "anon" | "admin";
  mcpUrl?: string;
}): string {
  const url = (options?.mcpUrl || MCP_URL).replace(/\/$/, "");
  const role = options?.role ?? "sbx";
  const key =
    options?.apiKey?.trim() ||
    (role === "sbx"
      ? "sbx_your_workspace_key"
      : role === "admin"
        ? "admin_your_workspace_key"
        : "anon_your_workspace_key");

  return JSON.stringify(
    {
      mcpServers: {
        arcops: {
          url,
          headers: {
            "X-API-Key": key,
          },
        },
      },
    },
    null,
    2,
  );
}

export function buildAgentsMd(options?: {
  apiKey?: string | null;
  role?: "sbx" | "anon" | "admin";
  gatewayUrl?: string;
}): string {
  const gateway = (options?.gatewayUrl || GATEWAY_URL || "https://api.arcopscloud.in").replace(/\/$/, "");
  const role = options?.role ?? "sbx";
  const key =
    options?.apiKey?.trim() ||
    (role === "sbx"
      ? "sbx_your_workspace_key"
      : role === "admin"
        ? "admin_your_workspace_key"
        : "anon_your_workspace_key");

  const headerName =
    role === "sbx"
      ? "X-Sandbox-Key"
      : role === "admin"
        ? "X-Admin-Key"
        : "X-Anon-Key";

  const scopeSummary =
    role === "sbx"
      ? `- **\`sbx_...\` (Sandbox key):** Isolated always-living sandbox DB, file storage, auth & OTPs, Checkout API, direct deploys (\`POST /api/frontedge/deploy-zip\`), and GitHub repo pointing (\`GET /api/user/repos\`, \`POST /api/projects\`).`
      : role === "admin"
        ? `- **\`admin_...\` (Admin key):** Full server-side production access across DBMux, BuckStream (read/write/delete), ArcAuth, Checkout API, and GitHub project deployments.`
        : `- **\`anon_...\` (Public client key):** Client-safe production access for browser and mobile apps (DBMux queries, BuckStream upload/download/list, OAuth, Email & Mobile OTPs, and Checkout API).`;

  const frontedgeSection =
    role === "sbx"
      ? `
---

## 3. Production Deploys (Frontedge)

Deploy a **built static frontend-only** bundle (\`dist/\`, \`out/\`, \`build/\` — never include backend/server code, \`node_modules\`, or \`admin_\` secrets) or point directly to a connected GitHub repository for full-stack/SSR apps. On deploy, the server automatically swaps sandbox credentials for your public client key over HTTPS.

\`\`\`bash
curl -X POST ${gateway}/api/frontedge/deploy-zip \\
  -H "X-Sandbox-Key: ${key}" \\
  -F "file=@dist.zip" \\
  -F "project_name=my-app"
\`\`\`

Or point & auto-deploy a connected GitHub repository:

\`\`\`bash
curl -X POST ${gateway}/api/projects \\
  -H "X-Sandbox-Key: ${key}" \\
  -H "Content-Type: application/json" \\
  -d '{"repo":"owner/name"}'
\`\`\`

| Operation | Method & Endpoint | Payload |
| :--- | :--- | :--- |
| Direct deploy to prod | \`POST /api/frontedge/deploy-zip\` | Multipart \`file=@dist.zip\`, \`project_name\` |
| List GitHub repos | \`GET /api/user/repos\` | *(None)* |
| Import & deploy GitHub repo | \`POST /api/projects\` | \`{"repo":"owner/name"}\` |
| List projects | \`GET /api/projects\` | *(None)* |
| List project builds | \`GET /api/projects/{id}/builds\` | *(None)* |
| Get build detail | \`GET /api/builds/{buildId}\` | *(None)* |`
      : role === "admin"
        ? `
---

## 3. Production Deploys (Frontedge)

| Operation | Method & Endpoint | Payload |
| :--- | :--- | :--- |
| List GitHub repos | \`GET /api/user/repos\` | *(None)* |
| Create/import GitHub project | \`POST /api/projects\` | \`{"repo":"owner/name","root_directory":""}\` |
| Trigger project deploy | \`POST /api/projects/{id}/deploy\` | \`{"root_directory":""}\` |
| List projects | \`GET /api/projects\` | *(None)* |
| Delete project | \`DELETE /api/projects/{id}\` | *(None)* |
| List project builds | \`GET /api/projects/{id}/builds\` | *(None)* |
| Get build detail | \`GET /api/builds/{buildId}\` | *(None)* |`
        : "";

  const storageDeleteRow =
    role === "sbx" || role === "admin"
      ? `\n| Delete file | \`DELETE /api/storage/api/delete?key=uploads/tenant_<tenant_id>/avatar.png\` | *(None)* |`
      : "";

  const sectionNumDb = role === "anon" ? 3 : 4;
  const sectionNumStorage = role === "anon" ? 4 : 5;
  const sectionNumAuth = role === "anon" ? 5 : 6;

  return `# Arcops Cloud: Agent & Developer Specification (AGENTS.md)

**Recommended:** Connect directly via the hosted **Arcops MCP Server** (\`${MCP_URL}\`) for typed tools (Postgres, KV, BuckStream, Frontedge, and live docs) with zero route hallucinations:

\`\`\`json
${buildMcpConfig({ apiKey: key, role })}
\`\`\`

Use the REST/SDK reference below only as a fallback when MCP is unavailable.

---

## 1. Workspace Credentials & Headers

- **Gateway Base URL:** \`${gateway}\`
- **ConnectRPC Base Path:** \`${gateway}/dbmux.v1.<Service>/<Method>\`
- **Active Key Scope:** \`${role}\`

\`\`\`http
Content-Type: application/json
${headerName}: ${key}
Authorization: Bearer <END_USER_JWT_IF_LOGGED_IN>
\`\`\`

### Allowed Capabilities
${scopeSummary}

---

## 2. Quick SDK Initialization

### TypeScript / JavaScript (\`arcops\`)
\`\`\`bash
npm install arcops
\`\`\`

\`\`\`ts
import { createClient } from "arcops";

export const arcops = createClient({
  gatewayUrl: "${gateway}",
  apiKey: "${key}",
});
\`\`\`

### Python (\`arcops\`)
\`\`\`bash
pip install arcops
\`\`\`

\`\`\`python
from arcops import ArcOpsClient

arcops = ArcOpsClient(
    gateway_url="${gateway}",
    api_key="${key}",
)
\`\`\`

### Go (\`github.com/arcops/sdk-go\`)
\`\`\`bash
go get github.com/arcops/sdk-go
\`\`\`

\`\`\`go
import "github.com/arcops/sdk-go"

client := arcops.NewClient(arcops.Config{
    GatewayURL: "${gateway}",
    APIKey:     "${key}",
})
\`\`\`${frontedgeSection}

---

## ${sectionNumDb}. Database Engines (DBMux: \`/dbmux.v1.*\`)

| Operation | ConnectRPC Path | Raw JSON Payload |
| :--- | :--- | :--- |
| Postgres query | \`POST /dbmux.v1.Postgres/Query\` | \`{"query":"SELECT * FROM users WHERE active = $1","params":["true"]}\` |
| Postgres exec | \`POST /dbmux.v1.Postgres/Exec\` | \`{"query":"UPDATE users SET active = $1","params":["false"]}\` |
| MySQL query | \`POST /dbmux.v1.MySQL/Query\` | \`{"query":"SELECT * FROM orders WHERE status = ?","params":["paid"]}\` |
| SQLite query | \`POST /dbmux.v1.SQLite/Query\` | \`{"query":"SELECT * FROM cache WHERE key = ?","params":["k1"]}\` |
| MongoDB find | \`POST /dbmux.v1.Mongo/Find\` | \`{"collection":"logs","filter_json":"{\\"level\\":\\"error\\"}"}\` |
| MongoDB insert | \`POST /dbmux.v1.Mongo/Insert\` | \`{"collection":"logs","document_json":"{\\"level\\":\\"info\\"}"}\` |
| Redis / KV set | \`POST /dbmux.v1.KV/Set\` | \`{"key":"theme","value":"dark","ttl_seconds":3600}\` |
| Redis / KV get | \`POST /dbmux.v1.KV/Get\` | \`{"key":"theme"}\` |
| Vector search | \`POST /dbmux.v1.Vector/Search\` | \`{"collection_name":"docs","vector":[0.1,0.2],"limit":5}\` |
| Vector upsert | \`POST /dbmux.v1.Vector/Insert\` | \`{"collection_name":"docs","point_id":"d1","vector":[0.1,0.2],"payload":{}}\` |
| Queue enqueue | \`POST /dbmux.v1.Queue/Enqueue\` | \`{"queue_name":"jobs","payload":"{}"}\` |
| PubSub publish | \`POST /dbmux.v1.PubSub/Publish\` | \`{"topic":"events","payload":"{}"}\` |

---

## ${sectionNumStorage}. Private Media & File Storage (BuckStream: \`/api/storage/*\`)

- Files \`<= 5 MB\`: uploaded via broker stream (\`POST /api/storage/api/upload/proxy?key=...\`).
- Files \`> 5 MB\`: receive a 15-minute presigned PUT URL via \`POST /api/storage/api/upload-intent\`.

| Operation | Method & Endpoint | Payload |
| :--- | :--- | :--- |
| Upload intent | \`POST /api/storage/api/upload-intent\` | \`{"filename":"avatar.png","size":1024}\` |
| Direct stream upload | \`POST /api/storage/api/upload/proxy?key=uploads/tenant_<tenant_id>/avatar.png\` | Raw binary body |
| Download / signed URL | \`GET /api/storage/api/download/{key}\` | *(None)* |
| List files | \`GET /api/storage/api/list\` | *(None — always scoped to tenant prefix)* |${storageDeleteRow}

---

## ${sectionNumAuth}. Auth, Paperplane OTPs & Checkout API (ArcAuth: \`/api/auth/*\`)

| Operation | Method & Endpoint | Payload |
| :--- | :--- | :--- |
| Send Email / Mobile OTP | \`POST /api/auth/otp/send\` | \`{"target":"user@example.com"}\` or \`{"target":"+9198..."}\` |
| Verify OTP | \`POST /api/auth/otp/verify\` | \`{"target":"user@example.com","code":"123456"}\` |
| Send Magic Link | \`POST /api/auth/magic-link/send\` | \`{"email":"user@example.com"}\` |
| OAuth Login | \`GET /api/auth/oauth/{google|github}\` | Browser redirect |
| Current User | \`GET /api/auth/me\` | \`Authorization: Bearer <JWT>\` |
| Create Checkout Session | \`POST /api/v1/payments/checkout\` | \`{"amount":1900,"currency":"INR","provider":"razorpay"}\` |
| Verify Checkout Payment | \`POST /api/v1/payments/verify\` | Provider payment verification payload |
`;
}
