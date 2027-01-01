export type Settings = { text: string; opacity: number; x?: number; y?: number; width: number; height: number };

export const defaults: Settings = { text: '', opacity: 0.9, width: 340, height: 260 };

const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
export const clampOpacity = (v: unknown) => (num(v) ? Math.min(1, Math.max(0.3, v)) : defaults.opacity);

/** A damaged or hand-edited file must never stop the app from opening. */
export function parseSettings(raw: string): Settings {
  try {
    const s = JSON.parse(raw) ?? {};
    return {
      text: typeof s.text === 'string' ? s.text : '',
      opacity: clampOpacity(s.opacity),
      x: num(s.x) ? s.x : undefined,
      y: num(s.y) ? s.y : undefined,
      width: num(s.width) ? Math.max(240, s.width) : defaults.width,
      height: num(s.height) ? Math.max(160, s.height) : defaults.height,
    };
  } catch {
    return { ...defaults };
  }
}
