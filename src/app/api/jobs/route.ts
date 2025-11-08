import { NextResponse } from 'next/server';
import { z } from 'zod';
import { adminDb } from '@/server/firebase/admin';
import { JobCreateSchema, JobSchema } from '@/features/jobs/schemas';

export async function GET() {
  try {
    const snap = await adminDb
      .collection('jobs')
      .where('status', '==', 'active')
      .orderBy('createdAt', 'desc')
      .get();

    const items = snap.docs.map((d) => JobSchema.parse({ id: d.id, ...d.data() }));
    return NextResponse.json({ items });
  } catch (err) {
    console.error('GET /api/jobs error', err);
    return NextResponse.json({ error: 'InternalError' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = JobCreateSchema.parse(json);

    const now = Date.now();
    const data = {
      ...parsed,
      tags: parsed.tags ?? [],
      status: 'active' as const,
      ownerId: 'system',
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await adminDb.collection('jobs').add(data);
    const created = JobSchema.parse({ id: docRef.id, ...data });

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'ValidationError', details: err.issues }, { status: 400 });
    }
    console.error('POST /api/jobs error', err);
    return NextResponse.json({ error: 'InternalError' }, { status: 500 });
  }
}
