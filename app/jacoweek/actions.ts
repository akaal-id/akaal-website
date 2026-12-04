"use server";

import { headers } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { JW_FORM, JW_PROMO, waLink } from "@/content/jacoweek";
import type { JwFieldName, JwFormState } from "./form-state";

const MIN_FILL_MS = 3000;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

function str(fd: FormData, key: string, max = 300) {
  return String(fd.get(key) ?? "").trim().slice(0, max);
}

function normalizeWhatsapp(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `62${digits.slice(1)}`;
  else if (digits.startsWith("8")) digits = `62${digits}`;
  return digits;
}

function buildWaFallback(v: Record<string, string>, services: string[]) {
  return waLink(
    [
      "Halo Akaal, saya mau klaim Brand Check Jakarta Coffee Week.",
      `Nama: ${v.full_name}`,
      `Brand: ${v.brand} (${v.category})`,
      `Instagram: @${v.instagram}`,
      v.booth ? `Booth: ${v.booth}` : `Peran: ${v.attendee_type === "exhibitor" ? "Exhibitor" : "Pengunjung"}`,
      services.length ? `Layanan: ${services.join(", ")}` : "",
      v.need ? `Kebutuhan: ${v.need}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );
}

export async function submitBrandCheck(
  _prev: JwFormState,
  formData: FormData
): Promise<JwFormState> {
  const values: Record<string, string> = {
    full_name: str(formData, "full_name", 80),
    job_role: str(formData, "job_role", 20),
    brand: str(formData, "brand", 80),
    category: str(formData, "category", 60),
    whatsapp: str(formData, "whatsapp", 30),
    instagram: str(formData, "instagram", 60).replace(/^@+/, ""),
    attendee_type: str(formData, "attendee_type", 20),
    booth: str(formData, "booth", 40),
    need: str(formData, "need", 300),
    email: str(formData, "email", 120),
    consent: formData.get("consent") ? "on" : "",
  };
  const services = formData
    .getAll("services")
    .map((s) => String(s))
    .filter((s) => JW_FORM.services.some((o) => o.value === s));

  // Honeypot: bots fill hidden fields. Pretend it worked.
  if (str(formData, "company_website")) {
    return { status: "success", name: values.full_name, brand: values.brand, slot: null, discount: JW_PROMO.baseDiscount };
  }

  const startedAt = Number(formData.get("started_at") ?? 0);
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "error", message: "Form terkirim terlalu cepat. Coba kirim sekali lagi.", values: { ...values, services } };
  }

  const fieldErrors: Partial<Record<JwFieldName, string>> = {};
  if (values.full_name.length < 2) fieldErrors.full_name = "Isi nama lengkap Anda.";
  if (!JW_FORM.jobRoles.some((r) => r.value === values.job_role)) fieldErrors.job_role = "Pilih jabatan Anda.";
  if (values.brand.length < 2) fieldErrors.brand = "Isi nama brand.";
  if (!JW_FORM.categories.includes(values.category as (typeof JW_FORM.categories)[number])) fieldErrors.category = "Pilih kategori bisnis.";
  const wa = normalizeWhatsapp(values.whatsapp);
  if (!/^62\d{8,13}$/.test(wa)) fieldErrors.whatsapp = "Nomor WhatsApp belum valid. Contoh: 0812 3456 7890.";
  if (!/^[A-Za-z0-9._]{1,30}$/.test(values.instagram)) fieldErrors.instagram = "Isi username Instagram tanpa spasi, contoh: akaal.id.";
  if (values.attendee_type !== "exhibitor" && values.attendee_type !== "visitor") fieldErrors.attendee_type = "Pilih peran Anda di Jakarta Coffee Week.";
  if (values.attendee_type === "exhibitor" && !values.booth) fieldErrors.booth = "Isi nomor booth, contoh: C23.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) fieldErrors.email = "Format email belum valid.";
  if (!values.consent) fieldErrors.consent = "Centang persetujuan agar kami bisa mengirim Brand Check.";

  if (Object.keys(fieldErrors).length) {
    return { status: "invalid", message: "Ada isian yang perlu dicek lagi.", fieldErrors, values: { ...values, services } };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "Terlalu banyak percobaan. Silakan hubungi kami lewat WhatsApp.", waHref: buildWaFallback(values, services) };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("claim_jacoweek_lead", {
      p_full_name: values.full_name,
      p_job_role: values.job_role,
      p_brand: values.brand,
      p_category: values.category,
      p_whatsapp: wa,
      p_instagram: values.instagram,
      p_attendee_type: values.attendee_type,
      p_booth: values.attendee_type === "exhibitor" ? values.booth : "",
      p_services: services,
      p_need: values.need,
      p_email: values.email,
      p_consent: true,
      p_utm_source: str(formData, "utm_source", 60),
      p_utm_medium: str(formData, "utm_medium", 60),
      p_utm_campaign: str(formData, "utm_campaign", 60),
      p_ref: str(formData, "ref", 40),
    });

    if (error) throw new Error(error.message);
    const row = (Array.isArray(data) ? data[0] : data) as
      | { out_status: string; out_slot: number | null; out_discount: number; out_slots_left: number }
      | undefined;
    if (!row) throw new Error("empty response");

    return {
      status: row.out_status === "exists" ? "exists" : "success",
      name: values.full_name,
      brand: values.brand,
      slot: row.out_slot,
      discount: row.out_discount,
      slotsLeft: row.out_slots_left,
    };
  } catch (err) {
    console.error("[jacoweek] claim failed:", err);
    // Never lose a lead: hand the visitor a prefilled WhatsApp message instead.
    return {
      status: "fallback",
      name: values.full_name,
      brand: values.brand,
      waHref: buildWaFallback(values, services),
    };
  }
}
