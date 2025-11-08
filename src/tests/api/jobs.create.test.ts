import { Job, JobCreate } from '@/features/jobs/schemas';

const spies = vi.hoisted(() => {
  const addSpy = vi.fn(async (data: Job) => ({ id: 'job_test_id', data }));
  const collectionSpy = vi.fn(() => ({ add: addSpy }));
  return { addSpy, collectionSpy };
});

vi.mock('@/server/firebase/admin', () => ({
  adminDb: {
    collection: spies.collectionSpy,
  },
}));

import { POST } from '@/app/api/jobs/route';

beforeEach(() => {
  spies.addSpy.mockClear();
  spies.collectionSpy.mockClear();
});

describe('POST /api/jobs (creation)', () => {
  it('A) creates a job and returns 201 with payload', async () => {
    const body: JobCreate = {
      title: 'Frontend Developer',
      company: 'Jobsy Inc.',
      location: 'Barcelona, ES',
      workMode: 'hybrid',
      type: 'full_time',
      description: 'Build delightful UIs.',
      tags: ['react', 'nextjs'],
    };

    const req = new Request('http://localhost/api/jobs', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(201);
    expect(json.id).toBe('job_test_id');

    expect(spies.collectionSpy).toHaveBeenCalledWith('jobs');
    expect(spies.addSpy).toHaveBeenCalledTimes(1);
    const [saved] = spies.addSpy.mock.calls[0];
    expect(typeof saved.createdAt).toBe('number');
    expect(typeof saved.updatedAt).toBe('number');
  });

  it('B) returns 400 on validation error', async () => {
    const wrongBody: JobCreate = {
      title: 'Fe',
      company: 'X',
      location: '',
      tags: [],
      workMode: 'remote',
      type: 'full_time',
      description: 'short',
    };

    const req = new Request('http://localhost/api/jobs', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(wrongBody),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(400);
    expect(json.error).toBe('ValidationError');
    expect(Array.isArray(json.details)).toBe(true);
  });

  it('C) returns 500 on internal error', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    spies.addSpy.mockRejectedValueOnce(new Error('DB crash'));

    const body = {
      title: 'Frontend Developer',
      company: 'Jobsy Inc.',
      location: 'Barcelona',
      workMode: 'remote',
      type: 'full_time',
      description: 'Build delightful UIs.',
      tags: ['react', 'nextjs'],
    };

    const req = new Request('http://localhost/api/jobs', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(500);
    expect(json.error).toBe('InternalError');

    errSpy.mockRestore();
  });
});
