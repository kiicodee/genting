// Supabase placeholder — replace with real client when backend is ready
export const supabase = {
  auth: {
    signInWithPassword: async (_opts: { email: string; password: string }) => ({ data: null, error: null }),
    signUp: async (_opts: { email: string; password: string; options?: { data?: Record<string, unknown> } }) => ({ data: null, error: null }),
    signOut: async () => ({ error: null }),
    resetPasswordForEmail: async (_email: string) => ({ data: null, error: null }),
    getSession: async () => ({ data: { session: null }, error: null }),
    onAuthStateChange: (_callback: unknown) => ({ data: { subscription: { unsubscribe: () => {} } } }),
  },
  from: (_table: string) => ({
    select: (_cols?: string) => ({ eq: (_col: string, _val: unknown) => ({ single: async () => ({ data: null, error: null }), data: null, error: null }) }),
    insert: (_data: unknown) => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }),
    update: (_data: unknown) => ({ eq: (_col: string, _val: unknown) => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }) }),
    delete: () => ({ eq: (_col: string, _val: unknown) => ({ error: null }) }),
    upsert: (_data: unknown) => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }),
  }),
}
