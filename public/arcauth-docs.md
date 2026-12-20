# ArcAuth

Identity, session, OAuth, OTP, and scoped API key service mounted at `https://api.arcopscloud.in/api/auth`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create user account and tenant |
| `POST` | `/api/auth/login` | Sign in with email/password |
| `GET` | `/api/auth/me` | Fetch current user and tenant metadata |
| `POST` | `/api/auth/logout` | Clear active session |
| `POST` | `/api/auth/otp/send` | Send email or phone OTP |
| `POST` | `/api/auth/otp/verify` | Verify OTP code |
| `GET` | `/api/auth/oauth/github` | Start GitHub OAuth flow |
| `GET` | `/api/auth/oauth/google` | Start Google OAuth flow |
| `POST` | `/api/auth/keys` | Create scoped API key (`admin`, `anon`, `sbx`) |
| `GET` | `/api/auth/keys` | List active API keys |
| `DELETE` | `/api/auth/keys?id=<id>` | Revoke an API key |

## JWT Claims

Issued JWTs carry:

- `sub` — User ID
- `tenant_id` — Team/tenant ID used by `gateway_mt` and `dbmux_mt`
- `plan_tier` — Plan tier (`0` free, `1` pro, `2` enterprise)
- `product` — `arcops` or `paperplane`

