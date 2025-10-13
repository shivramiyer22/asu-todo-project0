'use client';

import { AuthLayout } from '@/layouts/AuthLayout';
import { LoginForm } from '@/components/auth/LoginForm';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  return (
    <AuthLayout>
      <LoginForm />
      
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Don't have an account?{' '}
          <Link href="/signup">
            <Button variant="link" className="p-0 h-auto">
              Sign up here
            </Button>
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}



