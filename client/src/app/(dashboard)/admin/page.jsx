'use client';

import { useEffect, useState } from 'react';
import { Users, CheckCircle, XCircle, Clock, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardShell from '@/components/layout/DashboardShell';
import { Card, CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import { providerAPI, categoryAPI } from '@/lib/axios';
import { formatDate, getErrorMessage } from '@/lib/utils';

const navLinks = [
  { href: '/dashboard/admin',             label: 'Overview',    icon: <span>🏠</span> },
  { href: '/dashboard/admin/providers',   label: 'Providers',   icon: <span>🔧</span> },
  { href: '/dashboard/admin/users',       label: 'Users',       icon: <span>👥</span> },
  { href: '/dashboard/admin/categories',  label: 'Categories',  icon: <span>📁</span> },
  { href: '/dashboard/admin/bookings',    label: 'Bookings',    icon: <span>📅</span> },
];

export default function AdminDashboard() {
  const [pending, setPending]       = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [actionId, setActionId]     = useState(null); // tracks which row is being actioned

  const fetchData = async () => {
    setLoading(true);
    try {
      const [pendingRes, catRes] = await Promise.all([
        providerAPI.getPending(),
        categoryAPI.getAll(),
      ]);
      setPending(pendingRes.data.providers);
      setCategories(catRes.data.categories);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleApprove = async (id, approve) => {
    setActionId(id);
    try {
      await providerAPI.approve(id, approve);
      toast.success(`Provider ${approve ? 'approved' : 'rejected'} successfully`);
      // Remove from pending list
      setPending((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  const stats = [
    { label: 'Pending Approvals', value: pending.length, icon: Clock,    color: 'text-amber-600',  bg: 'bg-amber-50'  },
    { label: 'Categories',        value: categories.length, icon: Users,  color: 'text-brand-600',  bg: 'bg-brand-50'  },
    { label: 'Total Providers',   value: '—',            icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Total Users',       value: '—',            icon: Users,    color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <DashboardShell requiredRole="admin" navLinks={navLinks} title="Admin Dashboard">
      <div className="space-y-6 max-w-6xl">

        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-600 rounded-2xl p-6 text-white">
          <h3 className="text-white mb-1">Admin Control Panel 🛡️</h3>
          <p className="text-slate-300 text-sm">Approve providers, manage categories, monitor the platform.</p>
        </div>

        {/* Stats */}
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

        {/* Pending approvals */}
        <Card>
          <CardBody>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h4 className="text-slate-900">Pending provider approvals</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {pending.length} provider{pending.length !== 1 ? 's' : ''} waiting for review
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={fetchData}>
                <RefreshCw className="w-4 h-4" /> Refresh
              </Button>
            </div>

            {loading ? (
              <div className="flex justify-center py-10">
                <Spinner size="lg" />
              </div>
            ) : pending.length === 0 ? (
              <div className="text-center py-10">
                <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <p className="text-sm font-medium text-slate-700">All caught up!</p>
                <p className="text-xs text-slate-400 mt-1">No pending provider approvals.</p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="table-base">
                  <thead>
                    <tr>
                      <th>Provider</th>
                      <th>Category</th>
                      <th>City</th>
                      <th>Price range</th>
                      <th>Registered</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pending.map((p) => (
                      <tr key={p._id}>
                        <td>
                          <div>
                            <p className="font-medium text-slate-900">{p.businessName}</p>
                            <p className="text-xs text-slate-400">{p.userId?.name} · {p.userId?.email}</p>
                          </div>
                        </td>
                        <td>
                          <span className="text-slate-700">
                            {p.category?.icon} {p.category?.name}
                          </span>
                        </td>
                        <td className="text-slate-700">{p.location?.city || '—'}</td>
                        <td className="text-slate-700">
                          {p.priceMin > 0 ? `৳${p.priceMin}–৳${p.priceMax}` : '—'}
                        </td>
                        <td className="text-slate-500 text-xs">{formatDate(p.createdAt)}</td>
                        <td>
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="success"
                              size="sm"
                              loading={actionId === p._id}
                              disabled={!!actionId}
                              onClick={() => handleApprove(p._id, true)}
                            >
                              <CheckCircle className="w-3.5 h-3.5" /> Approve
                            </Button>
                            <Button
                              variant="danger"
                              size="sm"
                              loading={actionId === p._id}
                              disabled={!!actionId}
                              onClick={() => handleApprove(p._id, false)}
                            >
                              <XCircle className="w-3.5 h-3.5" /> Reject
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardBody>
        </Card>

        {/* Categories overview */}
        <Card>
          <CardBody>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-slate-900">Service categories ({categories.length})</h4>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {categories.map((cat) => (
                <div key={cat._id} className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-xl">{cat.icon}</span>
                  <div>
                    <p className="text-xs font-medium text-slate-800">{cat.name}</p>
                    <span className={`text-xs ${cat.isActive ? 'text-green-600' : 'text-red-500'}`}>
                      {cat.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

      </div>
    </DashboardShell>
  );
}
