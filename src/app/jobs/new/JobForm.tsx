'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { JobCreate, JobCreateSchema } from '@/features/jobs/schemas';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { z } from 'zod';

export const JobForm = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<
    z.input<typeof JobCreateSchema>,
    Record<string, never>,
    z.output<typeof JobCreateSchema>
  >({
    resolver: zodResolver(JobCreateSchema),
  });

  const onSubmit = async (data: JobCreate) => {
    try {
      setLoading(true);
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data }),
      });
      if (!res.ok) throw new Error('Failed to create job');

      router.push('/');
      router.refresh();
    } catch (err) {
      console.error('create job error:', err);
      alert('Failed to create job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-neutral-700">Title</label>
          <input
            {...register('title')}
            className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          {errors.title && <p className="text-sm text-red-500">{errors.title.message}</p>}
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-neutral-700">Company</label>
          <input
            {...register('company')}
            className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          {errors.company && <p className="text-sm text-red-500">{errors.company.message}</p>}
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-neutral-700">Location</label>
          <input
            {...register('location')}
            className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-neutral-700">Work Mode</label>
          <select
            {...register('workMode')}
            className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">Onsite</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-neutral-700">Job Type</label>
          <select
            {...register('type')}
            className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="full_time">Full-time</option>
            <option value="part_time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-sm font-medium text-neutral-700">
            Tags (comma separated)
          </label>
          <input
            {...register("tags", {
              setValueAs: (v) =>
                typeof v === "string"
                  ? v.split(",").map((s) => s.trim()).filter(Boolean)
                  : [],
            })}
            placeholder="react, nextjs, node"
            className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          {errors.tags && <p className="text-sm text-red-500">{errors.tags.message}</p>}
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-1 text-sm font-medium text-neutral-700">Min Salary (€)</label>
          <input
            type="number"
            {...register("salaryMin", {
              setValueAs: (v) => (v === "" ? undefined : Number(v)),
            })}
            className="w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          {errors.salaryMin && <p className="text-sm text-red-500">{errors.salaryMin.message}</p>}
        </div>

        <div>
          <label className="mb-1 text-sm font-medium text-neutral-700">Max Salary (€)</label>
          <input
            type="number"
            {...register("salaryMax", {
              setValueAs: (v) => (v === "" ? undefined : Number(v)),
            })}
            className="w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          {errors.salaryMax && <p className="text-sm text-red-500">{errors.salaryMax.message}</p>}
        </div>
      </div>

      <div className="mt-6">
        <label className="mb-1 text-sm font-medium text-neutral-700">Description</label>
        <textarea
          {...register('description')}
          rows={5}
          className="w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-8 w-full rounded-xl bg-blue-600 py-3 text-white font-medium hover:bg-blue-700 transition disabled:opacity-60 cursor-pointer"
      >
        {loading ? 'Creating...' : 'Create Job'}
      </button>
    </form>
  );
};
