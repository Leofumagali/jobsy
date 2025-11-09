import { cookies } from 'next/headers';
import { adminAuth, adminDb } from '@/server/firebase/admin';
import { Me } from '@/features/users/schemas';

export const getServerUser = async (): Promise<Me> => {
  const cookieName = 'app_session';
  const session = (await cookies()).get(cookieName)?.value;
  
  if (!session) return null;

  try {
    const decoded = await adminAuth.verifySessionCookie(session, true);
    const snap = await adminDb.collection('users').doc(decoded.uid).get();
    return snap.exists ? (snap.data() as Me) : null;
  } catch {
    return null;
  }
};
