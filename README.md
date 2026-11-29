# ClipPilot AI

AI-assisted video repurposing workspace. This repository starts with a local-first MVP foundation and a clear authorization boundary: process video files that you own or are licensed to use. A public YouTube URL is not permission to download or republish its audiovisual content.

## Current MVP

- Next.js App Router + TypeScript
- Dashboard shell and navigation
- Authorized local video upload
- Background-ready job model (in-memory demo adapter for development)
- Clip workspace and render-job status UI
- API boundary for later transcription, highlight detection, FFmpeg rendering, and YouTube OAuth publishing

## Requirements

- Node.js 20.9+
- npm
- FFmpeg installed and available on PATH for video rendering

## Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Important limitations

This first commit is a development foundation, not a production SaaS. The demo job store is in-memory and resets when the server restarts. Production deployment requires durable database storage, a worker/queue, private object storage, authentication, tenant isolation, rate limits, billing, monitoring, and security review.

YouTube channel monitoring can use permitted metadata/API mechanisms, but downloading or reusing third-party audiovisual content requires appropriate rights and authorization. YouTube publishing must use the user's explicit OAuth consent and comply with YouTube API policies.
