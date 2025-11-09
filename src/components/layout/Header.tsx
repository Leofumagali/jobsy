'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HiChevronDown, HiArrowRightOnRectangle, HiUserCircle, HiSquares2X2, HiPlus } from 'react-icons/hi2';
import { Me } from '@/features/users/schemas';

export const Header: React.FC<{ user: Me }> = ({ user }) => {
  const [open, setOpen] = useState(false);

  const onLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.reload();
  };

  return (
    <header className="w-full border-b z-100 border-neutral-200 bg-white/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="relative flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-blue-600" />
          <p className="absolute text-white left-[11px] text-2xl">J</p>
          <span className="text-lg font-semibold tracking-tight">Jobsy</span>
        </Link>

        {!user ? (
          <nav className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-bold shadow-sm hover:shadow"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-blue-700"
            >
              Create account
            </Link>
          </nav>
        ) : (
          <div className="relative">
            <button
              onClick={() => setOpen((s) => !s)}
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm shadow-sm hover:border-blue-200 hover:bg-blue-50 cursor-pointer"
            >
              <HiUserCircle className="h-5 w-5 text-blue-700" />
              <span className="font-medium">{user.displayName ?? 'Account'}</span>
              <HiChevronDown className="h-4 w-4 text-neutral-500" />
            </button>

            {open && (
              <div
                onMouseLeave={() => setOpen(false)}
                className="absolute right-0 z-999 mt-2 w-56 rounded-xl border border-neutral-200 bg-white p-2 shadow-lg"
              >
                
                <div className="px-3 py-2 text-xs text-neutral-500">{user.email ?? ''}</div>
                {user.role === 'admin' && <Link
                  href="/dashboard"
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-neutral-50"
                >
                  <div className='flex w-full items-center gap-2'>
                    <HiSquares2X2 className="h-4 w-4"/>
                    Dashboard
                  </div>
                </Link>}
                <Link
                  href="/jobs/new"
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-neutral-50"
                >
                  <div className='flex w-full items-center gap-2'>
                    <HiPlus className="h-4 w-4" />
                    Post a job
                  </div>
                </Link>
                <button
                  onClick={onLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <HiArrowRightOnRectangle className="ml-px h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
