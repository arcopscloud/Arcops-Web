# Paperplane

Multi-tenant Email and WhatsApp OTP delivery API routed through `https://api.usepaperplane.tech`.

For full API references, AWS self-hosting guides, and interactive documentation, go directly to the [Paperplane Documentation](https://usepaperplane.tech/docs) (agent-queryable Markdown: [usepaperplane.tech/docs.md](https://usepaperplane.tech/docs.md) · [llms.txt](https://usepaperplane.tech/llms.txt)).

## Quickstart (`paperplane-sdk`)

```bash
npm install paperplane-sdk
```

```js
import { pp } from "paperplane-sdk";

pp.APIKey = process.env.PAPERPLANE_API_KEY;

await pp.send("user@example.com"); // or phone number for WhatsApp OTP
const result = await pp.verify("user@example.com", "123456");
console.log(result);
```

## Authentication & Quotas

- Requests authenticate using a scoped Paperplane API key (`api_pp-...`).
- Before dispatch, `gateway_mt` atomically reserves quota via `ArcAuth_mt` (`/api/paperplane/quota/reserve`) and releases it (`/api/paperplane/quota/release`) if the upstream Lambda fails.
- Both internal calls use `X-Internal-Secret` matching `INTERNAL_SERVICE_SECRET` configured on `gateway_mt` and `ArcAuth_mt`.

