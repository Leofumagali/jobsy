'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiEye, HiEyeOff } from 'react-icons/hi';
import Link from 'next/link';

const RegisterSchema = z
  .object({
    displayName: z.string().min(1, 'Name is required').max(80, 'Max 80 characters'),
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Minimum 8 characters').max(128, 'Too long'),
    confirmPassword: z.string().min(8, 'Minimum 8 characters'),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: 'Passwords must match',
    path: ['confirmPassword'],
  });

type RegisterFormData = z.infer<typeof RegisterSchema>;

export const RegisterForm = () => {
  const router = useRouter();
  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: { displayName: '', email: '', password: '', confirmPassword: '' },
    mode: 'onSubmit',
  });

  const onSubmit = async ({ displayName, email, password }: RegisterFormData) => {
    setServerError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ displayName, email, password }),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        throw new Error(payload?.error ?? 'RegisterFailed');
      }

      router.replace('/login');
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'RegisterFailed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-md">
      <h2 className="mb-8 text-3xl font-semibold tracking-tight">Create account</h2>

      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="displayName" className="mb-2 block text-sm font-bold">
            Name
          </label>
          <input
            id="displayName"
            type="text"
            autoComplete="name"
            {...register('displayName')}
            className={`peer w-full rounded-2xl border ${
              errors.displayName ? 'border-red-400' : 'border-neutral-200'
            } bg-white px-4 py-3 outline-none transition focus:border-blue-600`}
            placeholder="Your name"
          />
          {errors.displayName && (
            <p className="mt-1 absolute right-2 text-sm text-red-600">
              {errors.displayName.message}
            </p>
          )}
        </div>

        <div className="relative">
          <label htmlFor="email" className="mb-2 block text-sm font-bold">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            {...register('email')}
            className={`peer w-full rounded-2xl border ${
              errors.email ? 'border-red-400' : 'border-neutral-200'
            } bg-white px-4 py-3 outline-none transition focus:border-blue-600`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1 absolute right-2 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div className="relative">
          <label htmlFor="password" className="mb-2 block text-sm font-bold">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPw ? 'text' : 'password'}
              autoComplete="new-password"
              {...register('password')}
              className={`peer w-full rounded-2xl border ${
                errors.password ? 'border-red-400' : 'border-neutral-200'
              } bg-white px-4 py-3 pr-12 outline-none transition focus:border-blue-600`}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              className="absolute inset-y-0 right-2 my-1 inline-flex items-center rounded-xl px-3 text-neutral-600 hover:bg-neutral-100"
              aria-label={showPw ? 'Hide password' : 'Show password'}
            >
              {showPw ? <HiEyeOff size={20} /> : <HiEye size={20} />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 absolute right-2 text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>

        <div className="relative">
          <label htmlFor="confirmPassword" className="mb-2 block text-sm font-bold">
            Confirm password
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              type={showPw2 ? 'text' : 'password'}
              autoComplete="new-password"
              {...register('confirmPassword')}
              className={`peer w-full rounded-2xl border ${
                errors.confirmPassword ? 'border-red-400' : 'border-neutral-200'
              } bg-white px-4 py-3 pr-12 outline-none transition focus:border-blue-600`}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPw2((s) => !s)}
              className="absolute inset-y-0 right-2 my-1 inline-flex items-center rounded-xl px-3 text-neutral-600 hover:bg-neutral-100"
              aria-label={showPw2 ? 'Hide password' : 'Show password'}
            >
              {showPw2 ? <HiEyeOff size={20} /> : <HiEye size={20} />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 absolute right-2 text-sm text-red-600">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {serverError && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {serverError === 'EmailAlreadyExists' ? 'Email already in use.' : serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-blue-600 px-4 py-3 text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>

        <p className="mb-8 text-sm text-center text-neutral-600">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-blue-700 hover:underline">
            Sign in
          </Link>
        </p>

        <p className="text-center text-xs text-neutral-500">
          By creating an account you agree to our Terms and Privacy Policy.
        </p>
      </div>
    </form>
  );
};
