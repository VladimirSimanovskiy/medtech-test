import "./GaugeRing.css";

type GaugeRingProps = {
  ratio: number;
  value: string;
  size?: number;
  stroke?: number;
};

export const GaugeRing = ({
  ratio,
  value,
  size = 220,
  stroke = 10,
}: GaugeRingProps) => {
  const safeRatio = Math.max(0, Math.min(ratio, 1));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const visibleArc = circumference * 0.75;
  const gap = circumference - visibleArc;
  const progress = visibleArc * safeRatio;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <g transform={`rotate(135 ${size / 2} ${size / 2})`}>
        <circle
          className="gauge-track"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          strokeDasharray={`${visibleArc} ${gap}`}
        />
        <circle
          className="gauge-progress"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          strokeDasharray={`${progress} ${circumference - progress}`}
        />
      </g>
      <text
        className="gauge-value-text"
        x={size / 2}
        y={size / 2}
        textAnchor="middle"
        dominantBaseline="middle"
      >
        <tspan className="gauge-value-text__value" x={size / 2} dy="-4">
          {value}
        </tspan>
      </text>
    </svg>
  );
};
