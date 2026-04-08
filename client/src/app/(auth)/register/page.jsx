import { Suspense } from 'react';
import RegisterForm from '@/components/forms/RegisterForm';
import { PageLoader } from '@/components/ui/Spinner';

export const metadata = {
  title: 'Create Account — ServiceFinder',
  description: 'Join ServiceFinder as a customer or service provider',
};

// RegisterForm uses useSearchParams — must be wrapped in Suspense per Next.js 14 rules
export default function RegisterPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <RegisterForm />
    </Suspense>
  );
}
