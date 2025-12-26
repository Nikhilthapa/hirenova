'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/ui/Logo';
import { Input } from '@/components/ui/Input';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { Button } from '@/components/ui/Button';
import { GoogleButton } from '@/components/ui/GoogleButton';
import { post } from '@/lib/api';
import { setStoredUser } from '@/lib/auth';

const loginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await post('/api/auth/login', {
        email: data.email,
        password: data.password,
      });

      if (response.error) {
        alert(response.error);
        return;
      }

      // Store user data if login is successful
      if (response.data && typeof window !== 'undefined') {
        const userData = response.data;
        if (userData.token) {
          setStoredUser({
            firstName: userData.firstName || '',
            lastName: userData.lastName || '',
            email: userData.email || data.email,
            phone: userData.phone || '',
            token: userData.token,
          });
          router.push('/dashboard');
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('An error occurred during login. Please try again.');
    }
  };

  const handleGoogleLogin = () => {
    // Placeholder for Google OAuth
    console.log('Google login clicked');
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#110128] via-[#1a0538] to-[#0d0217] flex flex-col overflow-auto py-6 sm:py-8 lg:py-10 px-6 sm:px-8 lg:px-12">
      <div className="w-full max-w-4xl mx-auto flex flex-col">
        <div className="w-full mt-4 sm:mt-6">
          <div className="w-full flex justify-start mb-4 sm:mb-6">
            <Logo /> 
          </div> 

          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-left mb-5 sm:mb-6 lg:mb-8 leading-tight">
            <span className="bg-gradient-primary bg-clip-text text-transparent">Welcome Back!</span>
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4">
            <div className="w-full">
              <Input
                label="Email"
                type="email"
                {...register('email')}
                error={errors.email?.message}
                placeholder="Enter Your Email"
              />
            </div>

            <div className="w-full">
              <PasswordInput
                label="Password"
                {...register('password')}
                error={errors.password?.message}
                placeholder="Enter Your Password"
              />
              <div className="mt-1.5 flex justify-end">
                <a
                  href="/forgot-password"
                  className="text-primary hover:text-primary-dark transition-colors text-xs font-medium"
                >
                  Forget Password?
                </a>
              </div>
            </div>

            <Button type="submit" disabled={isSubmitting} className="mt-3 sm:mt-4">
              {isSubmitting ? 'Logging in...' : 'LOG IN NOW'}
            </Button>
          </form>

          <div className="mt-3 sm:mt-4 text-center">
            <span className="text-white text-xs sm:text-sm">Don't have an account? </span>
            <a
              href="/signup"
              className="text-primary hover:text-primary-dark transition-colors text-xs sm:text-sm font-medium"
            >
              Sign up
            </a>
          </div>

          <div className="mt-4 sm:mt-6 flex items-center">
            <div className="flex-1 border-t border-white"></div>
            <span className="px-3 sm:px-4 text-white text-xs">OR</span>
            <div className="flex-1 border-t border-white"></div>
          </div>

          <div className="mt-4 sm:mt-6">
            <GoogleButton onClick={handleGoogleLogin} />
          </div>
        </div>
      </div>
    </div>
  );
}

