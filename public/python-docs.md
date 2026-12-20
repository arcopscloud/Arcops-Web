# Python SDK

Official Python client for ArcOps Cloud (Python 3.8+).

- Package: `arcops` (latest: `1.0.1`)
- Registry: [pypi.org/project/arcops](https://pypi.org/project/arcops/)
- Source: [github.com/arcopscloud/arcops](https://github.com/arcopscloud/arcops)

## Install

```bash
pip install arcops
```

## Initialize

```python
import os
from arcops import ArcOpsClient

client = ArcOpsClient(
    gateway_url="https://api.arcopscloud.in",
    api_key=os.environ["ARCOPS_API_KEY"],
)
```

## Database (`client.db`)

All ConnectRPC calls include `Connect-Protocol-Version: 1`.

```python
# PostgreSQL
rows = client.db.query("SELECT id, email FROM users LIMIT 10")
client.db.exec("INSERT INTO users (email) VALUES ($1)", ["dev@example.com"])

# MySQL & SQLite
client.db.mysql.query("SELECT * FROM orders LIMIT 5")
client.db.sqlite.query("SELECT * FROM cache LIMIT 5")

# MongoDB
client.db.mongo.insert("events", {"type": "signup"})
client.db.mongo.find("events", {"type": "signup"}, limit=20)

# Vector Search
client.db.vector.upsert("docs", "doc-1", [0.1, 0.2, 0.3], {"title": "Intro"})
client.db.vector.search("docs", [0.1, 0.2, 0.3], limit=5)
```

## KV, State, Queue & PubSub

```python
client.kv.set("k", {"hello": "world"}, ttl_seconds=600)
val = client.kv.get("k")
client.kv.delete("k")

client.state.save("cursor", {"offset": 12})
client.queue.enqueue("jobs", '{"task":"index"}')
client.pubsub.publish("alerts", "build complete")
```

## Storage (`client.storage`)

Use `download_bytes()` to download private tenant files with auth headers attached.

```python
client.storage.upload("reports/q1.txt", "hello world")
files = client.storage.list(prefix="reports/")

raw = client.storage.download_bytes("reports/q1.txt")
with open("q1.txt", "wb") as f:
    f.write(raw)

client.storage.delete("reports/q1.txt")
```

## Auth & Deploy

```python
client.auth.login("a@b.com", "secret")
me = client.auth.me()
client.auth.create_api_key("agent-key", role="sbx")

projects = client.deploy.list_projects()
client.deploy.trigger_build("proj-1", branch="main")
```

