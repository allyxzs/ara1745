// ARA 1745 Hiking Trail Planner — core model (zero dependencies).

export interface TrailInput { distanceKm: number; ascentM: number; paceMinKm: number; startHour: number; sunsetHour: number; tempC: number; group: number }
export interface Metric { k: string; v: number; suffix: string }
export interface Result { metrics: Metric[]; details: { k: string; v: string }[]; verdict: string }
const r2 = (x: number): number => Math.round(x * 100) / 100;
export const DEMO = {"distanceKm": 16.5, "ascentM": 920, "paceMinKm": 13, "startHour": 7.5, "sunsetHour": 18.75, "tempC": 27, "group": 4};
export function analyze(input: TrailInput): Result {
  const { distanceKm, ascentM, paceMinKm, startHour, sunsetHour, tempC, group } = input ?? ({} as TrailInput);
  if (!(distanceKm > 0) || ascentM < 0 || !(paceMinKm > 0) || !(group >= 1)) throw new Error("distanceKm, paceMinKm and group must be positive; ascentM >= 0");
  if (startHour < 0 || startHour > 24 || sunsetHour < 0 || sunsetHour > 24) throw new Error("hours must be within 0-24");
  // Naismith-style: flat time from pace + 1 h per 600 m of climb.
  const hours = r2(distanceKm * paceMinKm / 60 + ascentM / 600);
  const arrival = r2(startHour + hours);
  const heat = 1 + Math.max(0, tempC - 20) * 0.04;
  const water = r2(hours * 0.5 * heat);
  const margin = r2(sunsetHour - arrival);
  const climbPerKm = r2(ascentM / distanceKm);
  const difficulty = r2(Math.min(100, distanceKm * 2.2 + ascentM / 28 + Math.max(0, tempC - 25)));
  const turnaround = r2(sunsetHour - hours / 2);
  const verdict = margin < 1 ? "tight_daylight" : water >= 3 ? "carry_water" : "comfortable";
  return { verdict,
    metrics: [
      { k: "m1", v: hours, suffix: "h" }, { k: "m2", v: arrival, suffix: "h" },
      { k: "m3", v: water, suffix: "L" }, { k: "m4", v: margin, suffix: "h" },
      { k: "m5", v: climbPerKm, suffix: "m" }, { k: "m6", v: difficulty, suffix: "" }],
    details: [ { k: "d1", v: String(distanceKm) }, { k: "d2", v: String(ascentM) },
      { k: "d3", v: String(turnaround) + "h" } ] };
}
