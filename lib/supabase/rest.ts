export type SupabaseRestConfig = {
  url: string;
  publishableKey: string;
};

export function getSupabaseRestConfig(): SupabaseRestConfig | null {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    return null;
  }

  return { url, publishableKey };
}
