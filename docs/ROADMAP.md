# ClipPilot AI implementation roadmap

## Delivered in the foundation commit

- Next.js App Router + TypeScript application shell
- Responsive creator workspace dashboard
- Local authorized-video upload endpoint (500 MB application validation)
- Upload metadata returned to the dashboard
- Environment template and setup documentation
- Basic health endpoint

## Next implementation milestones

1. Durable source and job records (MongoDB) with per-user ownership.
2. Worker queue and storage abstraction (Redis/BullMQ + private object storage).
3. FFmpeg media probing, vertical crop, and subtitle burn-in.
4. Transcription and highlight scoring behind a provider interface.
5. Clip review/editing and downloadable exports.
6. Authentication, tenant isolation, usage metering, and billing.
7. YouTube OAuth and user-authorized publishing.
8. Channel upload monitoring using permitted YouTube API metadata.

## Non-negotiable media rights boundary

A public YouTube URL is not authorization to download or reuse the audiovisual work. Source ingestion must use user-uploaded files, creator-authorized files, or a properly licensed source. YouTube channel monitoring is metadata monitoring; it must not silently become unauthorized media downloading.

## Current limitations

- Uploads are stored on the local server filesystem.
- Upload metadata is held only in the browser session; there is no durable database yet.
- No transcription, highlight detection, FFmpeg rendering, background worker, account system, or YouTube publishing is implemented yet.
- Local filesystem uploads are not suitable for serverless production deployment or multi-instance scaling.
