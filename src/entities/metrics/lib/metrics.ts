import { median, sum } from "@/shared/lib/number";
import type { City, CitySummary, DataRow, Totals } from "../model/types";

export const buildCitySummaries = (
  rows: DataRow[],
  cities: City[]
): CitySummary[] =>
  cities.map((city) => {
    const cityRows = rows.filter((row) => row.city === city);
    const factSum = sum(cityRows.map((row) => row.fact));
    const planSum = sum(cityRows.map((row) => row.plan));
    const percent = planSum === 0 ? 0 : (factSum / planSum) * 100;
    const medianFact = median(cityRows.map((row) => row.fact));
    return {
      city,
      factSum,
      planSum,
      percent,
      medianFact,
    };
  });

export const buildTotals = (rows: DataRow[]): Totals => {
  const totalFact = sum(rows.map((row) => row.fact));
  const totalPlan = sum(rows.map((row) => row.plan));
  const totalPercent = totalPlan === 0 ? 0 : (totalFact / totalPlan) * 100;
  const ratio = totalPlan === 0 ? 0 : totalFact / totalPlan;

  return {
    totalFact,
    totalPlan,
    totalPercent,
    ratio,
  };
};
