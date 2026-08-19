'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';

// Stub auth hook — swap for real Supabase auth when credentials are ready.
const DEMO_USER = {
  id: 'u1',
  email: 'admin@nerveos.com',
  name: 'Evan Yates',
  role: 'owner' as const,
  avatarUrl: undefined,
  createdAt: '2024-01-01T00:00:00Z',
};

export function useAuth() {
  const router = useRouter();

  const user = DEMO_USER;
  const isAuthenticated = true;

  const login = useCallback(async (email: string, _password: string) => {
    // Swap for: const { error } = await supabase.auth.signInWithPassword({ email, password });
    console.log('Login called for', email);
    router.push('/dashboard');
  }, [router]);

  const logout = useCallback(async () => {
    // Swap for: await supabase.auth.signOut();
    router.push('/login');
  }, [router]);

  return { user, isAuthenticated, login, logout };
}
