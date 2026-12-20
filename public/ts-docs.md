# TypeScript SDK

Official JavaScript/TypeScript client for ArcOps Cloud (Node 18+ and browsers).

- Package: `arcops` (latest: `1.0.1`)
- Registry: [npmjs.com/package/arcops](https://www.npmjs.com/package/arcops)
- Source: [github.com/arcopscloud/arcops](https://github.com/arcopscloud/arcops)

## Install

```bash
npm install arcops
```

## Initialize

```ts
import { createClient } from "arcops";

const arcops = createClient({
  gatewayUrl: "https://api.arcopscloud.in", // optional default
  apiKey: process.env.ARCOPS_API_KEY,
  // or authToken: "<user_jwt>",
  // or serviceRoleKey: process.env.ARCOPS_ADMIN_KEY,
  // or tenantId: "<tenant_id>",
});
```

Requests do **not** send `credentials: "include"`, so browser SDK calls work directly from any origin.

## Database (`arcops.db`)

All DBMux RPC calls automatically include `Connect-Protocol-Version: 1`.

```ts
// PostgreSQL (default)
const users = await arcops.db.query("SELECT id, email FROM users LIMIT 10");
await arcops.db.exec("INSERT INTO users (email) VALUES ($1)", ["dev@example.com"]);

// MySQL & SQLite
await arcops.db.mysql.query("SELECT * FROM orders LIMIT 5");
await arcops.db.sqlite.query("SELECT * FROM cache LIMIT 5");

// MongoDB
await arcops.db.mongo.insert("events", { type: "signup", ok: true });
await arcops.db.mongo.find("events", { type: "signup" }, 20);

// Vector Search
await arcops.db.vector.upsert("docs", "doc-1", [0.1, 0.2, 0.3], { title: "Intro" });
await arcops.db.vector.search("docs", [0.1, 0.2, 0.3], 5);
```

## KV, State, Queue & PubSub

```ts
await arcops.kv.set("session:1", { role: "admin" }, 3600);
const session = await arcops.kv.get("session:1");
await arcops.kv.delete("session:1");

await arcops.state.save("cursor", { offset: 42 });
await arcops.queue.enqueue("emails", JSON.stringify({ to: "a@b.com" }));
await arcops.pubsub.publish("alerts", "deploy finished");

for await (const msg of arcops.pubsub.subscribe("alerts", 30)) {
  console.log(msg);
}
```

## Storage (`arcops.storage`)

Use `downloadBytes()` in browsers or servers when downloading private tenant files (`/uploads/tenant_...`), because raw `<img>` or `<a>` URLs do not attach auth headers.

```ts
await arcops.storage.upload("reports/q1.txt", "hello world");
const files = await arcops.storage.list("reports/");

// Authenticated Blob download (works for private tenant files)
const blob = await arcops.storage.downloadBytes("reports/q1.txt");
const url = URL.createObjectURL(blob);

// Public URL helper (for public assets only)
const publicUrl = await arcops.storage.download("public/logo.png");

await arcops.storage.delete("reports/q1.txt");
```

## Auth (`arcops.auth`)

```ts
await arcops.auth.signup({ email: "a@b.com", password: "secret", fullName: "Ada" });
const session = await arcops.auth.login({ email: "a@b.com", password: "secret" });
const me = await arcops.auth.me();

await arcops.auth.sendOTP({ recipient: "a@b.com" });
await arcops.auth.verifyOTP({ recipient: "a@b.com", code: "123456" });

const key = await arcops.auth.createAPIKey({ name: "ci-runner", role: "sbx" });
```

## Deploy (`arcops.deploy`)

```ts
const projects = await arcops.deploy.listProjects();
await arcops.deploy.triggerBuild({ projectId: "proj-1", branch: "main" });

for await (const line of arcops.deploy.streamBuildLogs("build-1")) {
  console.log(line);
}
```

