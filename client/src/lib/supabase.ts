import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zroktbqjiyutdikwxbzk.supabase.co";
const supabaseKey = "sb_publishable_7gwgIzWZ3n1w04RRCM7q9g_P-oFGkSO";

// The build-time renderer (Node) never opens a realtime connection; giving it a
// stand-in keeps createClient() from requiring a native WebSocket there.
export const supabase = createClient(supabaseUrl, supabaseKey, import.meta.env.SSR ? { realtime: { transport: class {} as never } } : undefined);
