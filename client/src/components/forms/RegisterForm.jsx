'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Mail, Lock, User, Phone, Briefcase } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import Input, { Select } from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';

// ── Zod schema ────────────────────────────────────────────────────────────────
const registerSchema = z
  .object({
    name: z
      .string()
      .min(1, 'Full name is required')
      .min(2, 'Name must be at least 2 characters')
      .max(100, 'Name is too long'),
    email: z
      .string()
      .min(1, 'Email is required')
      .email('Enter a valid email address'),
    phone: z
      .string()
      .min(1, 'Phone number is required')
      .regex(/^(\+880|0)1[3-9]\d{8}$/, 'Enter a valid Bangladeshi phone number (e.g. 01711...)'),
    role: z.enum(['customer', 'provider'], {
      errorMap: () => ({ message: 'Please select a role' }),
    }),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .max(100, 'Password is too long'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export default function RegisterForm() {
  const { register: registerUser, isLoading } = useAuth();
  const [showPassword, setShowPassword]       = useState(false);
  const [showConfirm, setShowConfirm]         = useState(false);
  const searchParams = useSearchParams();

  // Pre-select role if ?role=provider is in the URL (from landing CTA)
  const defaultRole = searchParams.get('role') === 'provider' ? 'provider' : 'customer';

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name:            '',
      email:           '',
      phone:           '',
      role:            defaultRole,
      password:        '',
      confirmPassword: '',
    },
  });

  const selectedRole = watch('role');

  const onSubmit = async (data) => {
    // eslint-disable-next-line no-unused-vars
    const { confirmPassword, ...payload } = data;
    await registerUser(payload);
  };

  return (
    <div className="auth-card">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-slate-900 mb-1">Create your account</h2>
        <p className="text-sm text-slate-500">Join ServiceFinder — it&apos;s free</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>

        {/* Full name */}
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none mt-6">
            <User className="w-4 h-4 text-slate-400" />
          </div>
          <Input
            label="Full name"
            type="text"
            placeholder="Rahim Uddin"
            required
            error={errors.name?.message}
            className="pl-10"
            {...register('name')}
          />
        </div>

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

        {/* Phone */}
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none mt-6">
            <Phone className="w-4 h-4 text-slate-400" />
          </div>
          <Input
            label="Phone number"
            type="tel"
            placeholder="01711000000"
            required
            error={errors.phone?.message}
            hint="Bangladeshi number starting with 01"
            className="pl-10"
            {...register('phone')}
          />
        </div>

        {/* Role selector */}
        <div>
          <label className="text-sm font-medium text-slate-700 mb-2 block">
            I am a <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'customer', label: 'Customer', icon: '👤', desc: 'I need services' },
              { value: 'provider', label: 'Provider',  icon: '🔧', desc: 'I offer services' },
            ].map((opt) => (
              <label
                key={opt.value}
                className={`flex flex-col items-center gap-1 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  selectedRole === opt.value
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  value={opt.value}
                  className="sr-only"
                  {...register('role')}
                />
                <span className="text-2xl">{opt.icon}</span>
                <span className="text-sm font-semibold text-slate-900">{opt.label}</span>
                <span className="text-xs text-slate-500">{opt.desc}</span>
              </label>
            ))}
          </div>
          {errors.role && (
            <p className="text-xs text-red-600 mt-1">{errors.role.message}</p>
          )}
        </div>

        {/* Provider notice */}
        {selectedRole === 'provider' && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
            <div className="flex gap-2 items-start">
              <Briefcase className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <p className="text-xs text-amber-700 leading-relaxed">
                Provider accounts require <strong>admin approval</strong> before your profile is visible to customers.
                You&apos;ll be notified once approved.
              </p>
            </div>
          </div>
        )}

        {/* Password */}
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none mt-6">
            <Lock className="w-4 h-4 text-slate-400" />
          </div>
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Min. 6 characters"
            required
            error={errors.password?.message}
            className="pl-10 pr-10"
            {...register('password')}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[38px] text-slate-400 hover:text-slate-600 transition-colors"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        {/* Confirm password */}
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none mt-6">
            <Lock className="w-4 h-4 text-slate-400" />
          </div>
          <Input
            label="Confirm password"
            type={showConfirm ? 'text' : 'password'}
            placeholder="Repeat your password"
            required
            error={errors.confirmPassword?.message}
            className="pl-10 pr-10"
            {...register('confirmPassword')}
          />
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute right-3 top-[38px] text-slate-400 hover:text-slate-600 transition-colors"
          >
            {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        {/* Submit */}
        <Button type="submit" fullWidth loading={isLoading} size="lg" className="mt-1">
          Create account
        </Button>
      </form>

      {/* Footer link */}
      <p className="text-center text-sm text-slate-500 mt-6">
        Already have an account?{' '}
        <Link href="/login" className="text-brand-600 font-medium hover:text-brand-700 transition-colors">
          Sign in
        </Link>
      </p>
    </div>
  );
}
