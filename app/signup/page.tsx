'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { ProgressHeader } from '@/components/ui/ProgressHeader';
import { Logo } from '@/components/ui/Logo';
import { Input } from '@/components/ui/Input';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { Button } from '@/components/ui/Button';
import { FormGrid } from '@/components/ui/FormGrid';
import { GoogleButton } from '@/components/ui/GoogleButton';
import { post } from '@/lib/api';

const signupSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  email: z.string().email('Valid email is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type SignupFormData = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      const response = await post('/api/auth/register', {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        email: data.email,
        password: data.password,
      });

      if (response.error) {
        alert(response.error);
        return;
      }

      // Store user data temporarily for OTP page
      if (typeof window !== 'undefined') {
        localStorage.setItem('tempUser', JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
        }));
      }

      router.push('/otp');
    } catch (error) {
      console.error('Signup error:', error);
      alert('An error occurred during signup. Please try again.');
    }
  };

  const handleGoogleSignup = () => {
    // Placeholder for Google OAuth
    console.log('Google signup clicked');
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#110128] via-[#1a0538] to-[#0d0217] flex flex-col overflow-auto py-6 sm:py-8 lg:py-10 px-6 sm:px-8 lg:px-12">
      <div className="w-full max-w-4xl mx-auto flex flex-col">
        <div className="w-full pt-2 sm:pt-1">
          <ProgressHeader currentStep={1} />
        </div>
        
        <div className="w-full mt-4 sm:mt-6">
          <div className="w-full flex justify-start mb-4 sm:mb-6">
            <Logo /> 
          </div> 

          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-left mb-5 sm:mb-6 lg:mb-8 leading-tight">
            <span className="text-white">Find Your Next Big Opportunity!</span>{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">Create Your Profile</span>
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4">
            <FormGrid>
              <Input
                label="First Name"
                {...register('firstName')}
                error={errors.firstName?.message}
                placeholder="Enter Your First Name"
              />
              <Input
                label="Last Name"
                {...register('lastName')}
                error={errors.lastName?.message}
                placeholder="Enter Your Last Name"
              />
            </FormGrid>

            <FormGrid>
              <Input
                label="Phone Number"
                type="tel"
                {...register('phone')}
                error={errors.phone?.message}
                placeholder="Enter Your Phone Number"
              />
              <Input
                label="Email"
                type="email"
                {...register('email')}
                error={errors.email?.message}
                placeholder="Enter Your Email"
              />
            </FormGrid>

            <FormGrid>
              <PasswordInput
                label="Create Password"
                {...register('password')}
                error={errors.password?.message}
                placeholder="Enter Your Password"
              />
              <PasswordInput
                label="Confirm Your Password"
                {...register('confirmPassword')}
                error={errors.confirmPassword?.message}
                placeholder="Enter Your Confirm Password"
              />
            </FormGrid>

            <Button type="submit" disabled={isSubmitting} className="mt-3 sm:mt-4">
              {isSubmitting ? 'Signing up...' : 'SIGN UP NOW'}
            </Button>
          </form>

          <div className="mt-3 sm:mt-4 text-center">
            <span className="text-white text-xs sm:text-sm">Already have an account? </span>
            <a
              href="/login"
              className="text-primary hover:text-primary-dark transition-colors text-xs sm:text-sm font-medium"
            >
              Login here
            </a>
          </div>

          <div className="mt-4 sm:mt-6 flex items-center">
            <div className="flex-1 border-t border-white"></div>
            <span className="px-3 sm:px-4 text-white text-xs">OR</span>
            <div className="flex-1 border-t border-white"></div>
          </div>

          <div className="mt-4 sm:mt-6">
            <GoogleButton onClick={handleGoogleSignup} />
          </div>
        </div>
      </div>
    </div>
  );
}

