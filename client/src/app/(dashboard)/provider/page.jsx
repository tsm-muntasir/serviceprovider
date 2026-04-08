'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar, Star, DollarSign, CheckCircle, Clock, AlertCircle, ArrowRight, Plus } from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import { Card, CardBody } from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import { useAuth } from '@/hooks/useAuth';
import { providerAPI } from '@/lib/axios';
import { formatBDT } from '@/lib/utils';

const navLinks = [
  { href: '/dashboard/provider',          label: 'Overview',      icon: <span>🏠</span> },
  { href: '/dashboard/provider/bookings', label: 'Bookings',      icon: <span>📅</span> },
  { href: '/dashboard/provider/profile',  label: 'My Profile',    icon: <span>👤</span> },
  { href: '/dashboard/provider/reviews',  label: 'Reviews',       icon: <span>⭐</span> },
  { href: '/dashboard/provider/setup',    label: 'Setup Profile', icon: <span>⚙️</span> },
];

export default function ProviderDashboard() {
  const { user } = useAuth();
  const [provider, setProvider]   = useState(null);
  const [loading, setLoading]     = useState(true);
  const [noProfile, setNoProfile] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await providerAPI.getMyProfile();
        setProvider(data.provider);
      } catch (err) {
        if (err?.response?.status === 404) setNoProfile(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const stats = [
    { label: 'Total Bookings', value: '0',                         icon: Calendar,    color: 'text-brand-600',  bg: 'bg-brand-50'  },
    { label: 'Rating',         value: `${provider?.rating || 0}★`, icon: Star,        color: 'text-amber-600',  bg: 'bg-amber-50'  },
    { label: 'Reviews',        value: provider?.reviewCount || '0', icon: Star,        color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Price Range',    value: provider
        ? `${formatBDT(provider.priceMin)}–${formatBDT(provider.priceMax)}`
        : '—',
      icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <DashboardShell requiredRole="provider" navLinks={navLinks} title="Provider Dashboard">
      <div className="space-y-6 max-w-5xl">

        {/* Welcome */}
        <div className="bg-gradient-to-r from-brand-600 to-brand-400 rounded-2xl p-6 text-white">
          <h3 className="text-white mb-1">Hello, {user?.name?.split(' ')[0]} 👋</h3>
          <p className="text-brand-100 text-sm">Manage your services and incoming bookings.</p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        )}

        {/* No profile yet */}
        {!loading && noProfile && (
          <Card>
            <CardBody>
              <div className="text-center py-8">
                <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <AlertCircle className="w-7 h-7 text-amber-500" />
                </div>
                <h4 className="text-slate-900 mb-2">Profile not set up yet</h4>
                <p className="text-slate-500 text-sm mb-5 max-w-sm mx-auto">
                  You need to create your provider profile before customers can find and book you.
                </p>
                <Link
                  href="/dashboard/provider/setup"
                  className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
                >
                  <Plus className="w-4 h-4" /> Set up my profile
                </Link>
              </div>
            </CardBody>
          </Card>
        )}

        {/* Has profile */}
        {!loading && provider && (
          <>
            {/* Approval status banner */}
            {!provider.isApproved ? (
              <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <Clock className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-amber-800">Pending admin approval</p>
                  <p className="text-xs text-amber-700 mt-0.5">
                    Your profile has been submitted and is under review. You&apos;ll receive a notification once approved.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-2xl p-4">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <p className="text-sm font-semibold text-green-800">Profile approved — you&apos;re live on the platform!</p>
              </div>
            )}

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

            {/* Profile summary */}
            <Card>
              <CardBody>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-slate-900">Your profile</h4>
                  <Link href="/dashboard/provider/profile" className="text-sm text-brand-600 font-medium hover:text-brand-700 flex items-center gap-1">
                    Edit <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Business name</span>
                    <span className="font-medium text-slate-900">{provider.businessName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Category</span>
                    <span className="font-medium text-slate-900">
                      {provider.category?.icon} {provider.category?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">City</span>
                    <span className="font-medium text-slate-900">{provider.location?.city || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Services</span>
                    <span className="font-medium text-slate-900">{provider.services?.join(', ') || '—'}</span>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Recent bookings placeholder */}
            <Card>
              <CardBody>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-slate-900">Recent bookings</h4>
                  <Link href="/dashboard/provider/bookings" className="text-sm text-brand-600 font-medium hover:text-brand-700">View all</Link>
                </div>
                <div className="text-center py-8">
                  <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">No bookings yet — bookings appear here in Phase 2</p>
                </div>
              </CardBody>
            </Card>
          </>
        )}
      </div>
    </DashboardShell>
  );
}
