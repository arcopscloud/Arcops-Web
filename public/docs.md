# ArcOps Cloud Documentation

ArcOps Cloud exposes five backend services behind a single Go gateway at `https://api.arcopscloud.in`:

- **DBMux** — PostgreSQL, MySQL, SQLite, MongoDB, Vector, KV, State, Queue, PubSub, Secrets, and Cron over ConnectRPC.
- **BuckStream** — S3-compatible and proxy-backed object storage.
- **ArcAuth** — Email/password, OAuth (GitHub, Google), OTP, Magic Links, JWT sessions, and scoped API keys.
- **Frontedge** — GitHub-connected static and web deployments with live build logs.
- **Paperplane** — Multi-tenant Email & WhatsApp OTP delivery at `https://api.usepaperplane.tech`.

## Agent-Queryable Docs

Every documentation page has a raw Markdown counterpart served with `Content-Type: text/markdown`:

- Overview: `https://arcopscloud.in/docs.md`
- Index for LLMs: `https://arcopscloud.in/llms.txt`
- SDKs: `/ts-docs.md`, `/python-docs.md`, `/go-docs.md`, `/java-docs.md`
- Services: `/dbmux-docs.md`, `/buckstream-docs.md`, `/arcauth-docs.md`, `/frontedge-docs.md`, `/paperplane-docs.md`

## Authentication

Pass either a user JWT or a scoped API key on every request:

| Credential | Header | Scope |
| --- | --- | --- |
| User JWT | `Authorization: Bearer <jwt>` | Tenant derived from `tenant_id` claim |
| Admin Key (`admin_...`) | `apikey: <key>` or `X-Admin-Key: <key>` | Full tenant admin access |
| Anon Key (`anon_...`) | `apikey: <key>` or `X-Anon-Key: <key>` | Restricted read/DML (no `DROP`/`ALTER`) |
| Sandbox Key (`sbx_...`) | `apikey: <key>` or `X-Sandbox-Key: <key>` | Isolated `sandbox_<tenant>` database |

## Quickstart (TypeScript)

```bash
npm install arcops
```

```ts
import { createClient } from "arcops";

const arcops = createClient({
  gatewayUrl: "https://api.arcopscloud.in",
  apiKey: process.env.ARCOPS_API_KEY,
});

const rows = await arcops.db.query("SELECT * FROM users LIMIT 10");
console.log(rows);
```

## Self-Hosting

Want to run ArcOps on your own VM? Visit the open-source site at [oss.arcopscloud.in](https://oss.arcopscloud.in) or run:

```bash
curl -O https://raw.githubusercontent.com/arcopscloud/arcops/main/deploy/docker-compose.yml && docker compose up -d
```

