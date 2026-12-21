# Go SDK

Official Go client for ArcOps Cloud with `context.Context` support across all calls.

- Module: `github.com/arcops/sdk-go`
- Source: [github.com/arcopscloud/arcops/tree/main/sdk/go](https://github.com/arcopscloud/arcops/tree/main/sdk/go)

## Initialize

```go
package main

import (
    "context"
    "fmt"
    "os"

    arcops "github.com/arcops/sdk-go"
)

func main() {
    client := arcops.NewClient(arcops.Config{
        GatewayURL: "https://api.arcopscloud.in",
        APIKey:     os.Getenv("ARCOPS_API_KEY"),
    })

    ctx := context.Background()
    res, err := client.DB.Query(ctx, "SELECT id, email FROM users LIMIT 5", nil)
    if err != nil {
        panic(err)
    }
    fmt.Println(res)
}
```

## Database (`client.DB`)

All ConnectRPC calls automatically send `Connect-Protocol-Version: 1`.

```go
// PostgreSQL
res, err := client.DB.Query(ctx, "SELECT * FROM users WHERE id = $1", []any{"u1"})
_, err = client.DB.Exec(ctx, "INSERT INTO users (email) VALUES ($1)", []any{"dev@example.com"})

// MySQL, SQLite, Mongo, Vector
_, err = client.DB.MySQL.Query(ctx, "SELECT 1", nil)
_, err = client.DB.SQLite.Query(ctx, "SELECT 1", nil)
_, err = client.DB.Mongo.Find(ctx, "events", map[string]any{"type": "signup"})
_, err = client.DB.Vector.Search(ctx, "docs", []float32{0.1, 0.2, 0.3}, 5)
```

## KV, State, Queue & PubSub

```go
_, err := client.KV.Set(ctx, "session:1", map[string]any{"role": "admin"}, 3600)
_, err = client.State.Save(ctx, "cursor", map[string]any{"offset": 10}, 0)
_, err = client.Queue.Enqueue(ctx, "jobs", `{"id":1}`)
_, err = client.PubSub.Publish(ctx, "alerts", "deploy ready")
```

## Storage (`client.Storage`)

Use `DownloadFile()` to fetch private tenant object bytes with authentication headers attached.

```go
_, err := client.Storage.Upload(ctx, "reports/q1.txt", []byte("hello world"))
list, err := client.Storage.List(ctx, "reports/")
data, err := client.Storage.DownloadFile(ctx, "reports/q1.txt")
fmt.Println(list, len(data), err)
_, err = client.Storage.Delete(ctx, "reports/q1.txt")
```

## Auth & Deploy

```go
user, err := client.Auth.Me(ctx)
projects, err := client.Deploy.ListProjects(ctx)
_, err = client.Deploy.TriggerBuild(ctx, "proj-1", "main")
```

