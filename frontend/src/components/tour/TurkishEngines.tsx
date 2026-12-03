import { useTranslation } from "react-i18next";
import { useEngines } from "../../lib/engines";
import { byTurkishFit, turkishFit, type TurkishFit } from "../../lib/turkish";

const WHY = ["higgs", "audio8", "supertonic", "drama3", "qwen3-tts"] as const;
type Why = (typeof WHY)[number];
const hasWhy = (id: string): id is Why => (WHY as readonly string[]).includes(id);

const BADGE: Record<TurkishFit, string> = {
  best: "border-[var(--color-accent)] text-[var(--color-accent)]",
  good: "border-[var(--color-border)] text-[var(--color-text)]",
  fast: "border-[var(--color-border)] text-[var(--color-text)]",
  untested: "border-[var(--color-border)] text-[var(--color-muted)]",
  cloud: "border-[var(--color-border)] text-[var(--color-muted)]",
  none: "border-[var(--color-warn)] text-[var(--color-warn)]",
};

/** The voicing engines of this computer in the order to try them for Turkish, each with the reason and what its clone needs. */
export default function TurkishEngines() {
  const { t } = useTranslation();
  const engines = useEngines();
  if (!engines) return <p className="text-[12px] text-[var(--color-muted)]">{t("engineTable.loading")}</p>;
  return (
    <ul className="space-y-2">
      {byTurkishFit(engines).map((engine) => {
        const fit = turkishFit(engine);
        const clones = engine.clone !== "none";
        return (
          <li key={engine.id} className="rounded-lg border border-[var(--color-border)] px-3 py-2 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-medium">{engine.name}</span>
              <span className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] uppercase tracking-wide ${BADGE[fit]}`}>{t(`turkish.fit_${fit}`)}</span>
            </div>
            {hasWhy(engine.id) && <p className="text-[12px] leading-relaxed text-[var(--color-muted)]">{t(`turkish.why.${engine.id}`)}</p>}
            {fit !== "none" && (
              <p className="text-[11px] leading-snug text-[var(--color-muted)]">
                {clones ? (engine.ref_text_required ? t("turkish.needsText") : t("turkish.helpsText")) : t("turkish.noClone", { n: engine.presets.length })}
              </p>
            )}
            {engine.unavailable && <p className="text-[11px] leading-snug text-[var(--color-warn)]">{engine.unavailable}</p>}
          </li>
        );
      })}
    </ul>
  );
}
