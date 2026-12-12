import { NextResponse } from 'next/server';

const GONE_HEADERS = {
  'Content-Type': 'text/plain; charset=utf-8',
  'Cache-Control': 'public, max-age=86400',
  'X-Robots-Tag': 'noindex, nofollow',
};

export function GET() {
  return new NextResponse(
    'This retired PDF document has been permanently removed. See https://dhruvvawhle.vercel.app/#track-record for Smart India Hackathon 2025 MediMitra details.',
    {
      status: 410,
      headers: GONE_HEADERS,
    },
  );
}

export function HEAD() {
  return new NextResponse(null, {
    status: 410,
    headers: GONE_HEADERS,
  });
}
