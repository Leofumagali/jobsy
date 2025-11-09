import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { z, ZodError } from 'zod';
import { adminAuth } from '@/server/firebase/admin';
import { signInWithPasswordServer } from '@/server/firebase/identity';

export const runtime = 'nodejs';

const LoginBody = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(8).max(128),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { email, password } = LoginBody.parse(body);

    const { idToken } = await signInWithPasswordServer(email, password);

    const expiresIn = Number(process.env.SESSION_COOKIE_MAX_DAYS ?? 5) * 24 * 60 * 60 * 1000;

    const sessionCookie = await adminAuth.createSessionCookie(idToken, { expiresIn });

    (await cookies()).set('app_session', sessionCookie, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: Math.floor(expiresIn / 1000),
      path: '/',
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err: unknown) {
    if (err instanceof ZodError) {
      const flat = err.flatten((issue) => issue.message);
      return NextResponse.json({ error: 'ValidationError', issues: flat }, { status: 422 });
    }

    const msg = err instanceof Error ? err.message : '';
    if (
      msg.includes('EMAIL_NOT_FOUND') ||
      msg.includes('INVALID_PASSWORD') ||
      msg.includes('USER_DISABLED')
    ) {
      return NextResponse.json({ error: 'InvalidCredentials' }, { status: 401 });
    }

    console.error('POST /api/auth/login unexpected error:', err);
    return NextResponse.json({ error: 'LoginFailed' }, { status: 500 });
  }
}
