'use client';

import Link from 'next/link';
import { Search, Calendar, Star, Clock, ArrowRight, MapPin } from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Card';
import { useAuth } from '@/hooks/useAuth';

const navLinks = [
  { href: '/dashboard/customer',          label: 'Overview',        icon: <span>🏠</span> },
  { href: '/dashboard/customer/bookings', label: 'My Bookings',     icon: <span>📅</span> },
  { href: '/providers-list',              label: 'Find Services',   icon: <span>🔍</span> },
  { href: '/dashboard/customer/reviews',  label: 'My Reviews',      icon: <span>⭐</span> },
  { href: '/dashboard/customer/profile',  label: 'Profile',         icon: <span>👤</span> },
];

// Placeholder stats — will be replaced with real API data in Phase 2
const stats = [
  { label: 'Total Bookings',   value: '0', icon: Calendar, color: 'text-brand-600',  bg: 'bg-brand-50'  },
  { label: 'Completed',        value: '0', icon: Star,     color: 'text-green-600',  bg: 'bg-green-50'  },
  { label: 'Pending',          value: '0', icon: Clock,    color: 'text-amber-600',  bg: 'bg-amber-50'  },
  { label: 'Reviews Given',    value: '0', icon: Star,     color: 'text-purple-600', bg: 'bg-purple-50' },
];

const quickCategories = [
  { icon: '🔧', name: 'Plumber',      slug: 'plumber'      },
  { icon: '⚡', name: 'Electrician',  slug: 'electrician'  },
  { icon: '❄️', name: 'AC Repair',    slug: 'ac-repair'    },
  { icon: '🧹', name: 'Cleaning',     slug: 'cleaning'     },
  { icon: '📚', name: 'Tutor',        slug: 'tutor'        },
  { icon: '🏠', name: 'Home Repair',  slug: 'home-repair'  },
];

export default function CustomerDashboard() {
  const { user } = useAuth();

  return (
    <DashboardShell requiredRole="customer" navLinks={navLinks} title="Customer Dashboard">
      <div className="space-y-6 max-w-5xl">

        {/* Welcome banner */}
        <div className="bg-gradient-to-r from-brand-600 to-brand-400 rounded-2xl p-6 text-white">
          <h3 className="text-white mb-1">Welcome back, {user?.name?.split(' ')[0]} 👋</h3>
          <p className="text-brand-100 text-sm mb-4">What service do you need today?</p>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search for a service..."
              className="flex-1 px-4 py-2.5 rounded-xl text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none"
            />
            <Link
              href="/providers-list"
              className="flex items-center gap-2 bg-white text-brand-700 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-50 transition-colors"
            >
              <Search className="w-4 h-4" /> Search
            </Link>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="stat-card">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <p className="text-2xl font-bold text-slate-900">{value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Quick book */}
        <Card>
          <CardBody>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-slate-900">Quick book a service</h4>
              <Link href="/providers-list" className="text-sm text-brand-600 font-medium hover:text-brand-700 flex items-center gap-1">
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {quickCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/providers-list?category=${cat.slug}`}
                  className="flex flex-col items-center gap-2 p-3 bg-slate-50 hover:bg-brand-50 hover:border-brand-200 border border-slate-200 rounded-xl transition-all text-center"
                >
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="text-xs font-medium text-slate-700">{cat.name}</span>
                </Link>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Recent bookings placeholder */}
        <Card>
          <CardBody>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-slate-900">Recent bookings</h4>
              <Link href="/dashboard/customer/bookings" className="text-sm text-brand-600 font-medium hover:text-brand-700">
                View all
              </Link>
            </div>
            {/* Empty state — real data comes in Phase 2 */}
            <div className="text-center py-10">
              <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Calendar className="w-7 h-7 text-slate-400" />
              </div>
              <p className="text-slate-600 font-medium text-sm">No bookings yet</p>
              <p className="text-slate-400 text-xs mt-1 mb-4">Your bookings will appear here after you book a service.</p>
              <Link
                href="/providers-list"
                className="inline-flex items-center gap-2 text-sm bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-xl font-medium transition-colors"
              >
                <Search className="w-4 h-4" /> Find a service
              </Link>
            </div>
          </CardBody>
        </Card>

      </div>
    </DashboardShell>
  );
}
