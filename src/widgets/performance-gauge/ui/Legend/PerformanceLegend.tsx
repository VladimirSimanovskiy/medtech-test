import "./PerformanceLegend.css";

type PerformanceLegendProps = {
  fact: number;
  plan: number;
};

export const PerformanceLegend = ({ fact, plan }: PerformanceLegendProps) => {
  return (
    <div className="gauge-legend">
      <div className="gauge-legend__item">
        <span className="gauge-legend__dot gauge-legend__dot--fact" />
        <div className="gauge-legend__text">
          <span className="gauge-legend__label">Факт</span>
          <span className="gauge-legend__value">{fact}</span>
        </div>
      </div>
      <div className="gauge-legend__item">
        <span className="gauge-legend__dot gauge-legend__dot--plan" />
        <div className="gauge-legend__text">
          <span className="gauge-legend__label">План</span>
          <span className="gauge-legend__value">{plan}</span>
        </div>
      </div>
    </div>
  );
};
