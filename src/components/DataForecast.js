import { useState } from "react";
import { motion } from "framer-motion";
import AlertToast from "./forecast/AlertToast";
import ForecastChartCard from "./forecast/ForecastChartCard";
import InsightCard from "./forecast/InsightCard";
import InputCard from "./forecast/InputCard";
import ResultCard from "./forecast/ResultCard";
import StatusBanner from "./forecast/StatusBanner";
import UsageProgressCard from "./forecast/UsageProgressCard";
import { getAutoAlert } from "./forecast/forecastHelpers";
import { getForecastMetrics } from "./forecast/forecastModel";

export default function DataForecast() {
  const [used, setUsed] = useState("10");
  const [daysPassed, setDaysPassed] = useState("0");
  const [totalDays, setTotalDays] = useState("0");
  const [planLimit, setPlanLimit] = useState("0");

  const metrics = getForecastMetrics(used, daysPassed, totalDays, planLimit);
  const autoAlert = getAutoAlert(
    metrics.cycleProgress,
    metrics.dailyUsage,
    metrics.predictedTotalUsage
  );

  return (
    <div className="page">
      <motion.section
        className="forecast-shell"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="page-header">
          <p className="eyebrow page-eyebrow">Mobile Data Forecast</p>
        </div>

        <div className="hero-card">
          <StatusBanner
            willExceedPlan={metrics.willExceedPlan}
            isNearPlanLimit={metrics.isNearPlanLimit}
            projectedOverage={metrics.projectedOverage}
            planLimitValue={metrics.planLimitValue}
            dailyUsage={metrics.dailyUsage}
            remainingDays={metrics.remainingDays}
          />

          <AlertToast alert={autoAlert} />

          <div className="dashboard-grid">
            <div className="dashboard-column">
              <div className="card-grid">
                <InputCard
                  label="Total data used"
                  value={used}
                  setValue={setUsed}
                  unit="GB"
                />
                <InputCard
                  label="Days passed in billing cycle"
                  value={daysPassed}
                  setValue={setDaysPassed}
                  unit="Days"
                />
                <InputCard
                  label="Total days in cycle"
                  value={totalDays}
                  setValue={setTotalDays}
                  unit="Days"
                />
                <InputCard
                  label="Data plan (optional)"
                  value={planLimit}
                  setValue={setPlanLimit}
                  unit="GB"
                />
              </div>

              <div className="results-grid">
                <ResultCard
                  title="Daily usage"
                  value={metrics.dailyUsage.toFixed(2)}
                  unit="GB/day"
                  tone="primary"
                />
                <ResultCard
                  title="Predicted total usage"
                  value={metrics.predictedTotalUsage.toFixed(2)}
                  unit="GB"
                  tone="accent"
                />
              </div>

              <UsageProgressCard
                usedProgress={metrics.usedProgress}
                usedValue={metrics.usedValue}
                projectedRemainingUsage={metrics.projectedRemainingUsage}
              />

              <div className="insights-grid">
                <InsightCard
                  eyebrow="How It Works"
                  title="Forecast based on daily average"
                  body={`You have used ${metrics.usedValue.toFixed(
                    2
                  )} GB in ${metrics.daysPassedValue.toFixed(
                    0
                  )} days, so your average is ${metrics.dailyUsage.toFixed(
                    2
                  )} GB/day.`}
                />
              </div>
            </div>

            <ForecastChartCard
              usedValue={metrics.usedValue}
              forecastGap={metrics.forecastGap}
              predictedTotalUsage={metrics.predictedTotalUsage}
              cycleProgress={metrics.cycleProgress}
              dailyUsage={metrics.dailyUsage}
              remainingDays={metrics.remainingDays}
            />
          </div>
        </div>
      </motion.section>
    </div>
  );
}
