import { buildCitySummaries, formatPercent, rows } from '@/entities/metrics'
import { Card } from '@/shared/ui'
import './CityMetricsTableWidget.css'

export const CityMetricsTableWidget = () => {
  const cities = Array.from(new Set(rows.map((row) => row.city)))
  const data = buildCitySummaries(rows, cities)

  return (
    <Card title="Задание 2">
      <table className="metrics-table">
        <thead>
          <tr>
            <th>Город</th>
            <th>% вып</th>
            <th>факт</th>
            <th>Медиана</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.city}>
              <td>{row.city}</td>
              <td>{formatPercent(row.percent)}</td>
              <td>{row.factSum}</td>
              <td>{row.medianFact}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="metrics-note">
        Если % выполнения меньше 80%, в таблице отображается "-".
      </p>
    </Card>
  )
}
