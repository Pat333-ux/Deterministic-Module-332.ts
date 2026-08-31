// DMG-332 — Deterministic Merger Engine
// Beast System 3.0 — Sovereign Autonomous Governance Engine

export class DeterministicModule332 {
  // Deterministically merge two objects
  merge(a: any, b: any): any {
    const na = this.normalize(a);
    const nb = this.normalize(b);

    const keys = Array.from(new Set([...Object.keys(na), ...Object.keys(nb)])).sort();
    const out: Record<string, any> = {};

    for (const key of keys) {
      if (key in nb) out[key] = nb[key];
      else out[key] = na[key];
    }

    return this.normalize(out);
  }

  // Stable normalization
  private normalize(obj: any): any {
    if (obj === null || typeof obj !== "object") return obj;
    if (Array.isArray(obj)) return obj.slice().sort().map(v => this.normalize(v));

    const keys = Object.keys(obj).sort();
    const out: Record<string, any> = {};
    for (const k of keys) out[k] = this.normalize(obj[k]);
    return out;
  }

  // Deterministic snapshot
  snapshot(a: any, b: any): any {
    return this.merge(a, b);
  }
}
