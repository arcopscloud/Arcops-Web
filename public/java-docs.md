# Java SDK

Official Java 17+ client for ArcOps Cloud using the standard `java.net.http.HttpClient`.

- Coordinates: `io.arcops:arcops-sdk:1.0.0`
- Source: [github.com/arcopscloud/arcops/tree/main/sdk/java](https://github.com/arcopscloud/arcops/tree/main/sdk/java)

## Initialize

```java
import io.arcops.ArcOpsClient;

ArcOpsClient client = new ArcOpsClient(
    "https://api.arcopscloud.in",
    System.getenv("ARCOPS_API_KEY"),
    null, // authToken (optional JWT)
    null  // serviceRoleKey (optional)
);
```

## Database (`client.db`)

All ConnectRPC calls automatically include `Connect-Protocol-Version: 1`.

```java
String rows = client.db.query("SELECT id, email FROM users LIMIT 10");
client.db.exec("DELETE FROM temp_tokens WHERE expired = true");
```

## KV, State, Queue & PubSub

```java
client.kv.set("session:1", "active");
String val = client.kv.get("session:1");
client.state.save("cursor", "42");
client.queue.enqueue("jobs", "reindex");
client.pubsub.publish("alerts", "done");
```

## Storage (`client.storage`)

Use `downloadBytes()` to read private tenant files as raw `byte[]` with authentication headers attached.

```java
String intent = client.storage.upload("reports/q1.txt", 1024);
String files = client.storage.list("reports/");
byte[] data = client.storage.downloadBytes("reports/q1.txt");
client.storage.delete("reports/q1.txt");
```

## Auth & Deploy

```java
String me = client.auth.me();
String projects = client.deploy.listProjects();
client.deploy.triggerBuild("proj-1", "main");
```

