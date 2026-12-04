"use client";

import { useActionState, useEffect, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { JW_FORM, JW_PROMO, JW_WHATSAPP, waLink, type PromoPhase } from "@/content/jacoweek";
import { submitBrandCheck } from "../actions";
import { JW_INITIAL_STATE, type JwFieldName, type JwFormState } from "../form-state";
import { slotText } from "../slot-text";
import styles from "./brand-check.module.css";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "ref"] as const;

function useAttribution() {
  const [attr, setAttr] = useState<Record<string, string>>({});
  const [startedAt, setStartedAt] = useState(0);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next: Record<string, string> = {};
    UTM_KEYS.forEach((k) => {
      const v = params.get(k);
      if (v) next[k] = v.slice(0, 60);
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAttr(next);
    setStartedAt(Date.now());
  }, []);
  return { attr, startedAt };
}

function Result({ state }: { state: JwFormState }) {
  const firstName = (state.name ?? "").split(" ")[0];
  const followUp = waLink(
    `Halo Akaal, saya ${state.name ?? ""} dari ${state.brand ?? ""}. Saya baru daftar Brand Check Jakarta Coffee Week.`
  );

  if (state.status === "fallback") {
    return (
      <div className={styles.result} role="status">
        <span className={styles.resultBadge}>Satu langkah lagi</span>
        <h3 className={styles.resultTitle}>Kirim data Anda lewat WhatsApp.</h3>
        <p className={styles.resultBody}>
          Sistem kami sedang sibuk, jadi data Anda belum tersimpan. Tekan tombol di bawah: pesan berisi data
          Anda sudah kami siapkan, tinggal kirim.
        </p>
        <a className={styles.waButton} href={state.waHref} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={16} aria-hidden="true" /> Kirim lewat WhatsApp
        </a>
      </div>
    );
  }

  const exists = state.status === "exists";
  const hasSlot = typeof state.slot === "number";
  return (
    <div className={styles.result} role="status">
      <span className={styles.resultBadge}>
        <Check size={14} aria-hidden="true" /> {exists ? "Sudah terdaftar" : "Terkirim"}
      </span>
      <h3 className={styles.resultTitle}>
        {exists ? `Nomor ini sudah terdaftar, ${firstName}.` : `Terima kasih, ${firstName}.`}
      </h3>
      <p className={styles.resultBody}>
        Brand Check untuk <strong>{state.brand}</strong> kami kirim lewat WhatsApp paling lambat{" "}
        {JW_PROMO.brandCheckDays} hari kerja.
      </p>
      {hasSlot ? (
        <div className={styles.slotCard}>
          <span className={styles.slotNumber}>#{state.slot}</span>
          <span>
            Anda pendaftar ke-{state.slot} dari {JW_PROMO.bonusSlots}. Diskon total {state.discount}% sudah
            terkunci untuk brand Anda.
          </span>
        </div>
      ) : state.discount ? (
        <div className={styles.slotCard}>
          <span className={styles.slotNumber}>{state.discount}%</span>
          <span>Slot bonus sudah penuh. Diskon Jakarta Coffee Week {state.discount}% tetap berlaku untuk Anda.</span>
        </div>
      ) : null}
      <a className={styles.waButton} href={followUp} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={16} aria-hidden="true" /> Chat tim Akaal sekarang
      </a>
    </div>
  );
}

export default function BrandCheck({
  phase,
  slotsLeft: initialSlotsLeft,
}: {
  phase: PromoPhase;
  slotsLeft: number | null;
}) {
  const [state, formAction, pending] = useActionState(submitBrandCheck, JW_INITIAL_STATE);
  const { attr, startedAt } = useAttribution();
  const [attendee, setAttendee] = useState<string>("");

  const v = state.values ?? {};
  const val = (k: string) => (typeof v[k] === "string" ? (v[k] as string) : "");
  const err = (k: JwFieldName) => state.fieldErrors?.[k];
  const slotsLeft = state.slotsLeft ?? initialSlotsLeft;
  const badge = slotText(phase, slotsLeft);
  const done = state.status === "success" || state.status === "exists" || state.status === "fallback";
  const attendeeValue = attendee || val("attendee_type");
  const chosenServices = Array.isArray(v.services) ? (v.services as string[]) : [];

  return (
    <section className={styles.section} id="brand-check" aria-labelledby="jw-form-title">
      <div className={styles.container}>
        <div className={styles.intro}>
          <span className={styles.label}>{JW_FORM.label}</span>
          <h2 id="jw-form-title" className={styles.heading}>
            {JW_FORM.headline} <em>{JW_FORM.headlineEmphasis}</em>
          </h2>
          <p className={styles.lead}>{JW_FORM.subtitle}</p>
          {badge ? (
            <p className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              {badge}
            </p>
          ) : null}
          <ul className={styles.checklist}>
            {JW_FORM.checklist.map((c) => (
              <li key={c}>
                <Check size={14} aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
          <p className={styles.altContact}>
            Lebih cepat lewat chat?{" "}
            <a href={waLink("Halo Akaal, saya mau klaim Brand Check Jakarta Coffee Week.")} target="_blank" rel="noopener noreferrer">
              WhatsApp {JW_WHATSAPP.display}
            </a>
          </p>
        </div>

        <div className={styles.panel}>
          {done ? (
            <Result state={state} />
          ) : (
            <form action={formAction} className={styles.form} noValidate>
              <input type="hidden" name="started_at" value={startedAt} />
              {Object.entries(attr).map(([k, value]) => (
                <input key={k} type="hidden" name={k} value={value} />
              ))}
              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="company_website">Website perusahaan</label>
                <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              {state.message ? (
                <p className={styles.formError} role="alert">
                  {state.message}
                </p>
              ) : null}

              <div className={styles.row}>
                <Field id="full_name" label="Nama lengkap" error={err("full_name")}>
                  <input id="full_name" name="full_name" className={styles.input} autoComplete="name" required maxLength={80} defaultValue={val("full_name")} placeholder="Nama Anda" />
                </Field>
                <Field id="job_role" label="Jabatan" error={err("job_role")}>
                  <select id="job_role" name="job_role" className={styles.input} required defaultValue={val("job_role")}>
                    <option value="" disabled>Pilih jabatan</option>
                    {JW_FORM.jobRoles.map((r) => (
                      <option key={r.value} value={r.value}>{r.label}</option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className={styles.row}>
                <Field id="brand" label="Nama brand" error={err("brand")}>
                  <input id="brand" name="brand" className={styles.input} required maxLength={80} defaultValue={val("brand")} placeholder="Nama brand atau usaha" />
                </Field>
                <Field id="category" label="Kategori bisnis" error={err("category")}>
                  <select id="category" name="category" className={styles.input} required defaultValue={val("category")}>
                    <option value="" disabled>Pilih kategori</option>
                    {JW_FORM.categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className={styles.row}>
                <Field id="whatsapp" label="Nomor WhatsApp" error={err("whatsapp")}>
                  <input id="whatsapp" name="whatsapp" className={styles.input} type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} defaultValue={val("whatsapp")} placeholder="0812 3456 7890" />
                </Field>
                <Field id="instagram" label="Instagram brand" error={err("instagram")}>
                  <div className={styles.prefixWrap}>
                    <span className={styles.prefix} aria-hidden="true">@</span>
                    <input id="instagram" name="instagram" className={`${styles.input} ${styles.withPrefix}`} required maxLength={31} autoCapitalize="none" defaultValue={val("instagram")} placeholder="username" />
                  </div>
                </Field>
              </div>

              <fieldset className={styles.fieldset}>
                <legend className={styles.fieldLabel}>Peran Anda di Jakarta Coffee Week</legend>
                <div className={styles.segmented}>
                  {[
                    { value: "exhibitor", label: "Exhibitor" },
                    { value: "visitor", label: "Pengunjung" },
                  ].map((o) => (
                    <label key={o.value} className={styles.segment}>
                      <input
                        type="radio"
                        name="attendee_type"
                        value={o.value}
                        defaultChecked={val("attendee_type") === o.value}
                        onChange={() => setAttendee(o.value)}
                      />
                      <span>{o.label}</span>
                    </label>
                  ))}
                </div>
                {err("attendee_type") ? <span className={styles.error}>{err("attendee_type")}</span> : null}
              </fieldset>

              {attendeeValue === "exhibitor" ? (
                <Field id="booth" label="Nomor booth" error={err("booth")}>
                  <input id="booth" name="booth" className={styles.input} maxLength={40} defaultValue={val("booth")} placeholder="Contoh: C23" />
                </Field>
              ) : null}

              <fieldset className={styles.fieldset}>
                <legend className={styles.fieldLabel}>
                  Layanan yang diminati <span className={styles.optional}>opsional</span>
                </legend>
                <div className={styles.chips}>
                  {JW_FORM.services.map((o) => (
                    <label key={o.value} className={styles.chip}>
                      <input type="checkbox" name="services" value={o.value} defaultChecked={chosenServices.includes(o.value)} />
                      <span>{o.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <Field id="need" label="Apa yang paling ingin diperbaiki dari brand Anda?" optional error={err("need")}>
                <textarea id="need" name="need" className={`${styles.input} ${styles.textarea}`} maxLength={300} rows={3} defaultValue={val("need")} placeholder="Contoh: Instagram jarang update, mau buka outlet baru, kemasan kurang menarik." />
              </Field>

              <Field id="email" label="Email" optional error={err("email")}>
                <input id="email" name="email" type="email" className={styles.input} autoComplete="email" maxLength={120} defaultValue={val("email")} placeholder="nama@brand.com" />
              </Field>

              <label className={styles.consent}>
                <input type="checkbox" name="consent" defaultChecked={val("consent") === "on"} />
                <span>{JW_FORM.consent}</span>
              </label>
              {err("consent") ? <span className={styles.error}>{err("consent")}</span> : null}

              <button type="submit" className={styles.submit} disabled={pending}>
                <span>{pending ? JW_FORM.submitting : JW_FORM.submit}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.fieldLabel}>
        {label} {optional ? <span className={styles.optional}>opsional</span> : null}
      </label>
      {children}
      {error ? <span className={styles.error} role="alert">{error}</span> : null}
    </div>
  );
}
