import { JW_PROMO, type PromoPhase } from "@/content/jacoweek";

export function slotText(phase: PromoPhase, slotsLeft: number | null) {
  if (phase === "closed") return null;
  if (slotsLeft === null) {
    return `${JW_PROMO.bonusSlots} pendaftar pertama dapat bonus diskon ${JW_PROMO.bonusDiscount}%`;
  }
  if (slotsLeft <= 0) {
    return `Slot bonus sudah penuh. Diskon Jakarta Coffee Week ${JW_PROMO.baseDiscount}% tetap berlaku.`;
  }
  return `Sisa ${slotsLeft} dari ${JW_PROMO.bonusSlots} slot bonus ${JW_PROMO.bonusDiscount}%`;
}
