import { motion } from "framer-motion";
import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import ProgressRow from "./ProgressRow";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ForecastChartCard({
  usedValue,
  forecastGap,
  predictedTotalUsage,
  cycleProgress,
  dailyUsage,
  remainingDays,
}) {
  const chartData = {
    labels: ["Used so far", "Remaining"],
    datasets: [
      {
        data: [Math.max(usedValue, 0.01), Math.max(forecastGap, 0.01)],
        backgroundColor: ["#22c55e", "#a3e635"],
        borderColor: ["#1e293b", "#1e293b"],
        borderWidth: 4,
        hoverOffset: 6,
      },
    ],
  };

  const chartOptions = {
    cutout: "70%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#cbd5e1",
          usePointStyle: true,
          boxWidth: 10,
          padding: 18,
        },
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <motion.div
      className="card chart-card"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div className="chart-heading">
        <p className="eyebrow chart-eyebrow">Forecast Graph</p>
        <h2>Month-end prediction from current usage</h2>
      </div>

      <div className="chart-wrap">
        <Doughnut data={chartData} options={chartOptions} />
        <div className="chart-center">
          <strong>{predictedTotalUsage.toFixed(1)} GB</strong>
          <span>Forecast total</span>
        </div>
      </div>

      <div className="progress-metrics">
        <ProgressRow
          label="Billing cycle completed"
          value={`${cycleProgress.toFixed(0)}%`}
          width={cycleProgress}
          tone="blue"
        />
        <ProgressRow
          label="Daily average"
          value={`${dailyUsage.toFixed(2)} GB/day`}
          width={Math.min(cycleProgress + 10, 100)}
          tone="green"
        />
        <ProgressRow
          label="Remaining days to project"
          value={`${remainingDays.toFixed(0)} days`}
          width={Math.max(100 - cycleProgress, 0)}
          tone="green"
        />
      </div>
    </motion.div>
  );
}
