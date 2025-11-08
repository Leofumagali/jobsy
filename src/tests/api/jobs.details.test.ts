const spies = vi.hoisted(() => {
  type DocSnapshot = {
    exists: boolean;
    id: string;
    data: () => Omit<Job, 'id'> | undefined;
  };

  type GetFn = () => Promise<DocSnapshot>;
  type DocFn = (id: string) => { get: GetFn };
  type CollectionFn = (name: string) => { doc: DocFn };

  const getSpy = vi.fn<GetFn>();
  const docSpy = vi.fn<DocFn>((_id) => ({ get: getSpy }));
  const collectionSpy = vi.fn<CollectionFn>((_name) => ({ doc: docSpy }));

  return { getSpy, docSpy, collectionSpy };
});

vi.mock('@/server/firebase/admin', () => ({
  adminDb: { collection: spies.collectionSpy },
}));

import { GET } from '@/app/api/jobs/[id]/route';
import { Job } from '@/features/jobs/schemas';

beforeEach(() => {
  spies.getSpy.mockReset();
  spies.docSpy.mockReset();
  spies.collectionSpy.mockReset();

  spies.getSpy.mockResolvedValue({
    exists: true,
    id: 'abc',
    data: () => ({
      title: 'Job One',
      company: 'Company One',
      location: 'Barcelona, ES',
      workMode: 'remote',
      type: 'full_time',
      description: 'A proper job description long enough to pass validation',
      tags: ['cool'],
      status: 'active',
      ownerId: 'system',
      createdAt: 1,
      updatedAt: 2,
    }),
  });
});

describe('GET /api/jobs/:id', () => {
  it('A) returns 200 with job', async () => {
    const res = await GET(new Request('http://localhost/api/jobs/abc'), {
      params: Promise.resolve({ id: 'abc' }),
    });

    const json = await res.json();

    expect(res.status).toBe(200);

    expect(json.id).toBe('abc');
    expect(json.title).toBe('Job One');

    expect(spies.collectionSpy).toHaveBeenCalledWith('jobs');
    expect(spies.docSpy).toHaveBeenCalledWith('abc');
    expect(spies.getSpy).toHaveBeenCalledTimes(1);
  });

  it('B) returns 404 when not found', async () => {
    spies.getSpy.mockResolvedValueOnce({
      exists: false,
      id: 'missing',
      data: () => undefined,
    });

    const res = await GET(new Request('http://localhost/api/jobs/missing'), {
      params: Promise.resolve({ id: 'missing' }),
    });

    expect(res.status).toBe(404);
  });

  it('C) returns 500 on internal error', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    spies.getSpy.mockRejectedValueOnce(new Error('db fail'));

    const res = await GET(new Request('http://localhost/api/jobs/oops'), {
      params: Promise.resolve({ id: 'oops' }),
    });

    const json = await res.json();

    expect(res.status).toBe(500);
    expect(json).toEqual(expect.objectContaining({ error: 'InternalError' }));
    expect(errSpy).toHaveBeenCalledTimes(1);

    errSpy.mockRestore();
  });
});
