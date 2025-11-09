import Link from 'next/link';
import { LoginForm } from './LoginForm';
import { HiArrowLeft } from 'react-icons/hi';

export const metadata = { title: 'Sign in — Jobsy' };

const LoginPage = () => {
  return (
    <main className="flex min-h-svh flex-col bg-neutral-50">
      <div className="flex-1 mx-auto max-w-6xl px-4 py-12 lg:py-30">
        <header className="mb-10 flex items-center justify-between">
          <div className="relative flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-blue-600" />
            <p className="absolute text-white left-[11px] text-2xl">J</p>
            <span className="text-xl font-semibold tracking-tight">Jobsy</span>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium shadow-sm hover:shadow"
          >
            <HiArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Link>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">
          <section className="rounded-3xl hidden bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] ring-1 ring-black/5 lg:block">
            <p className="mb-2 text-sm font-medium tracking-wide text-blue-700">WELCOME</p>
            <h1 className="mb-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Build your career portfolio, easily
            </h1>
            <p className="mb-8 max-w-prose text-neutral-600">
              Sign in to post jobs (companies) or explore open positions (candidates).
            </p>

            <ol className="space-y-5">
              {[
                ['Sign in', 'Use your email and password. No distractions.'],
                ['Browse jobs', 'Filter by location, work mode, and type.'],
                ['Apply', 'Open the job details and follow instructions.'],
              ].map(([title, desc], i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-blue-600 text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="text-neutral-600">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 grid grid-cols-3 gap-6 text-center">
              {[
                ['+100', 'Companies'],
                ['9.5%', 'Avg. response'],
                ['225K', 'Visits'],
              ].map(([num, label]) => (
                <div key={label} className="rounded-2xl bg-neutral-50 p-4">
                  <p className="text-2xl font-semibold">{num}</p>
                  <p className="text-xs text-neutral-600">{label}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] ring-1 ring-black/5">
            <LoginForm />
          </section>
        </div>
      </div>
      <footer className="mt-auto mb-8 text-center text-sm text-neutral-500">
        © 2025 Jobsy — All rights reserved.
      </footer>
    </main>
  );
};

export default LoginPage;
