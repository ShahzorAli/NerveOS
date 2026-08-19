// ============================================================
// All env vars are accessed ONLY through this file.
// Never use process.env directly anywhere else in the codebase.
// ============================================================

export const config = {
  app: {
    name: 'NerveOS',
    url: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
    version: '1.0.0',
  },
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3000/api',
  },
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
  },
  features: {
    inventory: process.env.NEXT_PUBLIC_FEATURE_INVENTORY !== 'false',
    analytics: process.env.NEXT_PUBLIC_FEATURE_ANALYTICS !== 'false',
  },
} as const;
