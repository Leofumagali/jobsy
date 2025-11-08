import { NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/server/firebase/admin';
import { UserCreateSchema, UserSchema } from '@/features/users/schemas';
import { FirebaseError } from 'firebase/app';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    const { email, password, displayName } = UserCreateSchema.parse(await req.json());

    const userRecord = await adminAuth.createUser({
      email,
      password,
      displayName,
    });

    const now = Date.now();
    const userDoc = {
      uid: userRecord.uid,
      email,
      displayName,
      role: 'user',
      createdAt: now,
    };

    const payload = UserSchema.parse(userDoc);
    await adminDb.collection('users').doc(userRecord.uid).set(payload, { merge: false });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    if (err instanceof FirebaseError) {
      const code = err.code;
      if (code === 'auth/email-already-exists') {
        return NextResponse.json({ error: 'EmailAlreadyExists' }, { status: 409 });
      }
      if (code.startsWith('auth/')) {
        return NextResponse.json({ error: code }, { status: 400 });
      }
    }
  }
}
