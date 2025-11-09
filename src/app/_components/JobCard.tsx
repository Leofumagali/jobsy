import Link from 'next/link';
import { HiMapPin, HiBriefcase, HiGlobeAlt, HiArrowRight } from 'react-icons/hi2';
import type { Job } from './JobsExplorer';

const label = (s: string) => s.replace('_', ' ');

export const JobCard: React.FC<{ job: Job }> = ({ job }) => {
  return (
    <article className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold leading-snug">{job.title}</h3>
        <span className="rounded-lg bg-neutral-100 px-2 py-1 text-xs font-medium capitalize text-neutral-700">
          {label(job.type)}
        </span>
      </div>

      <p className="mb-3 text-neutral-700">{job.company}</p>

      <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
        <span className="inline-flex items-center gap-1">
          <HiMapPin className="h-4 w-4" /> {job.location}
        </span>
        <span className="inline-flex items-center gap-1">
          <HiGlobeAlt className="h-4 w-4" /> {label(job.workMode)}
        </span>
        <span className="inline-flex items-center gap-1">
          <HiBriefcase className="h-4 w-4" />
          {job.salaryMin && job.salaryMax
            ? `${Intl.NumberFormat(undefined, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(job.salaryMin)} – ${Intl.NumberFormat(undefined, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(job.salaryMax)}`
            : 'Salary: N/A'}
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {job.tags.slice(0, 4).map((t) => (
            <span key={t} className="rounded-lg bg-neutral-100 px-2 py-1 text-xs text-neutral-700">
              #{t}
            </span>
          ))}
        </div>
        <Link
          href={`/jobs/${job.id}`}
          className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-2 text-sm font-bold text-white hover:bg-blue-700"
        >
          View <HiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
};
