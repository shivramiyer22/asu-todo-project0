'use client';

import { AuthLayout } from '@/layouts/AuthLayout';
import { SignupForm } from '@/components/auth/SignupForm';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function SignupPage() {
  return (
    <AuthLayout>
      <SignupForm />
      
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/login">
            <Button variant="link" className="p-0 h-auto">
              Sign in here
            </Button>
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}



