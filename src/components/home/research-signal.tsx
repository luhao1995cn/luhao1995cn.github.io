import { messages } from "@/i18n/messages";
import { type LocalizedProps } from "@/i18n/locale";
import Image from "next/image";
import { withBasePath } from "@/lib/paths";

export function ResearchSignal({ locale }: LocalizedProps) {
  const t = messages[locale].signal;
  return (
    <div className="research-signal" aria-label={t.label}>
      <Image
        src={withBasePath("/assets/site/hero-sem-microstructure-720.webp")}
        alt={t.alt}
        fill
        priority
        sizes="(max-width: 900px) 100vw, 48vw"
      />
      <div className="research-signal-shade" />
      <div className="signal-topline">
        <span>{t.structure}</span>
        <span className="signal-live"><i /> {t.field}</span>
      </div>
      <div className="signal-plot" aria-hidden="true">
        <div className="signal-plot-axis">
          <span>R(T)</span>
          <span>T</span>
        </div>
        <svg viewBox="0 0 440 160" role="presentation">
          <path className="plot-grid" d="M0 30H440M0 80H440M0 130H440M80 0V160M180 0V160M280 0V160M380 0V160" />
          <path
            className="plot-line plot-line-primary"
            d="M0 130 C85 128 125 122 168 109 C206 98 220 45 257 32 C310 14 361 25 440 20"
            pathLength="1"
          />
          <path
            className="plot-line plot-line-secondary"
            d="M0 138 C112 135 150 129 196 112 C235 98 246 59 280 45 C327 26 377 35 440 29"
            pathLength="1"
          />
        </svg>
      </div>
      <div className="signal-label">
        <span>{t.response}</span>
        <strong>{t.functionLabel}</strong>
      </div>
      <div className="signal-profile">
        <Image
          src={withBasePath("/assets/site/profile-lu-hao-thumb.webp")}
          width={60}
          height={76}
          alt={t.portrait}
        />
        <div>
          <small>{t.researcher}</small>
          <strong>Dr. Lu Hao</strong>
          <span>{t.area}</span>
        </div>
      </div>
    </div>
  );
}
