# BuckStream

Object storage service mounted at `https://api.arcopscloud.in/api/storage`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/storage/api/upload-intent` | Request upload intent (returns proxy or direct S3 PUT URL) |
| `GET` | `/api/storage/api/list?prefix=` | List tenant objects |
| `GET` | `/api/storage/api/download/<key>` | Stream file bytes (auth required for `/uploads/tenant_*`) |
| `DELETE` | `/api/storage/api/delete?key=` | Delete an object |

## Private vs Public Downloads

- Public files (`/public/...`) can be fetched directly in a browser.
- Private tenant files (`/uploads/tenant_...`) **require authentication**. Always fetch them with `Authorization` or `apikey` headers (using `storage.downloadBytes()` in TypeScript/Java or `storage.download_bytes()` in Python) rather than linking directly in `<a href>` or `<img src>`.

## Example (`curl`)

```bash
curl -H "apikey: $ARCOPS_API_KEY" \
  "https://api.arcopscloud.in/api/storage/api/list?prefix="
```

