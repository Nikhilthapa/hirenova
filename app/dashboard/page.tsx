'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getStoredUser, clearStoredUser } from '@/lib/auth';
import { Button } from '@/components/ui/Button';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ firstName: string; lastName: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = getStoredUser();
    // console.log('()()()',storedUser);
    if (!storedUser || !storedUser.token) {
      router.push('/signup');
      return;
    }

    setUser({
      firstName: storedUser.firstName,
      lastName: storedUser.lastName,
      email: storedUser.email,
    });
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    clearStoredUser();
    router.push('/signup');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border shadow-2xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Welcome, {user.firstName}!
          </h1>

          <div className="space-y-4 mb-8">
            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-gray-400 mb-1">Full Name</p>
              <p className="text-white font-semibold">
                {user.firstName} {user.lastName}
              </p>
            </div>

            <div className="p-4 bg-background rounded-lg border border-border">
              <p className="text-sm text-gray-400 mb-1">Email</p>
              <p className="text-white font-semibold">{user.email}</p>
            </div>
          </div>

          <Button variant="secondary" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}

