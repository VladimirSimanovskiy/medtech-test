export type City = 'Город1' | 'Город2' | 'Город3'

export type DataRow = {
  date: string
  city: City
  fact: number
  plan: number
}

export type CitySummary = {
  city: City
  factSum: number
  planSum: number
  percent: number
  medianFact: number
}

export type Totals = {
  totalFact: number
  totalPlan: number
  totalPercent: number
  ratio: number
}
