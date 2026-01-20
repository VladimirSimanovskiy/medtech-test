import type { City, CitySummary, DataRow, Totals } from "../model/types";

export const sum = (values: number[]) =>
  values.reduce((acc, value) => acc + value, 0);

export const median = (values: number[]) => {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return (sorted[middle - 1] + sorted[middle]) / 2;
  }
  return sorted[middle];
};

export const formatPercent = (value: number, threshold?: number) => {
  if (!Number.isFinite(value)) return "";
  const formattedValue = Math.round(value) + "%";
  const treshholdExists = threshold && value < threshold;
  return treshholdExists ? `!${formattedValue}!` : formattedValue;
};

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
