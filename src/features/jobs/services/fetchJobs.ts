import { adminDb } from '@/server/firebase/admin';
import { JobSchema } from '../schemas';

export const fetchJobs = async () => {
  const snap = await adminDb
    .collection('jobs')
    .where('status', '==', 'active')
    .orderBy('createdAt', 'desc')
    .get();

  return snap.docs.map((d) => JobSchema.parse({ id: d.id, ...d.data() }));
};
