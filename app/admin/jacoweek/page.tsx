import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server";
import cms from "../cms.module.css";
import styles from "./jacoweek-admin.module.css";

type Lead = {
  id: string;
  created_at: string;
  full_name: string;
  job_role: string;
  brand: string;
  category: string;
  whatsapp: string;
  instagram: string;
  attendee_type: string;
  booth: string | null;
  services: string[];
  need: string | null;
  email: string | null;
  bonus_slot: number | null;
  discount_pct: number;
  utm_source: string | null;
  utm_medium: string | null;
  ref: string | null;
  status: string;
};

const STATUSES = [
  { value: "new", label: "Baru" },
  { value: "contacted", label: "Sudah dihubungi" },
  { value: "brand_check_sent", label: "Brand Check terkirim" },
  { value: "meeting", label: "Meeting" },
  { value: "won", label: "Deal" },
  { value: "lost", label: "Batal" },
];

async function updateStatus(formData: FormData) {
  "use server";
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/auth");

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !STATUSES.some((s) => s.value === status)) return;
  await supabase.from("jacoweek_leads").update({ status }).eq("id", id);
  revalidatePath("/admin/jacoweek");
}

function businessDaysSince(iso: string) {
  const start = new Date(iso);
  const now = new Date();
  let days = 0;
  const d = new Date(start);
  while (d < now) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (d <= now && wd !== 0 && wd !== 6) days += 1;
  }
  return days;
}

export default async function JacoweekAdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/auth");

  const { data, error } = await supabase
    .from("jacoweek_leads")
    .select("*")
    .order("created_at", { ascending: false });

  const header = (
    <header className={cms.pageHeader}>
      <div className={cms.metaGlass}>
        <span>Campaign</span>
        <span className={cms.metaAccent}>·</span>
        <span>Jakarta Coffee Week 2026</span>
      </div>
      <h1 className={cms.pageTitle}>Brand Check leads</h1>
      <p className={cms.pageDescription}>
        Pendaftar dari akaal.id/jacoweek. Kirim Brand Check maksimal 3 hari kerja setelah mendaftar.
      </p>
    </header>
  );

  if (error) {
    return (
      <main className={cms.page}>
        {header}
        <p className={cms.emptyState}>
          {error.code === "PGRST205"
            ? "Jalankan supabase/jacoweek.sql di Supabase SQL Editor terlebih dahulu."
            : error.message}
        </p>
      </main>
    );
  }

  const leads = (data ?? []) as Lead[];
  const slotsUsed = leads.filter((l) => l.bonus_slot !== null).length;

  return (
    <main className={cms.page}>
      {header}

      <div className={styles.summary}>
        <span>{leads.length} pendaftar</span>
        <span>{slotsUsed}/10 slot bonus terpakai</span>
        <span>{leads.filter((l) => l.status === "new").length} belum dihubungi</span>
        <Link href="/admin/jacoweek/export" className={styles.export} prefetch={false}>
          Ekspor CSV
        </Link>
      </div>

      {leads.length === 0 ? (
        <p className={cms.emptyState}>Belum ada pendaftar.</p>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Masuk</th>
                <th>Brand</th>
                <th>Kontak</th>
                <th>Kategori</th>
                <th>Slot</th>
                <th>Kebutuhan</th>
                <th>Sumber</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => {
                const overdue =
                  ["new", "contacted"].includes(l.status) && businessDaysSince(l.created_at) > 3;
                return (
                  <tr key={l.id} className={overdue ? styles.overdue : undefined}>
                    <td className={styles.mono}>
                      {new Date(l.created_at).toLocaleString("id-ID", {
                        timeZone: "Asia/Jakarta",
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      {overdue ? <span className={styles.flag}>Lewat 3 hari</span> : null}
                    </td>
                    <td>
                      <strong>{l.brand}</strong>
                      <span className={styles.sub}>
                        <a href={`https://instagram.com/${l.instagram}`} target="_blank" rel="noopener noreferrer">
                          @{l.instagram}
                        </a>
                        {l.booth ? ` · Booth ${l.booth}` : l.attendee_type === "visitor" ? " · Pengunjung" : ""}
                      </span>
                    </td>
                    <td>
                      {l.full_name}
                      <span className={styles.sub}>
                        {l.job_role} ·{" "}
                        <a href={`https://wa.me/${l.whatsapp}`} target="_blank" rel="noopener noreferrer">
                          {l.whatsapp}
                        </a>
                      </span>
                      {l.email ? <span className={styles.sub}>{l.email}</span> : null}
                    </td>
                    <td>
                      {l.category}
                      {l.services?.length ? <span className={styles.sub}>{l.services.join(", ")}</span> : null}
                    </td>
                    <td className={styles.mono}>
                      {l.bonus_slot ? `#${l.bonus_slot}` : "—"}
                      <span className={styles.sub}>{l.discount_pct}%</span>
                    </td>
                    <td className={styles.need}>{l.need ?? "—"}</td>
                    <td className={styles.mono}>
                      {[l.utm_source, l.utm_medium].filter(Boolean).join(" / ") || "langsung"}
                      {l.ref ? <span className={styles.sub}>ref: {l.ref}</span> : null}
                    </td>
                    <td>
                      <form action={updateStatus} className={styles.statusForm}>
                        <input type="hidden" name="id" value={l.id} />
                        <select name="status" defaultValue={l.status} className={cms.select}>
                          {STATUSES.map((s) => (
                            <option key={s.value} value={s.value}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                        <button type="submit" className={styles.save}>
                          Simpan
                        </button>
                      </form>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
