const spies = vi.hoisted(() => {
  const getSpy = vi.fn(async () => ({
    docs: [
      {
        id: 'a',
        data: () => ({
          title: 'Job One',
          company: 'Company One',
          location: 'Barcelona, ES',
          workMode: 'remote',
          type: 'full_time',
          description: 'Jobs description one',
          tags: ['cool'],
          status: 'active',
          ownerId: 'System',
          createdAt: 1,
          updatedAt: 2,
        }),
      },
      {
        id: 'b',
        data: () => ({
          title: 'Job Two',
          company: 'Company Two',
          location: 'Barcelona, ES',
          workMode: 'onsite',
          type: 'full_time',
          description: 'Jobs description two',
          tags: ['nice'],
          status: 'active',
          ownerId: 'System',
          createdAt: 3,
          updatedAt: 4,
        }),
      },
    ],
  }));

  const orderBySpy = vi.fn((_field: string, _dir: 'asc' | 'desc') => ({ get: getSpy }));
  const whereSpy = vi.fn(() => ({ orderBy: orderBySpy }));
  const collectionSpy = vi.fn(() => ({ where: whereSpy }));

  return { getSpy, collectionSpy, whereSpy, orderBySpy };
});

vi.mock('@/server/firebase/admin', () => ({
  adminDb: { collection: spies.collectionSpy },
}));

import { GET } from '@/app/api/jobs/route';

beforeEach(() => {
  spies.getSpy.mockClear();
  spies.orderBySpy.mockClear();
  spies.whereSpy.mockClear();
  spies.collectionSpy.mockClear();
});

describe('GET /api/jobs', () => {
  it('A) returns 200 with items', async () => {
    const res = await GET();
    const json = await res.json();

    expect(res.status).toBe(200);

    expect(Array.isArray(json.items)).toBe(true);
    expect(json.items).toHaveLength(2);
    expect(spies.collectionSpy).toHaveBeenCalledWith('jobs');
    expect(json.items[0]).toEqual(
      expect.objectContaining({ id: 'a', title: 'Job One', createdAt: 1 }),
    );
    expect(json.items[1]).toEqual(
      expect.objectContaining({ id: 'b', title: 'Job Two', createdAt: 3 }),
    );
  });

  it('B) returns [] when no documents', async () => {
    spies.getSpy.mockResolvedValueOnce({ docs: [] });
    const res = await GET();
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.items).toEqual([]);
  });

  it('C) returns 500 on internal error', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    spies.getSpy.mockRejectedValueOnce(new Error('db fail'));

    const res = await GET();
    const body = await res.json();

    expect(res.status).toBe(500);
    expect(body).toEqual(expect.objectContaining({ error: 'InternalError' }));

    errSpy.mockRestore();
  });
});
