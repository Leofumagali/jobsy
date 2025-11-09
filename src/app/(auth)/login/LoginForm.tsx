// app/(auth)/login/LoginForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiEyeOff, HiEye } from 'react-icons/hi';

const LoginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
type LoginFormData = z.infer<typeof LoginSchema>;

export const LoginForm = () => {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onSubmit',
  });

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        throw new Error(payload?.error ?? 'LoginFailed');
      }

      router.replace('/');
      router.refresh();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'LoginFailed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-md">
      <h2 className="mb-12 text-3xl font-semibold tracking-tight">Sign in</h2>

      <div className="space-y-6">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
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
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={show ? 'text' : 'password'}
              autoComplete="current-password"
              {...register('password')}
              className={`peer w-full rounded-2xl border ${
                errors.password ? 'border-red-400' : 'border-neutral-200'
              } bg-white px-4 py-3 pr-12 outline-none transition focus:border-blue-600`}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute inset-y-0 right-2 my-1 inline-flex items-center rounded-xl px-3 text-neutral-600 hover:bg-neutral-100"
              aria-label={show ? 'Hide password' : 'Show password'}
            >
              {show ? <HiEyeOff size={20} /> : <HiEye size={20} />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-blue-600 px-4 py-3 text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>

        {serverError && (
          <div
            role="alert"
            className="rounded-2xl border text-center border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            Invalid Credentials
          </div>
        )}

        <p className="text-center text-xs text-neutral-500">
          By continuing you agree to our Terms and Privacy Policy.
        </p>

        <p className="text-sm text-center text-neutral-600">
          New here?{' '}
          <a href="/register" className="font-medium text-blue-700 hover:underline">
            Create an account
          </a>
        </p>
      </div>
    </form>
  );
};
