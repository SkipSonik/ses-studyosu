import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight, Cpu, FlaskConical, Mic, ScanText, Scissors, ShieldCheck, Sparkles, X, type LucideIcon } from "lucide-react";
import { named } from "../../lib/a11y";
import { useEscapeLayer } from "../../lib/escape";
import { openSettings, openVoices } from "../../lib/settingsNav";
import TurkishEngines from "./TurkishEngines";

type StepId = "consent" | "source" | "clean" | "piece" | "text" | "engine" | "try";
type Go = "voices" | "models";

const STEPS: readonly { id: StepId; icon: LucideIcon; go?: Go }[] = [
  { id: "consent", icon: ShieldCheck },
  { id: "source", icon: Mic, go: "voices" },
  { id: "clean", icon: Sparkles, go: "voices" },
  { id: "piece", icon: Scissors, go: "voices" },
  { id: "text", icon: ScanText, go: "models" },
  { id: "engine", icon: Cpu, go: "models" },
  { id: "try", icon: FlaskConical, go: "voices" },
];

/** A walk through the best way to clone a voice, in the studio's own words for its controls: a clean reference, the
 * right piece of it, its exact text, an engine that speaks the language, and a blind comparison by ear. */
export default function CloneTour({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  useEscapeLayer(onClose);
  const [at, setAt] = useState(0);
  const step = STEPS[at];
  const last = at === STEPS.length - 1;
  const words = {
    consent: t("voices.consent"), own: t("voices.consent_own"), permitted: t("voices.consent_permitted"),
    clean: t("voices.cleanToggle"), denoise: t("voices.denoise"), level: t("voices.levelUp"),
    find: t("voices.findPieces"), best: t("voices.best"), trim: t("voices.trimOpen"),
    transcribe: t("voices.transcribe"), compare: t("ab.open"), rotate: t("voices.rotate"),
  };
  const points = t(`tour.${step.id}.points`, { returnObjects: true, ...words }) as unknown as string[];
  const Icon = step.icon;
  const go = (where: Go) => {
    onClose();
    if (where === "voices") openVoices();
    else openSettings("models");
  };
  const nav = "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--color-border)] text-[12px] hover:border-[var(--color-accent)] disabled:opacity-40 transition-colors";
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center glass-scrim anim-fade" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="tour-title" className="w-[min(94vw,640px)] max-h-[90vh] overflow-y-auto rounded-xl glass-panel anim-pop p-5 space-y-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-muted)]">{t("tour.title")} · {t("tour.step", { n: at + 1, total: STEPS.length })}</span>
          <button onClick={onClose} {...named(t("tour.close"))} className="text-[var(--color-muted)] hover:text-[var(--color-text)]"><X size={16} /></button>
        </div>
        <div className="flex gap-1.5" aria-hidden="true">
          {STEPS.map((s, i) => <span key={s.id} className={`h-1 flex-1 rounded-full ${i <= at ? "bg-[var(--color-accent)]" : "bg-[var(--color-surface-2)]"}`} />)}
        </div>
        <h2 id="tour-title" className="flex items-center gap-2 text-[16px] font-semibold"><Icon size={18} className="shrink-0 text-[var(--color-accent)]" />{t(`tour.${step.id}.title`)}</h2>
        <ul className="space-y-2">
          {points.map((p, i) => <li key={i} className="flex gap-2 text-[13px] leading-relaxed"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" /><span>{p}</span></li>)}
        </ul>
        {step.id === "engine" && <TurkishEngines />}
        {step.go && (
          <button onClick={() => go(step.go!)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-accent)] text-[var(--color-on-accent)] text-[12px] font-semibold">
            {step.go === "voices" ? t("tour.openVoices") : t("tour.openModels")}
          </button>
        )}
        <div className="flex items-center justify-between pt-1">
          <button onClick={() => setAt(at - 1)} disabled={at === 0} className={nav}><ChevronLeft size={13} />{t("tour.back")}</button>
          {last
            ? <button onClick={onClose} className={nav}>{t("tour.done")}</button>
            : <button onClick={() => setAt(at + 1)} className={nav}>{t("tour.next")}<ChevronRight size={13} /></button>}
        </div>
      </div>
    </div>
  );
}
