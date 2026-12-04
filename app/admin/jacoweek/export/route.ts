import { createClient } from "@/utils/supabase/server";

const COLUMNS = [
  "created_at",
  "full_name",
  "job_role",
  "brand",
  "category",
  "whatsapp",
  "instagram",
  "attendee_type",
  "booth",
  "services",
  "need",
  "email",
  "bonus_slot",
  "discount_pct",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "ref",
  "status",
  "notes",
] as const;

function cell(value: unknown) {
  if (value === null || value === undefined) return "";
  const text = Array.isArray(value) ? value.join("; ") : String(value);
  // Neutralise spreadsheet formulas and quote everything.
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new Response("Unauthorized", { status: 401 });

  const { data, error } = await supabase
    .from("jacoweek_leads")
    .select(COLUMNS.join(","))
    .order("created_at", { ascending: true });
  if (error) return new Response(error.message, { status: 500 });

  const rows = (data ?? []) as unknown as Record<string, unknown>[];
  const csv = [COLUMNS.join(","), ...rows.map((r) => COLUMNS.map((c) => cell(r[c])).join(","))].join("\n");

  return new Response(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="jacoweek-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
