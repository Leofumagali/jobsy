import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { adminAuth } from '@/server/firebase/admin';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const cookieName = 'app_session';
    const session = (await cookies()).get(cookieName)?.value;
    if (!session) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    const decoded = await adminAuth.verifySessionCookie(session, true);

    const user = {
      uid: decoded.uid,
      email: decoded.email ?? null,
      displayName: decoded.name ?? null,
    };

    return NextResponse.json({ user }, { status: 200 });
  } catch {
    return NextResponse.json({ user: null }, { status: 200 });
  }
}
