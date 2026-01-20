import "./PerformanceLegend.css";

type PerformanceLegendProps = {
  fact: number;
  plan: number;
};

export const PerformanceLegend = ({ fact, plan }: PerformanceLegendProps) => {
  return (
    <div className="gauge-legend">
      <div className="gauge-legend__item">
        <div className="gauge-legend__row">
          <span className="gauge-legend__dot gauge-legend__dot--fact" />
          <span className="gauge-legend__label">Факт</span>
        </div>
        <span className="gauge-legend__value">{fact}</span>
      </div>
      <div className="gauge-legend__item">
        <div className="gauge-legend__row">
          <span className="gauge-legend__dot gauge-legend__dot--plan" />
          <span className="gauge-legend__label">План</span>
        </div>
        <span className="gauge-legend__value">{plan}</span>
      </div>
    </div>
  );
};
