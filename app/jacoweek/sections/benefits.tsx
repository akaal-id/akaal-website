import { Fragment } from "react";
import { JW_BENEFITS, type PromoPhase } from "@/content/jacoweek";
import Reveal from "./reveal";
import s from "./sections.module.css";

export default function Benefits({ phase }: { phase: PromoPhase }) {
  const closed = phase === "closed";
  return (
    <section className={s.section} aria-labelledby="jw-benefit-title" id="benefit">
      <div className={s.container}>
        <span className={s.label}>{JW_BENEFITS.label}</span>
        <Reveal>
          <h2 id="jw-benefit-title" className={s.heading}>
            {closed ? "Promo Jakarta Coffee Week sudah berakhir." : JW_BENEFITS.headline}
          </h2>
          <p className={s.lead}>
            {closed
              ? "Terima kasih atas antusiasmenya. Brand Check gratis tetap bisa Anda klaim lewat form di bawah."
              : JW_BENEFITS.intro}
          </p>
        </Reveal>

        {!closed && (
          <>
            <Reveal className={s.calc} delay={0.05}>
              {JW_BENEFITS.calc.map((c, i) => (
                <Fragment key={c.label}>
                  <div className={`${s.calcBox} ${i === 2 ? s.calcTotal : ""}`}>
                    <span className={s.calcValue}>{c.value}</span>
                    <span className={s.calcLabel}>{c.label}</span>
                  </div>
                  {i < 2 && (
                    <span className={s.calcOp} aria-hidden="true">
                      {i === 0 ? "+" : "="}
                    </span>
                  )}
                </Fragment>
              ))}
            </Reveal>

            <div className={s.benefitGrid}>
              {JW_BENEFITS.items.map((b, i) => (
                <Reveal key={b.title} delay={0.08 * i} className={s.cardWrap}>
                  <article className={s.card}>
                    <span className={s.tag}>{b.tag}</span>
                    <h3 className={s.cardTitle}>{b.title}</h3>
                    <p className={s.cardBody}>{b.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className={s.terms}>
              <h3 className={s.termsTitle}>{JW_BENEFITS.termsTitle}</h3>
              <ol className={s.termsList}>
                {JW_BENEFITS.terms.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </Reveal>
          </>
        )}
      </div>
    </section>
  );
}
