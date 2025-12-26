'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProgressHeader } from '@/components/ui/ProgressHeader';
import { post } from '@/lib/api';
import { setStoredUser } from '@/lib/auth';

export default function OTPPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    // Get user email from temp storage
    if (typeof window !== 'undefined') {
      const tempUser = localStorage.getItem('tempUser');
      if (tempUser) {
        const user = JSON.parse(tempUser);
        setUserEmail(user.email || 'your email');
      } else {
        // If no temp user, redirect back to signup
        router.push('/signup');
      }
    }
  }, [router]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digit
    
    const newOtp = [...otp];
    newOtp[index] = value.replace(/\D/g, ''); // Only numbers
    
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = [...otp];
    
    for (let i = 0; i < 6; i++) {
      newOtp[i] = pastedData[i] || '';
    }
    
    setOtp(newOtp);
    
    // Focus last filled input or first empty
    const lastFilledIndex = newOtp.findIndex((val, idx) => idx >= pastedData.length || !val);
    const focusIndex = lastFilledIndex === -1 ? 5 : Math.min(lastFilledIndex, 5);
    const nextInput = document.getElementById(`otp-${focusIndex}`);
    nextInput?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      setError('Please enter the complete 6-digit OTP');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await post<{ token: string; user: any }>('/api/auth/verify-otp', {
        otp: otpValue,
      });

      if (response.error) {
        setError(response.error);
        setIsSubmitting(false);
        return;
      }

      // Store user data with token
      if (response.data) {
        const tempUser = localStorage.getItem('tempUser');
        if (tempUser) {
          const user = JSON.parse(tempUser);
          setStoredUser({
            ...user,
            token: response.data.token,
          });
          localStorage.removeItem('tempUser');
        }

        router.push('/dashboard');
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      setError('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    setError('');

    try {
      const response = await post('/api/auth/resend-otp', {});

      if (response.error) {
        setError(response.error);
      } else {
        alert('OTP has been resent to your email');
      }
    } catch (error) {
      console.error('Resend OTP error:', error);
      setError('Failed to resend OTP. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <ProgressHeader currentStep={2} />

        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border shadow-2xl">
          <button
            onClick={() => router.push('/signup')}
            className="text-primary hover:text-primary-dark transition-colors text-sm mb-6 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Go Back
          </button>

          <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Otp Verification
          </h1>

          <p className="text-gray-300 text-center mb-8">
            We've sent you a One Time Password (OTP) to your email{' '}
            <span className="text-primary font-semibold">{userEmail}</span>
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3 text-center">
                Enter OTP
              </label>
              <div className="flex justify-center gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={index === 0 ? handlePaste : undefined}
                    className="w-12 h-14 text-center text-2xl font-semibold rounded-lg bg-card border border-border text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                ))}
              </div>
              {error && (
                <p className="mt-2 text-sm text-red-400 text-center">{error}</p>
              )}
            </div>

            <p className="text-gray-400 text-sm text-center">
              OTP is valid for 10 minutes
            </p>

            <div className="text-center">
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending}
                className="text-primary hover:text-primary-dark transition-colors text-sm disabled:opacity-50"
              >
                {isResending ? 'Sending...' : "Didn't receive the code? Re-Send"}
              </button>
            </div>

            <Button type="submit" disabled={isSubmitting || otp.some(d => !d)}>
              {isSubmitting ? 'Verifying...' : 'SIGN UP NOW'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

