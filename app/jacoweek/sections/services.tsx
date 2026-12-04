import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JW_SERVICES } from "@/content/jacoweek";
import Reveal from "./reveal";
import s from "./sections.module.css";

export default function Services() {
  return (
    <section className={s.section} aria-labelledby="jw-services-title" id="layanan">
      <div className={s.container}>
        <span className={s.label}>{JW_SERVICES.label}</span>
        <Reveal>
          <h2 id="jw-services-title" className={s.heading}>
            {JW_SERVICES.headline}
          </h2>
        </Reveal>

        <div className={s.serviceGrid}>
          {JW_SERVICES.items.map((item, i) => (
            <Reveal key={item.id} delay={0.08 * i} className={s.cardWrap}>
              <article className={`${s.card} ${s.serviceCard}`}>
                <div className={s.serviceHead}>
                  <img className={s.serviceLogo} src={item.logo} alt="" aria-hidden="true" draggable={false} />
                  <span className={s.index}>0{i + 1}</span>
                </div>
                <h3 className={s.serviceName}>{item.name}</h3>
                <p className={s.cardBody}>{item.body}</p>
                <ul className={s.metrics}>
                  {item.metrics.map((m) => (
                    <li key={m.label} className={s.metric}>
                      <span className={s.metricValue}>{m.value}</span>
                      <span className={s.metricLabel}>{m.label}</span>
                    </li>
                  ))}
                </ul>
                <Link href={item.href} className={s.serviceLink}>
                  {JW_SERVICES.linkLabel} {item.name.replace("Akaal ", "")}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
