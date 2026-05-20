import { useState } from 'react';
import type { ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';

import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/authStore';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email'),
  password: z.string().min(1, 'Password is required').min(6, 'Password must be at least 6 characters'),
});

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

const demoAccounts = [
  {
    role: 'Owner',
    email: 'owner@collabspace.com',
    password: 'demo123',
  },
  {
    role: 'Admin',
    email: 'admin@collabspace.com',
    password: 'demo123',
  },
  {
    role: 'Member',
    email: 'member@collabspace.com',
    password: 'demo123',
  },
];

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const login = useAuthStore((s) => s.login);
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    clearErrors,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'owner@collabspace.com',
      password: 'demo123',
    },
  });

  const fillDemo = (email: string, password: string) => {
    setValue('email', email, { shouldValidate: true });
    setValue('password', password, { shouldValidate: true });
    clearErrors();
  };

  const onSubmit = async (data: LoginForm) => {
    try {
      await login(data.email, data.password);
      toast.success('Logged in successfully');
      nav('/app');
    } catch (e: any) {
      toast.error(e?.message || 'Login failed. Please use a demo account.');
    }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Login to your workspace">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <input
            type="email"
            placeholder="Email"
            autoComplete="email"
            {...register('email')}
            className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-950 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          {errors.email && (
            <p className="mt-2 text-sm font-medium text-rose-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              autoComplete="current-password"
              {...register('password')}
              className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 pr-12 text-slate-950 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {errors.password && (
            <p className="mt-2 text-sm font-medium text-rose-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in...' : 'Login'}
        </Button>

        <div className="flex justify-between text-sm">
          <Link
            to="/forgot-password"
            className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
          >
            Forgot password?
          </Link>

          <Link
            to="/register"
            className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
          >
            Create account
          </Link>
        </div>
      </form>

      <Demo onSelect={fillDemo} />
    </AuthShell>
  );
}

export function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const reg = useAuthStore((s) => s.register);
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: 'New Member',
      email: 'new@collabspace.com',
      password: 'demo123',
    },
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      await reg(data);
      toast.success('Registered successfully');
      nav('/app');
    } catch (e: any) {
      toast.error(e?.message || 'Registration failed');
    }
  };

  return (
    <AuthShell title="Create your account" subtitle="Join your team workspace">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <input
            placeholder="Name"
            autoComplete="name"
            {...register('name')}
            className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-950 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          {errors.name && (
            <p className="mt-2 text-sm font-medium text-rose-500">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
            autoComplete="email"
            {...register('email')}
            className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-950 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          {errors.email && (
            <p className="mt-2 text-sm font-medium text-rose-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              autoComplete="new-password"
              {...register('password')}
              className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 pr-12 text-slate-950 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {errors.password && (
            <p className="mt-2 text-sm font-medium text-rose-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account...' : 'Create Account'}
        </Button>

        <p className="text-center text-sm text-slate-600 dark:text-slate-400">
          Already have an account?{' '}
          <Link
            className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
            to="/login"
          >
            Login
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}

export function ForgotPassword() {
  return (
    <AuthShell title="Reset password" subtitle="Frontend UI placeholder">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success('Reset link simulated');
        }}
        className="space-y-4"
      >
        <input
          type="email"
          placeholder="Email address"
          className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-950 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />

        <Button className="w-full">Send Reset Link</Button>

        <Link
          className="block text-center text-sm font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
          to="/login"
        >
          Back to login
        </Link>
      </form>
    </AuthShell>
  );
}

function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-brand-50 via-sky-50 to-cyan-50 p-4 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center py-10">
        <Link
          to="/"
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:text-brand-600 dark:bg-slate-900/70 dark:text-slate-300 dark:ring-slate-800 dark:hover:text-brand-400"
        >
          <ArrowLeft size={16} />
          Back to Website
        </Link>

        <Card className="w-full p-8">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">
            {title}
          </h1>

          <p className="mb-6 mt-2 text-slate-600 dark:text-slate-400">
            {subtitle}
          </p>

          {children}
        </Card>
      </div>
    </main>
  );
}

function Demo({
  onSelect,
}: {
  onSelect: (email: string, password: string) => void;
}) {
  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-100 p-4 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
      <p className="mb-3 font-bold text-slate-950 dark:text-white">
        Demo accounts
      </p>

      <div className="space-y-2">
        {demoAccounts.map((account) => (
          <button
            key={account.email}
            type="button"
            onClick={() => onSelect(account.email, account.password)}
            className="w-full rounded-xl bg-white px-3 py-2 text-left transition hover:bg-brand-50 dark:bg-slate-900 dark:hover:bg-slate-700"
          >
            <p className="font-bold text-slate-900 dark:text-white">
              {account.role}
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              {account.email} / {account.password}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}