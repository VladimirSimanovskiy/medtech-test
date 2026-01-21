import { buildCitySummaries, rows } from "@/entities/metrics";
import { Card, Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui";
import { AlertTriangle } from "lucide-react";
import { formatPercent } from "../lib/formatPercent";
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
                <td>
                  <span className="metrics-percent">
                    {formatPercent(row.percent)}
                    {row.percent < threshold ? (
                      <Tooltip>
                        <TooltipTrigger>
                          <AlertTriangle
                            className="metrics-alert-icon"
                            size={16}
                            aria-hidden="true"
                          />
                        </TooltipTrigger>
                        <TooltipContent>
                          Низкий процент выполнения плана
                        </TooltipContent>
                      </Tooltip>
                    ) : null}
                  </span>
                </td>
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
