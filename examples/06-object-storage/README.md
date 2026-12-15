# 06 · Object storage (presigned uploads)

Files (images, PDFs, videos) don't go in the database and don't go through your API.
They go in a **bucket**; the database stores only the **key** (`avatars/u42/….png`).

```
Browser ──1. "can I upload?"──► API
Browser ◄─2. signed URL (5 min)── API      ← the API decides WHO and WHERE
Browser ──3. PUT file─────────────────► Bucket (R2)   ← bytes never touch the API
Browser ──4. "done"───────────► API → saves the key
```

| File         | Role                                                 |
| ------------ | ---------------------------------------------------- |
| `storage.ts` | S3 client pointed at R2; sign upload / download URLs |
| `api.ts`     | The four steps as handlers                           |

Tests: `pnpm test examples/06` (signing is local, so no bucket needed)

## Red flags in a PR

- `multer` / file upload middleware that streams files through your API server
- Storing file bytes (base64!) in a database column
- Letting the client choose the key (`key: req.body.filename`) — users overwrite each other's files
- Public buckets for private files (grades, submissions)
