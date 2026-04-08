'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';

// ── Zod schema ────────────────────────────────────────────────────────────────
const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

export default function LoginForm() {
  const { login, isLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data) => {
    await login(data);
  };

  return (
    <div className="auth-card">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-slate-900 mb-1">Welcome back</h2>
        <p className="text-sm text-slate-500">Sign in to your ServiceFinder account</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>

        {/* Email */}
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none mt-6">
            <Mail className="w-4 h-4 text-slate-400" />
          </div>
          <Input
            label="Email address"
            type="email"
            placeholder="you@example.com"
            required
            error={errors.email?.message}
            className="pl-10"
            {...register('email')}
          />
        </div>

        {/* Password */}
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none mt-6">
            <Lock className="w-4 h-4 text-slate-400" />
          </div>
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            required
            error={errors.password?.message}
            className="pl-10 pr-10"
            {...register('password')}
          />
          {/* Toggle show/hide */}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[38px] text-slate-400 hover:text-slate-600 transition-colors"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        {/* Demo credentials hint */}
        <div className="bg-brand-50 border border-brand-100 rounded-xl p-3">
          <p className="text-xs text-brand-700 font-medium mb-1">Demo accounts</p>
          <div className="text-xs text-brand-600 space-y-0.5 font-mono">
            <p>admin@demo.com · admin123</p>
            <p>provider@demo.com · provider123</p>
            <p>customer@demo.com · customer123</p>
          </div>
        </div>

        {/* Submit */}
        <Button type="submit" fullWidth loading={isLoading} size="lg">
          Sign in
        </Button>
      </form>

      {/* Footer link */}
      <p className="text-center text-sm text-slate-500 mt-6">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="text-brand-600 font-medium hover:text-brand-700 transition-colors">
          Create one free
        </Link>
      </p>
    </div>
  );
}
