import { NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/server/firebase/admin';
import { JobSchema } from '@/features/jobs/schemas';
import { cookies } from 'next/headers';
import { Role } from '@/features/users/schemas';

export const runtime = 'nodejs';

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { id } = await params;

  try {
    const doc = await adminDb.collection('jobs').doc(id).get();
    if (!doc.exists) return NextResponse.json({ error: 'NotFound' }, { status: 404 });

    const job = JobSchema.parse({ id: doc.id, ...doc.data() });
    return NextResponse.json(job, { status: 200 });
  } catch (err) {
    console.error('GET /api/jobs/:id error', err);
    return NextResponse.json({ error: 'InternalError' }, { status: 500 });
  }
}

type ParamsSync = { id: string };
type ParamsAsync = Promise<{ id: string }>;
type Ctx = { params: ParamsSync | ParamsAsync };

function isPromise<T>(v: unknown): v is Promise<T> {
  return typeof (v as { then?: unknown }).then === 'function';
}

async function resolveParams(ctx: Ctx): Promise<ParamsSync> {
  return isPromise(ctx.params) ? await ctx.params : ctx.params;
}

type UserDoc = { role?: Role };
type JobDocMinimal = { ownerId: string };

export async function DELETE(_req: Request, ctx: Ctx) {
  try {
    const { id } = await resolveParams(ctx);

    const cookieName = 'app_session';
    const session = (await cookies()).get(cookieName)?.value;

    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const decoded = await adminAuth.verifySessionCookie(session, true);
    const uid = decoded.uid;

    const userSnap = await adminDb.collection('users').doc(uid).get();
    const userData = (userSnap.data() as UserDoc | undefined) ?? {};
    const role: Role = userData.role ?? 'user';

    const jobRef = adminDb.collection('jobs').doc(id);
    const jobSnap = await jobRef.get();

    if (!jobSnap.exists) return NextResponse.json({ error: 'NotFound' }, { status: 404 });

    const job = jobSnap.data() as JobDocMinimal | undefined;
    if (!job) return NextResponse.json({ error: 'CorruptedJob' }, { status: 500 });

    const isOwner = job.ownerId === uid;
    const isAdmin = role === 'admin';
    if (!isOwner && !isAdmin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    await jobRef.delete();

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err: unknown) {
    console.error('DELETE /api/jobs/[id] error:', err);
    return NextResponse.json({ error: 'InternalError' }, { status: 500 });
  }
}
