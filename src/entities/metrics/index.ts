export { rows } from './model/data'
export type { City, DataRow, CitySummary, Totals } from './model/types'
export {
  sum,
  median,
  formatPercent,
  buildCitySummaries,
  buildTotals,
} from './lib/metrics'
