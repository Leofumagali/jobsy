import { redirect } from 'next/navigation';
import { JobForm } from './JobForm';
import Link from 'next/link';
import { HiArrowLeft } from 'react-icons/hi2';
import { getServerUser } from '@/lib/getServerUser';

const NewJobPage = async () => {
  const user = await getServerUser();
  if (!user) redirect('/login');

  return (
    <main className="pt-12 flex min-h-svh flex-col bg-neutral-50">
      <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
        <div className='mb-6 flex justify-between'>
          <h1 className="text-2xl font-semibold text-neutral-800">Create a New Job</h1>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium shadow-sm hover:shadow"
          >
            <HiArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Link>
        </div>
        
        <JobForm />
      </div>
    </main>
  );
};

export default NewJobPage;
