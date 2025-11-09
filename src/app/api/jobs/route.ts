import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createJob, fetchJobs } from '@/features/jobs/api';
import { getServerUser } from '@/lib/getServerUser';

export async function GET() {
  try {
    const items = await fetchJobs();

    return NextResponse.json({ items });
  } catch (err) {
    console.error('GET /api/jobs error', err);
    return NextResponse.json({ error: 'InternalError' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getServerUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const json = await req.json();
    const job = await createJob(json, user.uid);

    return NextResponse.json(job, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "ValidationError", details: err.issues }, { status: 400 });
    }
    console.error("POST /api/jobs error", err);
    return NextResponse.json({ error: "InternalError" }, { status: 500 });
  }
}