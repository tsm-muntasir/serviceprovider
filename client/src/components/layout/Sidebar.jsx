'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

/**
 * Sidebar — receives navLinks array so each dashboard can define its own links.
 *
 * @param {{ navLinks: Array<{ href: string, label: string, icon: React.ReactNode }> }} props
 */
export default function Sidebar({ navLinks = [], bottomLinks = [] }) {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 hidden lg:flex flex-col bg-white border-r border-slate-200 min-h-[calc(100vh-64px)]">
      <nav className="flex flex-col gap-1 p-3 flex-1">
        {navLinks.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'sidebar-link',
              pathname === href && 'active'
            )}
          >
            <span className="shrink-0">{icon}</span>
            {label}
          </Link>
        ))}
      </nav>

      {/* Bottom links (e.g. Settings, Logout) */}
      {bottomLinks.length > 0 && (
        <div className="border-t border-slate-100 p-3 flex flex-col gap-1">
          {bottomLinks.map(({ href, label, icon, onClick }) =>
            onClick ? (
              <button
                key={label}
                onClick={onClick}
                className="sidebar-link w-full text-left"
              >
                <span className="shrink-0">{icon}</span>
                {label}
              </button>
            ) : (
              <Link
                key={href}
                href={href}
                className={cn('sidebar-link', pathname === href && 'active')}
              >
                <span className="shrink-0">{icon}</span>
                {label}
              </Link>
            )
          )}
        </div>
      )}
    </aside>
  );
}
