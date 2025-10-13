'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ErrorModal } from '@/components/ui/ErrorModal';

export const SignupForm = () => {
  const [loading, setLoading] = useState(false);
  const [errorModal, setErrorModal] = useState({ isOpen: false, title: '', message: '', description: '' });
  const { signup } = useAuth();
  const router = useRouter();

  const { register, handleSubmit, formState: { errors }, watch } = useForm();

  const password = watch('password');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await signup(data.email, data.password, data.fullName);
      toast.success('Account created successfully! Please sign in.', {
        duration: 8000
      });
      router.push('/login');
    } catch (error) {
      // Parse error message for better user feedback
      let errorMessage = 'Signup failed. Please try again.';
      let errorTitle = 'Signup Error';
      let description = 'Please check your information and try again.';
      
      if (error.response?.status === 409) {
        errorTitle = 'Account Already Exists';
        errorMessage = 'An account already exists with this email address.';
        description = 'Please use a different email or try logging in instead.';
      } else if (error.response?.status === 422) {
        errorTitle = 'Invalid Information';
        errorMessage = 'Invalid information provided.';
        description = 'Please check your email format and password requirements.';
      } else if (error.response?.status === 400) {
        errorTitle = 'Invalid Request';
        errorMessage = 'Invalid request. Please check your information.';
        description = 'Make sure all fields are filled correctly.';
      } else if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
        description = 'Please check your information and try again.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      // Show error modal instead of toast
      setErrorModal({
        isOpen: true,
        title: errorTitle,
        message: errorMessage,
        description: description
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Create Account</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                {...register('fullName', { 
                  required: 'Full name is required',
                  minLength: {
                    value: 2,
                    message: 'Full name must be at least 2 characters'
                  }
                })}
                placeholder="Enter your full name"
              />
              {errors.fullName && (
                <p className="text-sm text-red-600">{errors.fullName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                {...register('password', { 
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters'
                  }
                })}
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                {...register('confirmPassword', { 
                  required: 'Please confirm your password',
                  validate: value => value === password || 'Passwords do not match'
                })}
                placeholder="Confirm your password"
              />
              {errors.confirmPassword && (
                <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      <ErrorModal
        isOpen={errorModal.isOpen}
        onClose={() => setErrorModal({ isOpen: false, title: '', message: '', description: '' })}
        title={errorModal.title}
        message={errorModal.message}
        description={errorModal.description}
      />
    </>
  );
};
