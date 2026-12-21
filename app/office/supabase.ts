import { createClient } from "@supabase/supabase-js";

export type AgentRow = { id: string; role?: string; task?: string; status?: string };

/** Optional realtime source. Returns null (demo mode) unless both env vars are set. */
export function connectSupabase(onRows: (rows: AgentRow[]) => void) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const client = createClient(url, key);
  const load = () => client.from("agents").select("id, role, task, status").then(({ data }) => data && onRows(data as AgentRow[]));
  load();
  const channel = client
    .channel("office-agents")
    .on("postgres_changes", { event: "*", schema: "public", table: "agents" }, load)
    .subscribe();
  return () => {
    client.removeChannel(channel);
  };
}
