# DBMux

Multi-engine database gateway speaking ConnectRPC (HTTP/JSON, gRPC-Web, and gRPC) behind `https://api.arcopscloud.in/rpc`.

## Authentication

Pass a gateway JWT (`Authorization: Bearer <jwt>`) or a scoped API key (`apikey` / `X-Admin-Key` / `X-Anon-Key` / `X-Sandbox-Key`). No extra DBMux key is required when calling through the gateway.

For browser calls, **do not** send `credentials: "include"` because `/rpc/*` serves `Access-Control-Allow-Origin: *`.

## Supported Engines

| Engine | Procedure |
| --- | --- |
| PostgreSQL | `/dbmux.v1.Postgres/Query`, `/dbmux.v1.Postgres/Exec` |
| MySQL | `/dbmux.v1.MySQL/Query`, `/dbmux.v1.MySQL/Exec` |
| SQLite | `/dbmux.v1.SQLite/Query`, `/dbmux.v1.SQLite/Exec` |
| MongoDB | `/dbmux.v1.Mongo/Find`, `/dbmux.v1.Mongo/Insert` |
| Vector | `/dbmux.v1.Vector/Search`, `/dbmux.v1.Vector/Insert` |
| KV | `/dbmux.v1.KV/Set`, `/dbmux.v1.KV/Get`, `/dbmux.v1.KV/Del` |
| State | `/dbmux.v1.State/SaveState`, `/dbmux.v1.State/GetState`, `/dbmux.v1.State/DeleteState` |
| Queue | `/dbmux.v1.Queue/Enqueue`, `/dbmux.v1.Queue/Dequeue` |
| PubSub | `/dbmux.v1.PubSub/Publish`, `/dbmux.v1.PubSub/Subscribe` |
| Secret | `/dbmux.v1.Secret/GetSecret`, `/dbmux.v1.Secret/GetBulkSecrets` |
| Cron | `/dbmux.v1.Cron/RegisterCron` |

## Example (`curl`)

```bash
curl -X POST https://api.arcopscloud.in/rpc/dbmux.v1.Postgres/Query \
  -H "Content-Type: application/json" \
  -H "Connect-Protocol-Version: 1" \
  -H "Authorization: Bearer $ARCOPS_TOKEN" \
  -d '{"provider_id":"<tenant_id>","query":"SELECT NOW()","params":[]}'
```

