'use client';

import { cn } from '@/lib/utils';

const variants = {
  primary:   'bg-brand-500 hover:bg-brand-600 text-white border-transparent focus:ring-brand-500',
  secondary: 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300 focus:ring-brand-500',
  danger:    'bg-red-600 hover:bg-red-700 text-white border-transparent focus:ring-red-500',
  success:   'bg-green-600 hover:bg-green-700 text-white border-transparent focus:ring-green-500',
  ghost:     'bg-transparent hover:bg-slate-100 text-slate-700 border-transparent',
  outline:   'bg-transparent hover:bg-brand-50 text-brand-600 border-brand-500 focus:ring-brand-500',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2   text-sm rounded-xl',
  lg: 'px-6 py-3   text-base rounded-xl',
};

/**
 * @param {{
 *   variant?: 'primary'|'secondary'|'danger'|'ghost'|'outline',
 *   size?: 'sm'|'md'|'lg',
 *   loading?: boolean,
 *   fullWidth?: boolean,
 *   children: React.ReactNode,
 *   className?: string,
 *   [key: string]: any
 * }} props
 */
export default function Button({
  children,
  variant  = 'primary',
  size     = 'md',
  loading  = false,
  fullWidth = false,
  className,
  disabled,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 border font-medium',
        'transition-colors duration-150',
        'focus:outline-none focus:ring-2 focus:ring-offset-2',
        'disabled:opacity-60 disabled:cursor-not-allowed',
        variants[variant] || variants.primary,
        sizes[size]       || sizes.md,
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4 shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
}
