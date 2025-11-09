'use client';

import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiMagnifyingGlass } from 'react-icons/hi2';
import { JobCard } from './JobCard';

const WorkModeEnum = z.enum(['remote', 'hybrid', 'onsite']);
const JobTypeEnum = z.enum(['full_time', 'part_time', 'contract', 'internship']);

const FilterSchema = z.object({
  q: z.string().optional(),
  location: z.string().optional(),
  workMode: WorkModeEnum.or(z.literal('')).optional(),
  type: JobTypeEnum.or(z.literal('')).optional(),
});
type Filters = z.infer<typeof FilterSchema>;

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  workMode: z.infer<typeof WorkModeEnum>;
  type: z.infer<typeof JobTypeEnum>;
  salaryMin?: number;
  salaryMax?: number;
  tags: string[];
  description: string;
  ownerId: string;
  status: 'active' | 'archived';
  createdAt: number;
  updatedAt: number;
};

export const JobsExplorer: React.FC<{ initialJobs: Job[] }> = ({ initialJobs }) => {
  const { register, watch, reset } = useForm<Filters>({
    resolver: zodResolver(FilterSchema),
    defaultValues: { q: '', location: '', workMode: '', type: '' },
  });

  const filters = watch();

  const filtered = useMemo(() => {
    const q = (filters.q ?? '').toLowerCase().trim();
    const loc = (filters.location ?? '').toLowerCase().trim();
    const wm = (filters.workMode ?? '') as Filters['workMode'];
    const tp = (filters.type ?? '') as Filters['type'];

    return initialJobs.filter((j) => {
      if (j.status !== 'active') return false;
      if (
        q &&
        !`${j.title} ${j.company} ${j.description} ${j.tags.join(' ')}`.toLowerCase().includes(q)
      )
        return false;
      if (loc && !j.location.toLowerCase().includes(loc)) return false;
      if (wm && j.workMode !== wm) return false;
      if (tp && j.type !== tp) return false;
      return true;
    });
  }, [initialJobs, filters]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm">
        <form className="grid grid-cols-1 gap-3 md:grid-cols-5">
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium text-neutral-600">Search</label>
            <div className="relative">
              <input
                {...register('q')}
                placeholder="Title, company, tags…"
                className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 pl-10 outline-none transition focus:border-blue-600"
              />
              <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-600">Location</label>
            <input
              {...register('location')}
              placeholder="e.g. Barcelona"
              className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-600">Work mode</label>
            <select
              {...register('workMode')}
              className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
            >
              <option value="">Any</option>
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
              <option value="onsite">Onsite</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-neutral-600">Type</label>
            <select
              {...register('type')}
              className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600"
            >
              <option value="">Any</option>
              <option value="full_time">Full-time</option>
              <option value="part_time">Part-time</option>
              <option value="contract">Contract</option>
              <option value="internship">Internship</option>
            </select>
          </div>
        </form>

        <div className="mt-3 flex items-center justify-between">
          <p className="text-sm text-neutral-500">
            Showing <span className="font-medium text-neutral-800">{filtered.length}</span> jobs
          </p>
          <button
            type="button"
            onClick={() => reset({ q: '', location: '', workMode: '', type: '' })}
            className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-neutral-50"
          >
            Clear filters
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-neutral-200 bg-white p-8 text-center text-neutral-600 ">
            No jobs match your filters.
          </div>
        )}
      </div>
    </div>
  );
};
