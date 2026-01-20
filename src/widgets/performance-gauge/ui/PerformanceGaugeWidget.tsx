import { buildTotals, rows } from "@/entities/metrics";
import { Card } from "@/shared/ui";
import { GaugeRing } from "./GaugeRing/GaugeRing";
import { PerformanceLegend } from "./Legend/PerformanceLegend";
import "./PerformanceGaugeWidget.css";

export const PerformanceGaugeWidget = () => {
  const totals = buildTotals(rows);

  return (
    <Card title="Задание 1">
      <div className="gauge-block">
        <GaugeRing
          ratio={totals.ratio}
          value={`${Math.round(totals.totalPercent)}%`}
        />
        <PerformanceLegend fact={totals.totalFact} plan={totals.totalPlan} />
      </div>
    </Card>
  );
};
