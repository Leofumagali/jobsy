import { adminDb } from '@/server/firebase/admin';
import { JobSchema, JobCreateSchema } from '../schemas';

export const createJob = async (payload: unknown, ownerId: string) => {
  const parsed = JobCreateSchema.parse(payload);

  const now = Date.now();
  const data = {
    ...parsed,
    tags: parsed.tags ?? [],
    status: 'active' as const,
    ownerId,
    createdAt: now,
    updatedAt: now,
  };

  const docRef = await adminDb.collection('jobs').add(data);
  return JobSchema.parse({ id: docRef.id, ...data });
};
