# BuckStream

Object storage service mounted at `https://api.arcopscloud.in/api/storage`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/storage/api/upload-intent` | Request upload intent (auto-routes `<= 5 MB` to proxy, `> 5 MB` to direct S3 presigned `PUT`) |
| `POST` / `PUT` | `/api/storage/api/upload/proxy?key=<key>&content_type=<type>` | Stream file bytes directly through BuckStream (`<= 5 MB` recommended) |
| `GET` | `/api/storage/api/list` | List tenant objects under `uploads/tenant_<tenant_id>/` (query `prefix` is ignored server-side) |
| `GET` | `/api/storage/api/download/<key>` | Stream bytes (`<= 5 MB`) or `302` redirect to presigned `GET` URL (`> 5 MB`); auth required for `/uploads/tenant_*` |
| `DELETE` | `/api/storage/api/delete?key=<key>` | Delete an object (blocked for `anon` role) |

## Tenant Key Prefix Rule

- Private tenant keys **must** start with `uploads/tenant_<tenant_id>/` (or `uploads/tenant_sandbox_<tenant_id>/` for `sbx_` keys). Otherwise BuckStream returns `403 Forbidden`.
- Note: `upload-intent` returns a relative `upload_url` starting with `/api/upload/proxy...`; prepend `/api/storage` when calling through the gateway.

## Private vs Public Downloads

- Public files (`/public/...`) can be fetched directly in a browser.
- Private tenant files (`/uploads/tenant_...`) **require authentication**. Always fetch them with `Authorization` or `apikey` headers (using `storage.downloadBytes()` in TypeScript/Java or `storage.download_bytes()` in Python) rather than linking directly in `<a href>` or `<img src>`.

## Example (`curl`)

```bash
curl -H "apikey: $ARCOPS_API_KEY" \
  "https://api.arcopscloud.in/api/storage/api/list"
```

