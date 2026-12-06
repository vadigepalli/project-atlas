/** A conditional event-level comparison, never a claim of realized savings. */
export interface EconomicsInputs {
  dayrate: number; paidFraction: number; baselineHours: number; improvedHours: number;
  incrementalPurchase: number; setup: number; maintenance: number; review: number; inference: number;
  changesCriticalPath: boolean;
}
export const defaultEconomics: EconomicsInputs = {
  dayrate: 412000, paidFraction: 0.9, baselineHours: 72, improvedHours: 36,
  incrementalPurchase: 30000, setup: 20000, maintenance: 5000, review: 100, inference: 0,
  changesCriticalPath: true,
};
export function calculateEconomics(x: EconomicsInputs) {
  const values = [x.dayrate,x.paidFraction,x.baselineHours,x.improvedHours,x.incrementalPurchase,x.setup,x.maintenance,x.review,x.inference];
  if (values.some(v => !Number.isFinite(v)) || values.some((v,i) => i !== 4 && v < 0) || x.paidFraction > 1) throw new Error('Enter finite values; only the purchase-cost difference may be negative. The paid fraction must be between zero and one.');
  const hoursRecovered = x.changesCriticalPath ? x.baselineHours - x.improvedHours : 0;
  const rateAtRisk = x.dayrate * (1-x.paidFraction);
  const modeledRevenueDifference = hoursRecovered / 24 * rateAtRisk;
  const incrementalCosts = x.incrementalPurchase+x.setup+x.maintenance+x.review+x.inference;
  return {hoursRecovered,rateAtRisk,modeledRevenueDifference,incrementalCosts,modeledNet:modeledRevenueDifference-incrementalCosts,
    breakEvenHours:rateAtRisk>0 ? Math.max(0,incrementalCosts)/rateAtRisk*24 : null};
}
