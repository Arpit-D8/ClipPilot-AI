# ClipPilot AI

AI-assisted video repurposing workspace. This repository starts with a local-first MVP foundation and a clear authorization boundary: process video files that you own or are licensed to use. A public YouTube URL is not permission to download or republish its audiovisual content.

## Current MVP

- Next.js App Router + TypeScript
- Responsive creator dashboard
- Local video upload endpoint for MP4, MOV, WEBM, and MKV (500 MB application validation)
- Uploaded source metadata displayed in the current browser session
- Health endpoint at `/api/health`
- Setup documentation and implementation roadmap

## Requirements

- Node.js 20.9+
- npm

## Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Important limitations

This is an early development foundation, not a production SaaS. Uploads are stored on the local server filesystem. There is no durable database, authentication, tenant isolation, background queue, transcription, highlight detection, FFmpeg rendering, billing, or YouTube publishing yet. Local filesystem storage is not suitable for serverless deployment or multi-instance scaling.

Production requires durable storage, a worker/queue, private object storage, authentication, tenant isolation, rate limits, usage metering, monitoring, and security review.

YouTube channel monitoring may use permitted metadata/API mechanisms, but downloading or reusing third-party audiovisual content requires appropriate rights and authorization. YouTube publishing must use the user's explicit OAuth consent and comply with YouTube API policies.

See [docs/ROADMAP.md](docs/ROADMAP.md) for the implementation plan.
