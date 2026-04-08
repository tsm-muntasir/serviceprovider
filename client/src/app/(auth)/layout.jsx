import Link from 'next/link';
import { Wrench } from 'lucide-react';

/**
 * Auth group layout — wraps /login and /register.
 * Full-height centered layout, no dashboard sidebar.
 */
export default function AuthLayout({ children }) {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-50 via-brand-50/30 to-slate-100 flex flex-col items-center justify-center px-4 py-12">
      {/* Brand mark */}
      <Link href="/" className="flex items-center gap-2 mb-8">
        <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center">
          <Wrench className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-slate-900 text-xl">ServiceFinder</span>
      </Link>

      {/* Page content (login card / register card) */}
      <div className="w-full max-w-md">{children}</div>

      {/* Footer note */}
      <p className="mt-8 text-xs text-slate-400 text-center">
        © {new Date().getFullYear()} ServiceFinder · Bangladesh&apos;s local service marketplace
      </p>
    </div>
  );
}
