import { adminDb } from '@/server/firebase/admin';

export const deleteJob = async (id: string) => {
  const ref = adminDb.collection('jobs').doc(id);
  const snap = await ref.get();

  if (!snap.exists) throw new Error('JobNotFound');

  await ref.delete();
  return { ok: true };
};
