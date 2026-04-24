import { motion } from "framer-motion";

export default function StatusBanner({
  willExceedPlan,
  isNearPlanLimit,
  projectedOverage,
  planLimitValue,
  dailyUsage,
  remainingDays,
}) {
  const statusClass = willExceedPlan
    ? "danger"
    : isNearPlanLimit
      ? "warning"
      : "safe-banner";

  return (
    <motion.div
      className={`warning-card ${statusClass}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <strong>
        {willExceedPlan
          ? "You may exceed your plan"
          : isNearPlanLimit
            ? "Forecast is approaching your plan limit"
            : "You are on track"}
      </strong>
      <span>
        {willExceedPlan
          ? `${projectedOverage.toFixed(2)} GB above your ${planLimitValue.toFixed(
              0
            )} GB plan`
          : isNearPlanLimit
            ? `${dailyUsage.toFixed(2)} GB/day is close to your ${planLimitValue.toFixed(
                0
              )} GB plan`
            : `${dailyUsage.toFixed(2)} GB/day over ${remainingDays.toFixed(
                0
              )} remaining days`}
      </span>
    </motion.div>
  );
}
