import { JobsExplorer } from '@/app/_components/JobsExplorer';
import { Header } from '@/components/layout/Header';
import { fetchJobs } from '@/features/jobs/api';
import { getServerUser } from '@/lib/getServerUser';

const HomePage = async () => {
  const [user, jobs] = await Promise.all([getServerUser(), fetchJobs()]);

  return (
    <main className="flex min-h-svh flex-col bg-neutral-50">
      <Header user={user} />
      <div className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 lg:py-12">
        <JobsExplorer initialJobs={jobs ?? []} />
      </div>
      <footer className="mt-auto w-full border-t border-neutral-200 bg-white py-6 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Jobsy — All rights reserved.
      </footer>
    </main>
  );
};

export default HomePage;
