# Frontedge

GitHub-backed build and deployment service mounted at `https://api.arcopscloud.in/api`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/projects` | List connected projects |
| `POST` | `/api/projects` | Connect a GitHub repository (`{ repo, root_directory }`) — auto-deploys & swaps `sbx_` → `anon_` |
| `DELETE` | `/api/projects/<id>` | Delete a project |
| `POST` | `/api/projects/<id>/deploy` | Trigger a build (`{ branch }`) |
| `GET` | `/api/projects/<id>/builds` | List builds for a project |
| `GET` | `/api/builds/<id>` | Fetch build metadata and logs |
| `GET` | `/api/builds/stream/<id>` | Stream live build logs over SSE |
| `POST` | `/api/frontedge/deploy-zip` | Deploy a **static frontend-only** `.zip` build (`dist/`, `out/`, `build/`) |

## Direct ZIP Deploy (Frontend Only)

Use `/api/frontedge/deploy-zip` (or the `arcops_deploy_zip` MCP tool) **only for built static frontend output** (`dist/`, `out/`, `build/` — HTML, CSS, JS, static assets).

- **Do not** put server/backend code, API routes, `node_modules`, or secret keys (`admin_...`, `.env`) inside the ZIP.
- When called with an `sbx_` key, Frontedge automatically swaps sandbox credentials for a browser-safe public `anon_` key on deploy.
- For **full-stack / SSR apps** (Next.js App Router, API routes, server actions), deploy via a connected **GitHub repository** (`POST /api/projects` or `arcops_deploy_github`) and store any private keys in environment variables.

```bash
curl -X POST https://api.arcopscloud.in/api/frontedge/deploy-zip \
  -H "X-Sandbox-Key: $ARCOPS_SANDBOX_KEY" \
  -F "file=@dist.zip" \
  -F "project_name=my-app"
```

## Trigger a Deploy (`curl`)

```bash
curl -X POST https://api.arcopscloud.in/api/projects/<project_id>/deploy \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARCOPS_TOKEN" \
  -d '{"branch":"main"}'
```

