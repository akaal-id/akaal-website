import type { Metadata } from "next";
import { connection } from "next/server";
import homeStyles from "@/app/home/home.module.css";
import { getPromoPhase } from "@/content/jacoweek";
import { getSlotsLeft } from "./data";
import Hero from "./hero/hero";
import Why from "./sections/why";
import Benefits from "./sections/benefits";
import Services from "./sections/services";
import BrandCheck from "./brand-check/brand-check";
import Closing from "./sections/closing";

const title = "Akaal goes to Jakarta Coffee Week 2026 · Brand Check Gratis";
const description =
  "Klaim Brand Check gratis dari Akaal dan harga khusus Jakarta Coffee Week dengan diskon hingga 30% untuk branding, konten, dan website brand kopi dan F&B Anda.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/jacoweek" },
  openGraph: { title, description, url: "/jacoweek", locale: "id_ID", type: "website" },
  twitter: { card: "summary", title, description },
};

export default async function JacoweekPage() {
  await connection();
  const [slotsLeft, phase] = await Promise.all([getSlotsLeft(), Promise.resolve(getPromoPhase())]);

  return (
    <main lang="id" className={homeStyles.pageContent}>
      <Hero phase={phase} slotsLeft={slotsLeft} />
      <Why />
      <Benefits phase={phase} />
      <Services />
      <BrandCheck phase={phase} slotsLeft={slotsLeft} />
      <Closing />
    </main>
  );
}
