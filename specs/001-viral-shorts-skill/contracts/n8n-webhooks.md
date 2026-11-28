# Contract: n8n Webhooks

Both webhooks require header `X-Shorts-Token: <token>`. The token lives in an n8n Header Auth
credential and, on the laptop, in the environment variable named by `settings.n8n.tokenEnv`.
The Upload-Post API key exists only in n8n.

## `POST /webhook/short-platforms`

Request: `{ "user": "default" }`

Response 200:

```json
{ "connected": ["youtube"], "all": ["youtube", "instagram", "tiktok", "linkedin"] }
```

n8n: Webhook → HTTP Request `GET https://api.upload-post.com/api/uploadposts/users/{user}`
→ map non-empty `social_accounts` keys → Respond.

## `POST /webhook/post-short` (multipart)

Fields:

| Field | Type | Notes |
|---|---|---|
| `video` | file | MP4, ≤ 200 MB |
| `job` | JSON string | see below |

```json
{
  "user": "default",
  "platforms": ["youtube"],
  "scheduledFor": "2026-12-01T18:00:00",
  "timezone": "Europe/Berlin",
  "copy": {
    "youtube":  { "title": "...", "description": "... Music: ... (CC BY 4.0)", "tags": ["..."] },
    "linkedin": { "description": "..." }
  }
}
```

n8n maps to Upload-Post `POST /api/upload`: `user`, `platform[]`, `video`, `title`,
`youtube_description`, `tags`, `privacyStatus=public`, `media_type=REELS` (Instagram),
`linkedin_description`, `visibility=PUBLIC`, `scheduled_date`, `timezone`.
Never sets `youtube_publish_at` (forces private).

Response 200/202:

```json
{
  "ok": true,
  "jobId": "...",
  "requestId": "...",
  "results": { "youtube": { "url": "...", "postId": "...", "error": null } },
  "usage": { "count": 3, "limit": 10 }
}
```

Errors: `{ "ok": false, "platform": "youtube", "error": "..." }` with the Upload-Post status
passed through (429 = quota reached).
