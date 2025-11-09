import { getServerUser } from "@/lib/getServerUser";
import { fetchJobs } from "@/features/jobs/api";
import Link from "next/link";
import { DashboardActions } from "./_components/DashboardActions";
import { HiArrowLeft } from "react-icons/hi2";

const Dashboard = async () => {
  const [user, jobs] = await Promise.all([getServerUser(), fetchJobs()]);

  if (!user || user.role !== "admin") {
    return (
      <div className="flex h-screen items-center justify-center text-neutral-600">
        Unauthorized
      </div>
    );
  }

  return (
    <main className="min-h-svh bg-neutral-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex justify-between">
          <h1 className="mb-8 text-3xl font-bold tracking-tight">
            Admin Dashboard
          </h1>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition hover:text-blue-700"
          >
            <HiArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Active Jobs", value: jobs.filter((j) => j.status === "active").length },
            { label: "Archived Jobs", value: jobs.filter((j) => j.status === "archived").length },
            { label: "Total Jobs", value: jobs.length },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-neutral-200 bg-white p-4 text-center shadow-sm"
            >
              <p className="text-2xl font-bold text-blue-600">{item.value}</p>
              <p className="text-sm text-neutral-600">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <h2 className="border-b border-neutral-200 p-4 text-lg font-semibold">Latest Jobs</h2>
          <ul>
            {jobs.slice(0, 6).map((job) => (
              <li
                key={job.id}
                className="flex items-center justify-between p-4 hover:bg-neutral-50 transition"
              >
                <div className="flex flex-col">
                  <p className="font-medium text-neutral-900">{job.title}</p>
                  <p className="text-sm text-neutral-500">{job.company}</p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-xs text-neutral-400">
                    {new Date(job.createdAt).toLocaleDateString()}
                  </span>
                
                <DashboardActions jobId={job.id} />  
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 text-right">
          <Link
            href="/jobs/new"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-blue-700"
          >
            + Create Job
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;