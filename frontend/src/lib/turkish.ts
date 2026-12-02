import { CLOUD_ENGINES } from "./engines";
import type { EngineCaps } from "./speech";

/** How well a voicing engine is known to speak Turkish. The grades are the engines' own model cards: Higgs Audio v3 lists
 * Turkish among its production-quality languages, Audio8 and Supertonic list it without a grade, and Drama 3 names no
 * languages at all, so it is untested, not unsupported. */
export type TurkishFit = "best" | "good" | "fast" | "untested" | "none" | "cloud";

const GRADED: Record<string, "best" | "good" | "fast"> = { higgs: "best", audio8: "good", supertonic: "fast" };

const RANK: Record<TurkishFit, number> = { best: 0, good: 1, fast: 2, untested: 3, cloud: 4, none: 5 };

export function turkishFit(engine: EngineCaps): TurkishFit {
  if (CLOUD_ENGINES.includes(engine.id)) return "cloud";
  if (engine.languages.length === 0) return "untested";
  if (!engine.languages.includes("tr")) return "none";
  return GRADED[engine.id] ?? "good";
}

/** The engines in the order to try them for Turkish: the advised first, those that cannot speak it last. */
export function byTurkishFit(engines: EngineCaps[]): EngineCaps[] {
  return engines
    .map((engine, index) => ({ engine, index, rank: RANK[turkishFit(engine)] + (engine.unavailable ? 0.5 : 0) }))
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map((entry) => entry.engine);
}

/** The engine a Turkish project starts on: the first advised one that runs on this computer; null when none does. */
export function advisedForTurkish(engines: EngineCaps[]): EngineCaps | null {
  return byTurkishFit(engines).find((engine) => !engine.unavailable && ["best", "good", "fast"].includes(turkishFit(engine))) ?? null;
}
