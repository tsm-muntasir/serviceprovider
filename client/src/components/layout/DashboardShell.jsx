'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Sidebar from './Sidebar';
import { PageLoader } from '@/components/ui/Spinner';

/**
 * DashboardShell — enforces auth + role guard, renders sidebar.
 *
 * Usage:
 *   <DashboardShell requiredRole="admin" navLinks={[...]} title="Admin Dashboard">
 *     <YourPageContent />
 *   </DashboardShell>
 */
export default function DashboardShell({
  children,
  requiredRole,
  navLinks    = [],
  bottomLinks = [],
  title,
}) {
  const router = useRouter();
  const { isAuth, role, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuth) {
      router.replace('/login');
    }
    if (!isLoading && isAuth && requiredRole && role !== requiredRole) {
      // Redirect to the correct dashboard
      const dashes = {
        admin:    '/dashboard/admin',
        provider: '/dashboard/provider',
        customer: '/dashboard/customer',
      };
      router.replace(dashes[role] || '/');
    }
  }, [isAuth, role, isLoading, requiredRole, router]);

  if (!isAuth || (requiredRole && role !== requiredRole)) {
    return <PageLoader />;
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      <Sidebar navLinks={navLinks} bottomLinks={bottomLinks} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        {title && (
          <div className="bg-white border-b border-slate-200 px-6 py-4">
            <h3 className="text-slate-900">{title}</h3>
          </div>
        )}

        {/* Page content */}
        <div className="flex-1 overflow-auto bg-slate-50 p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
