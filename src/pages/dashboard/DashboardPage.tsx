import { PerformanceGaugeWidget } from "@/widgets/performance-gauge";
import { CityMetricsTableWidget } from "@/widgets/city-metrics-table";
import "./DashboardPage.css";

export const DashboardPage = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Дашборд</h1>
        <p>Оба задания на одной странице</p>
      </header>

      <div className="dashboard-grid">
        <PerformanceGaugeWidget />
        <CityMetricsTableWidget />
      </div>
    </div>
  );
};
