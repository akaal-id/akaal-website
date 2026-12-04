import { Button } from "@/components/ui/button/button";
import { JW_CLOSING, JW_WHATSAPP, waLink } from "@/content/jacoweek";
import Reveal from "./reveal";
import s from "./sections.module.css";

export default function Closing() {
  return (
    <section className={`${s.section} ${s.closing}`} aria-labelledby="jw-closing-title">
      <div className={s.container}>
        <Reveal className={s.closingInner}>
          <div>
            <h2 id="jw-closing-title" className={s.heading}>
              {JW_CLOSING.headline}
            </h2>
            <p className={s.lead}>{JW_CLOSING.body}</p>
          </div>
          <Button
            href={waLink("Halo Akaal, saya lihat halaman Jakarta Coffee Week dan mau tanya soal Brand Check.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp {JW_WHATSAPP.display}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
