import "server-only";
import { createClient } from "@/utils/supabase/server";

/** Remaining bonus slots, or null when the database is not reachable / not set up yet. */
export async function getSlotsLeft(): Promise<number | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("jacoweek_slots_left");
    if (error || typeof data !== "number") {
      if (error) console.error("[jacoweek] slots_left:", error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.error("[jacoweek] slots_left failed:", err);
    return null;
  }
}
