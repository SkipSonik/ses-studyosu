import { describe, expect, it } from "vitest";
import type { EngineCaps } from "../src/lib/speech";
import { advisedForTurkish, byTurkishFit, turkishFit } from "../src/lib/turkish";

const caps = (id: string, languages: string[], unavailable?: string): EngineCaps => ({ id, languages, unavailable }) as unknown as EngineCaps;

describe("turkishFit", () => {
  it("grades engines by their model cards", () => {
    expect(turkishFit(caps("higgs", ["en", "tr"]))).toBe("best");
    expect(turkishFit(caps("audio8", ["tr"]))).toBe("good");
    expect(turkishFit(caps("supertonic", ["tr"]))).toBe("fast");
  });
  it("tells untested from unsupported", () => {
    expect(turkishFit(caps("drama3", []))).toBe("untested");
    expect(turkishFit(caps("qwen3-tts", ["en", "zh"]))).toBe("none");
  });
  it("orders engines and skips unavailable ones when advising", () => {
    const list = [caps("qwen3-tts", ["en"]), caps("supertonic", ["tr"]), caps("higgs", ["tr"], "no GPU")];
    expect(byTurkishFit(list).map((e) => e.id)).toEqual(["higgs", "supertonic", "qwen3-tts"]);
    expect(advisedForTurkish(list)?.id).toBe("supertonic");
    expect(advisedForTurkish([caps("qwen3-tts", ["en"])])).toBeNull();
  });
});
