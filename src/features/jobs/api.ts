import { Job, JobCreate } from './schemas';

export async function listJobs(): Promise<{ items: Job[] }> {
  const res = await fetch('/api/jobs', { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch jobs');
  return res.json();
}

export async function createJob(data: JobCreate): Promise<Job> {
  const res = await fetch('/api/jobs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error('Failed to create job');

  return res.json();
}
