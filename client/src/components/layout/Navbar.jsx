'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Wrench, ChevronDown, LogOut, LayoutDashboard, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { capitalize } from '@/lib/utils';
import { ROLE_DASHBOARD } from '@/types/index';

const roleBadge = {
  admin:    'bg-red-100 text-red-700',
  provider: 'bg-brand-100 text-brand-700',
  customer: 'bg-blue-100 text-blue-700',
};

export default function Navbar() {
  const { user, isAuth, role, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dashboardPath = ROLE_DASHBOARD[role] || '/';

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-brand-500 rounded-xl flex items-center justify-center">
              <Wrench className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-lg">ServiceFinder</span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/providers-list" className="text-sm text-slate-600 hover:text-brand-600 transition-colors font-medium">
              Browse Services
            </Link>
            {isAuth && (
              <Link href={dashboardPath} className="text-sm text-slate-600 hover:text-brand-600 transition-colors font-medium">
                Dashboard
              </Link>
            )}
          </nav>

          {/* Desktop right side */}
          <div className="hidden md:flex items-center gap-3">
            {isAuth ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  {/* Avatar circle */}
                  <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-slate-900 leading-none">{user?.name}</p>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium mt-0.5 inline-block ${roleBadge[role]}`}>
                      {capitalize(role)}
                    </span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                {/* Dropdown */}
                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-slate-200 rounded-xl shadow-modal py-1 z-50">
                    <Link
                      href={dashboardPath}
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <User className="w-4 h-4" /> Profile
                    </Link>
                    <hr className="my-1 border-slate-100" />
                    <button
                      onClick={() => { setDropdownOpen(false); logout(); }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-slate-700 hover:text-brand-600 transition-colors">
                  Login
                </Link>
                <Link
                  href="/register"
                  className="text-sm font-medium bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-xl transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 px-4 py-3 flex flex-col gap-2 bg-white">
          <Link href="/providers-list" className="text-sm text-slate-700 py-2 font-medium" onClick={() => setMobileOpen(false)}>
            Browse Services
          </Link>
          {isAuth ? (
            <>
              <Link href={dashboardPath} className="text-sm text-slate-700 py-2 font-medium" onClick={() => setMobileOpen(false)}>
                Dashboard
              </Link>
              <p className="text-xs text-slate-400">Signed in as {user?.name} · {role}</p>
              <button onClick={logout} className="text-sm text-red-600 font-medium text-left py-2">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login"    className="text-sm text-slate-700 py-2 font-medium" onClick={() => setMobileOpen(false)}>Login</Link>
              <Link href="/register" className="text-sm text-brand-600 font-semibold py-2" onClick={() => setMobileOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
