import Link from "next/link";
import { notFound } from "next/navigation";
import {
  HiArrowLeft, HiBuildingOffice2, HiMapPin, HiClock, HiCurrencyEuro,
  HiTag
} from "react-icons/hi2";
import { JobSchema, type Job } from "@/features/jobs/schemas";
import { getServerUser } from "@/lib/getServerUser";
import { AdminActions } from "./_components/AdminActions";
import { JobActions } from "./_components/JobActions";
import { SubmitActions } from "./_components/SubmitActions";

export const runtime = "nodejs";

type Props = { params: { id: string } | Promise<{ id: string }> };

const getJob = async (id: string): Promise<Job | null> => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/jobs/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    return JobSchema.parse(json);
  } catch {
    return null;
  }
};

const getRelated = async (job: Job): Promise<Job[]> => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/jobs`, { cache: "no-store" });
    const { items } = await res.json();
    const all = (items as Job[]).filter((j) => j.id !== job.id);

    const scored = all
      .map((j) => ({
        job: j,
        score:
          (j.company === job.company ? 3 : 0) +
          j.tags.filter((t) => job.tags?.includes(t)).length,
      }))
      .sort((a, b) => b.score - a.score);
    return scored.slice(0, 2).map((s) => s.job);
  } catch {
    return [];
  }
};

const fmtSalary = (min?: number, max?: number) => {
  if (!min && !max) return null;
  const mm = (n: number) => `${n.toLocaleString()}€`;
  return `${min ? mm(min) : "—"}${max ? ` – ${mm(max)}` : ""}`;
};

export default async function JobDetailPage({ params }: Props) {
  const { id } = await Promise.resolve(params);
  const [job, me] = await Promise.all([getJob(id), getServerUser()]);
  if (!job) notFound();

  const related = await getRelated(job);
  const salary = fmtSalary(job.salaryMin, job.salaryMax);
  const posted = new Date(job.createdAt).toLocaleDateString();

  const isOwner = me && job.ownerId === me.uid;
  const isAdmin = me?.role === "admin";

  return (
    <main className="min-h-100svh bg-linear-to-b from-neutral-50 to-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 lg:py-16">
        
        <nav className="flex justify-between">
          <div className="ml-4 mb-6 text-sm text-neutral-500">
            <Link href="/" className="hover:underline">Jobs</Link>
            <span className="mx-2">/</span>
            <span className="text-neutral-700">{job.company}</span>
          </div>

          <div className="mr-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition hover:text-blue-700"
              >
                <HiArrowLeft className="h-4 w-4" />
                Back to jobs
              </Link>
            </div>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1fr,360px]">
          <section>
            <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
              <div className="absolute inset-0 -z-10 bg-linear-to-b from-blue-50/50 via-transparent to-transparent" />

              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
                    {job.title}
                  </h1>
                  <p className="mt-1 text-lg font-medium text-blue-700 flex items-center gap-2">
                    <HiBuildingOffice2 className="h-5 w-5" />
                    {job.company}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-neutral-600">
                    <span className="inline-flex items-center gap-1.5">
                      <HiMapPin className="h-4 w-4 text-neutral-500" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <HiClock className="h-4 w-4 text-neutral-500" />
                      {job.workMode} · {job.type.replace("_", " ")}
                    </span>
                    <span className="text-neutral-400">Posted {posted}</span>
                  </div>
                </div>

                {salary && (
                  <div className="rounded-xl bg-blue-50 px-4 py-2 text-blue-800 font-medium shadow-sm">
                    <HiCurrencyEuro className="mr-1 inline-block h-4 w-4 text-blue-700" />
                    {salary}
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <JobActions job={job} />
                {(isOwner || isAdmin) && <AdminActions jobId={job.id} />}
              </div>

              <hr className="my-8 border-neutral-200" />

              <article className="prose prose-neutral max-w-none">
                <p className="whitespace-pre-line leading-relaxed text-neutral-800">
                  {job.description}
                </p>
              </article>

              {job.tags?.length ? (
                <div className="mt-8 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full bg-blue-100/70 px-3 py-1 text-sm font-medium text-blue-800"
                    >
                      <HiTag className="h-4 w-4" /> {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            {related.length > 0 && (
              <div className="mt-6">
                <h2 className="mb-4 text-lg font-semibold text-neutral-900">
                  Related positions
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      href={`/jobs/${r.id}`}
                      className="block rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-semibold text-neutral-900">{r.title}</h3>
                        <span className="text-xs text-neutral-400">
                          {new Date(r.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-blue-700">{r.company}</p>
                      <p className="mt-2 text-sm text-neutral-600">
                        {r.location} · {r.workMode} · {r.type.replace("_", " ")}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>

          <SubmitActions />
        </div>
      </div>
    </main>
  );
}
