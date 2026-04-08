'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Input — works directly with react-hook-form via forwardRef.
 * Pass `{...register('fieldName')}` as spread props.
 */
const Input = forwardRef(function Input(
  { label, error, id, className, required, hint, type = 'text', ...props },
  ref
) {
  const fieldId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={fieldId} className="text-sm font-medium text-slate-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <input
        id={fieldId}
        ref={ref}
        type={type}
        className={cn(
          'w-full px-3 py-2.5 text-sm border rounded-xl bg-white',
          'placeholder:text-slate-400 text-slate-900',
          'transition-shadow duration-150',
          'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
          error
            ? 'border-red-400 focus:ring-red-400'
            : 'border-slate-300 hover:border-slate-400',
          className
        )}
        {...props}
      />

      {hint && !error && (
        <p className="text-xs text-slate-400">{hint}</p>
      )}
      {error && (
        <p className="text-xs text-red-600 mt-0.5">{error}</p>
      )}
    </div>
  );
});

export default Input;

/** Textarea — same API as Input */
export const Textarea = forwardRef(function Textarea(
  { label, error, id, className, required, rows = 4, ...props },
  ref
) {
  const fieldId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={fieldId} className="text-sm font-medium text-slate-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <textarea
        id={fieldId}
        ref={ref}
        rows={rows}
        className={cn(
          'w-full px-3 py-2.5 text-sm border rounded-xl bg-white resize-y',
          'placeholder:text-slate-400 text-slate-900',
          'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
          error ? 'border-red-400' : 'border-slate-300 hover:border-slate-400',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-600 mt-0.5">{error}</p>}
    </div>
  );
});

/** Select — same API as Input */
export const Select = forwardRef(function Select(
  { label, error, id, className, required, children, ...props },
  ref
) {
  const fieldId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={fieldId} className="text-sm font-medium text-slate-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <select
        id={fieldId}
        ref={ref}
        className={cn(
          'w-full px-3 py-2.5 text-sm border rounded-xl bg-white',
          'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
          error ? 'border-red-400' : 'border-slate-300 hover:border-slate-400',
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-600 mt-0.5">{error}</p>}
    </div>
  );
});
