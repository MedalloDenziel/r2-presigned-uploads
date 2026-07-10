# r2-presigned-uploads

A minimal, secure file-upload flow using presigned PUT URLs for Cloudflare R2 (S3-compatible),
signed with `aws4fetch`.

## Overview

Routing file uploads through your own server wastes bandwidth and adds latency. This
project demonstrates the presigned-URL pattern: the client requests a short-lived,
signed upload URL from the backend, then uploads the file directly to object storage —
the backend never touches the file bytes. This is a generic rebuild of an upload
pattern used in a real production system (screenshots, evidence files, attachments),
with no proprietary code or data included.

## Features

- Presigned PUT URL generation for Cloudflare R2 using `aws4fetch` (no AWS SDK needed)
- Direct client-to-storage upload (backend never proxies file bytes)
- Configurable expiry and content-type restrictions on generated URLs
- Example client-side upload flow

## Tech Stack

- Node.js / TypeScript (or Cloudflare Workers)
- `aws4fetch` for request signing
- Cloudflare R2 (S3-compatible object storage)

## Architecture

```
Client                          Backend                         R2 Bucket
  │  1. POST /upload/request ──►  │
  │                                │ 2. sign PUT URL (aws4fetch)
  │  ◄── 3. presigned URL ────────│
  │
  │  4. PUT file directly to signed URL ─────────────────────────►
```

## Screenshots / Demo

![screenshot](./docs/screenshot.png) - (to be added)

## Getting Started

### Prerequisites

- Node.js 20+
- Cloudflare R2 bucket + API token (Account ID, Access Key ID, Secret Access Key)

### Installation

```bash
git clone https://github.com/MedalloDenziel/r2-presigned-uploads.git
cd r2-presigned-uploads
npm install
```

### Running locally

```bash
cp .env.example .env
npm run dev
```

## Project Structure

```
src/
├── storage/
│   └── presign.ts   # generates signed PUT URLs via aws4fetch
├── routes/
│   └── upload.ts     # requests a presigned URL for the client
└── index.ts
```

## Notes

Given more time, I'd add server-side validation of the uploaded object (size/type)
via an R2 event notification or a follow-up HEAD request.

## License

MIT
