# Frontedge

GitHub-backed build and deployment service mounted at `https://api.arcopscloud.in/api`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/projects` | List connected projects |
| `POST` | `/api/projects` | Connect a GitHub repository (`{ repo, root_directory }`) |
| `DELETE` | `/api/projects/<id>` | Delete a project |
| `POST` | `/api/projects/<id>/deploy` | Trigger a build (`{ branch }`) |
| `GET` | `/api/projects/<id>/builds` | List builds for a project |
| `GET` | `/api/builds/<id>` | Fetch build metadata and logs |
| `GET` | `/api/builds/stream/<id>` | Stream live build logs over SSE |

## Trigger a Deploy (`curl`)

```bash
curl -X POST https://api.arcopscloud.in/api/projects/<project_id>/deploy \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARCOPS_TOKEN" \
  -d '{"branch":"main"}'
```

