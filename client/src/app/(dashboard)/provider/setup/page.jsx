'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import DashboardShell from '@/components/layout/DashboardShell';
import { Card, CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input, { Textarea, Select } from '@/components/ui/Input';
import { providerAPI, categoryAPI } from '@/lib/axios';
import { getErrorMessage } from '@/lib/utils';

const navLinks = [
  { href: '/dashboard/provider',         label: 'Overview',      icon: <span>🏠</span> },
  { href: '/dashboard/provider/setup',   label: 'Setup Profile', icon: <span>⚙️</span> },
];

const providerSchema = z.object({
  businessName: z.string().min(2, 'Business name must be at least 2 characters').max(100),
  category:     z.string().min(1, 'Please select a category'),
  description:  z.string().min(20, 'Description must be at least 20 characters').max(1000),
  services:     z.string().min(1, 'Enter at least one service'),
  address:      z.string().min(5, 'Enter your full address'),
  city:         z.string().min(2, 'Enter your city'),
  priceMin:     z.coerce.number().min(0, 'Min price cannot be negative'),
  priceMax:     z.coerce.number().min(0, 'Max price cannot be negative'),
}).refine((d) => d.priceMax >= d.priceMin, {
  message: 'Max price must be ≥ min price',
  path: ['priceMax'],
});

export default function ProviderSetupPage() {
  const router            = useRouter();
  const [cats, setCats]   = useState([]);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(providerSchema),
    defaultValues: {
      businessName: '',
      category:     '',
      description:  '',
      services:     '',
      address:      '',
      city:         '',
      priceMin:     0,
      priceMax:     0,
    },
  });

  useEffect(() => {
    categoryAPI.getAll().then(({ data }) => setCats(data.categories)).catch(() => {});
  }, []);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Convert comma-separated services string to array
      const payload = {
        ...data,
        services: data.services.split(',').map((s) => s.trim()).filter(Boolean),
      };
      await providerAPI.register(payload);
      toast.success('Profile created! Waiting for admin approval.');
      router.push('/dashboard/provider');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell requiredRole="provider" navLinks={navLinks} title="Set Up Provider Profile">
      <div className="max-w-2xl">
        <Card>
          <CardBody>
            <div className="mb-6">
              <h3 className="text-slate-900 mb-1">Create your provider profile</h3>
              <p className="text-sm text-slate-500">
                Fill in your details. After submission, an admin will review and approve your profile.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>

              <Input
                label="Business / professional name"
                placeholder="e.g. Rahim Plumbing Services"
                required
                error={errors.businessName?.message}
                {...register('businessName')}
              />

              <Select
                label="Service category"
                required
                error={errors.category?.message}
                {...register('category')}
              >
                <option value="">Select a category</option>
                {cats.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </Select>

              <Textarea
                label="Description"
                placeholder="Describe your services, experience, and why customers should choose you..."
                required
                error={errors.description?.message}
                rows={4}
                {...register('description')}
              />

              <Input
                label="Services offered"
                placeholder="Pipe fixing, Bathroom repair, Water pump installation"
                required
                hint="Separate multiple services with commas"
                error={errors.services?.message}
                {...register('services')}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Address"
                  placeholder="Uttara, Sector 7"
                  required
                  error={errors.address?.message}
                  {...register('address')}
                />
                <Input
                  label="City"
                  placeholder="Dhaka"
                  required
                  error={errors.city?.message}
                  {...register('city')}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Min price (BDT)"
                  type="number"
                  placeholder="500"
                  required
                  error={errors.priceMin?.message}
                  {...register('priceMin')}
                />
                <Input
                  label="Max price (BDT)"
                  type="number"
                  placeholder="2000"
                  required
                  error={errors.priceMax?.message}
                  {...register('priceMax')}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" fullWidth loading={loading} size="lg">
                  Submit for approval
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>
      </div>
    </DashboardShell>
  );
}
