export type JwFieldName =
  | "full_name"
  | "job_role"
  | "brand"
  | "category"
  | "whatsapp"
  | "instagram"
  | "attendee_type"
  | "booth"
  | "need"
  | "email"
  | "consent";

export type JwFormState = {
  status: "idle" | "invalid" | "success" | "exists" | "fallback" | "error";
  message?: string;
  fieldErrors?: Partial<Record<JwFieldName, string>>;
  values?: Record<string, string | string[]>;
  name?: string;
  brand?: string;
  slot?: number | null;
  discount?: number;
  slotsLeft?: number | null;
  waHref?: string;
};

export const JW_INITIAL_STATE: JwFormState = { status: "idle" };
