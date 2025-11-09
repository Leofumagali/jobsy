import Link from 'next/link';
import { HiArrowLeft, HiArrowTrendingUp, HiBolt, HiShieldCheck, HiUsers } from 'react-icons/hi2';
import { RegisterForm } from './RegisterForm';

export const metadata = { title: 'Create account — Jobsy' };

const Feature = ({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}) => (
  <div className="flex gap-4 rounded-2xl bg-neutral-50 p-4">
    <div className="mt-2 p-2 h-10 rounded-xl bg-blue-600/10 text-blue-700">
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-neutral-600 text-[15px]">{desc}</p>
    </div>
  </div>
);

const RegisterPage = () => {
  return (
    <main className="flex min-h-svh flex-col bg-neutral-50">
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 lg:py-20">
        <header className="mb-10 flex items-center justify-between">
          <div className="relative flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-blue-600" />
            <p className="absolute text-white left-[11px] text-2xl">J</p>
            <span className="text-xl font-semibold tracking-tight">Jobsy</span>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <HiArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Link>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">
          <section className="rounded-3xl hidden bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] ring-1 ring-black/5 lg:block">
            <div>
              <p className="mb-2 text-sm font-medium tracking-wide text-blue-700">WHY JOIN</p>
              <h1 className="mb-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Publish jobs in minutes.
              </h1>
              <p className="mb-8 max-w-prose text-neutral-600">
                Create your company account and start receiving candidates today. No clutter, only
                what matters.
              </p>

              <div className="grid gap-2">
                <Feature
                  icon={HiBolt}
                  title="Fast posting"
                  desc="Post a new role in under 60 seconds with a minimal form."
                />
                <Feature
                  icon={HiUsers}
                  title="Relevant reach"
                  desc="Your jobs appear to candidates filtering by type, mode and location."
                />
                <Feature
                  icon={HiArrowTrendingUp}
                  title="Simple analytics"
                  desc="Track views and applications (MVP-level, no noise)."
                />
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-emerald-600/10 p-2 text-emerald-700">
                    <HiShieldCheck className="h-5 w-5" />
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Secure by design</p>
                    <p className="text-neutral-600">Server-only auth & httpOnly cookies</p>
                  </div>
                </div>
                <div className="rounded-xl bg-neutral-50 px-4 py-2 text-center">
                  <p className="text-lg font-semibold">+100</p>
                  <p className="text-xs text-neutral-600">companies</p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] ring-1 ring-black/5">
            <RegisterForm />
          </section>
        </div>
      </div>

      <footer className="mt-auto w-full border-t border-neutral-200 bg-white py-6 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Jobsy — All rights reserved.
      </footer>
    </main>
  );
};

export default RegisterPage;
