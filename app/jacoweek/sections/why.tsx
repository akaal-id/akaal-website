import { BadgeCheck, Gauge, Layers, Target } from "lucide-react";
import { JW_WHY } from "@/content/jacoweek";
import Reveal from "./reveal";
import s from "./sections.module.css";

const ICONS = [Layers, Target, BadgeCheck, Gauge] as const;

export default function Why() {
  return (
    <section className={s.section} aria-labelledby="jw-why-title" id="siapa-akaal">
      <div className={s.container}>
        <span className={s.label}>{JW_WHY.label}</span>
        <Reveal>
          <h2 id="jw-why-title" className={s.statement}>
            {JW_WHY.statementLead} <em>{JW_WHY.statementEmphasis}</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className={s.lead}>{JW_WHY.body}</p>
        </Reveal>

        <div className={s.reasonGrid}>
          {JW_WHY.reasons.map((r, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={r.title} delay={0.08 * i} className={s.cardWrap}>
                <article className={s.card}>
                  <span className={s.icon} aria-hidden="true">
                    <Icon size={16} strokeWidth={2} />
                  </span>
                  <span className={s.index}>0{i + 1}</span>
                  <h3 className={s.cardTitle}>{r.title}</h3>
                  <p className={s.cardBody}>{r.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className={s.clients}>
          <span className={s.clientsLabel}>{JW_WHY.clientsLabel}</span>
          <ul className={s.clientList}>
            {JW_WHY.clients.map((c) => (
              <li key={c.name}>
                <img
                  className={"large" in c && c.large ? `${s.clientLogo} ${s.clientLogoLarge}` : s.clientLogo}
                  src={c.logo}
                  alt={c.name}
                  title={c.name}
                  width={Math.round(c.width / 2)}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
