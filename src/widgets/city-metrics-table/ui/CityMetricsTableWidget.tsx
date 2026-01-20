import { buildCitySummaries, formatPercent, rows } from "@/entities/metrics";
import { Card } from "@/shared/ui";
import "./CityMetricsTableWidget.css";

const threshold = 80;

export const CityMetricsTableWidget = () => {
  const cities = Array.from(new Set(rows.map((row) => row.city)));
  const data = buildCitySummaries(rows, cities);

  return (
    <Card title="Задание 2">
      <div className="metrics-table-wrapper">
        <table className="metrics-table">
          <thead>
            <tr>
              <th>Город</th>
              <th>% выполнения</th>
              <th>Факт</th>
              <th>Медиана</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.city}>
                <td>{row.city}</td>
                <td>{formatPercent(row.percent, threshold)}</td>
                <td>{row.factSum}</td>
                <td>{row.medianFact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
