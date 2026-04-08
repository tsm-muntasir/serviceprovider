'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search, Star, MapPin, SlidersHorizontal } from 'lucide-react';
import { providerAPI, categoryAPI } from '@/lib/axios';
import { formatBDT, getErrorMessage } from '@/lib/utils';
import Spinner from '@/components/ui/Spinner';
import { Badge } from '@/components/ui/Card';
import toast from 'react-hot-toast';

function ProvidersListContent() {
  const searchParams = useSearchParams();

  const [providers, setProviders]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [total, setTotal]           = useState(0);
  const [filters, setFilters]       = useState({
    category: searchParams.get('category') || '',
    city:     searchParams.get('city')     || '',
    search:   '',
  });

  // Fetch categories once
  useEffect(() => {
    categoryAPI.getAll()
      .then(({ data }) => setCategories(data.categories))
      .catch(() => {});
  }, []);

  // Fetch providers when filters change
  useEffect(() => {
    const fetchProviders = async () => {
      setLoading(true);
      try {
        const params = {};
        if (filters.category) params.category = filters.category;
        if (filters.city)     params.city     = filters.city;
        const { data } = await providerAPI.getAll(params);
        setProviders(data.providers);
        setTotal(data.total);
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    fetchProviders();
  }, [filters.category, filters.city]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Client-side text filter
  const displayed = providers.filter((p) =>
    filters.search
      ? p.businessName.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.services?.some((s) => s.toLowerCase().includes(filters.search.toLowerCase()))
      : true
  );

  return (
    <div className="page-container">
      <div className="mb-8">
        <h2 className="text-slate-900 mb-1">Browse service providers</h2>
        <p className="text-slate-500 text-sm">{total} verified providers available</p>
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name or service..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>

          {/* Category filter */}
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>

          {/* City filter */}
          <input
            type="text"
            placeholder="City (e.g. Dhaka)"
            value={filters.city}
            onChange={(e) => handleFilterChange('city', e.target.value)}
            className="px-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner size="xl" />
        </div>
      ) : displayed.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔍</div>
          <h4 className="text-slate-700 mb-2">No providers found</h4>
          <p className="text-slate-400 text-sm">Try adjusting your filters or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayed.map((provider) => (
            <Link
              key={provider._id}
              href={`/providers/${provider._id}`}
              className="group bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover hover:border-brand-200 transition-all overflow-hidden"
            >
              {/* Photo placeholder */}
              <div className="h-36 bg-gradient-to-br from-brand-100 to-brand-50 flex items-center justify-center">
                <span className="text-5xl">{provider.category?.icon || '🔧'}</span>
              </div>

              <div className="p-4">
                {/* Status badge */}
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-slate-900 text-base font-semibold group-hover:text-brand-700 transition-colors leading-snug">
                    {provider.businessName}
                  </h4>
                  {provider.isApproved && (
                    <span className="shrink-0 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium ml-2">✓ Verified</span>
                  )}
                </div>

                {/* Category */}
                <p className="text-xs text-slate-500 mb-3">
                  {provider.category?.icon} {provider.category?.name}
                </p>

                {/* Services tags */}
                {provider.services?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {provider.services.slice(0, 3).map((s) => (
                      <span key={s} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg">
                        {s}
                      </span>
                    ))}
                    {provider.services.length > 3 && (
                      <span className="text-xs text-slate-400">+{provider.services.length - 3} more</span>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-medium text-slate-700">
                      {provider.rating > 0 ? provider.rating.toFixed(1) : 'New'}
                    </span>
                    {provider.reviewCount > 0 && (
                      <span className="text-xs text-slate-400">({provider.reviewCount})</span>
                    )}
                  </div>

                  {/* Price */}
                  {provider.priceMin > 0 && (
                    <span className="text-sm font-semibold text-brand-600">
                      {formatBDT(provider.priceMin)}+
                    </span>
                  )}
                </div>

                {/* Location */}
                {provider.location?.city && (
                  <div className="flex items-center gap-1 mt-2">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span className="text-xs text-slate-400">{provider.location.city}</span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProvidersListPage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center py-20">
        <Spinner size="xl" />
      </div>
    }>
      <ProvidersListContent />
    </Suspense>
  );
}
