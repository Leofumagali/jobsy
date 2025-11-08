import { z } from 'zod';

const SignInResponse = z.object({
  idToken: z.string(),
  refreshToken: z.string(),
  localId: z.string(),
  email: z.string().optional(),
});

type IdentityError = {
  error?: { code?: number; message?: string; status?: string };
};

function isIdentityError(x: unknown): x is IdentityError {
  return !!x && typeof x === 'object' && 'error' in x;
}

export async function signInWithPasswordServer(email: string, password: string) {
  const key = process.env.NEXT_PUBLIC_FIREBASE_API_KEY!;
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${key}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    },
  );

  const json = (await res.json()) as unknown;

  if (!res.ok) {
    if (isIdentityError(json)) {
      const msg = json.error?.message ?? 'SIGNIN_FAILED';
      throw new Error(msg);
    }
    throw new Error('SIGNIN_FAILED');
  }

  return SignInResponse.parse(json);
}
