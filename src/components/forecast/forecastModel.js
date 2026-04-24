export function getForecastMetrics(used, daysPassed, totalDays, planLimit) {
  const usedValue = Number(used) || 0;
  const daysPassedValue = Number(daysPassed) || 0;
  const totalDaysValue = Number(totalDays) || 0;
  const planLimitValue = Number(planLimit) || 0;

  const dailyUsage = daysPassedValue > 0 ? usedValue / daysPassedValue : 0;
  const predictedTotalUsage = dailyUsage * totalDaysValue;
  const projectedRemainingUsage = Math.max(predictedTotalUsage - usedValue, 0);
  const remainingDays = Math.max(totalDaysValue - daysPassedValue, 0);
  const cycleProgress =
    totalDaysValue > 0
      ? Math.min((daysPassedValue / totalDaysValue) * 100, 100)
      : 0;
  const usedProgress =
    predictedTotalUsage > 0
      ? Math.min((usedValue / predictedTotalUsage) * 100, 100)
      : 0;
  const willExceedPlan =
    planLimitValue > 0 && predictedTotalUsage > planLimitValue;
  const isNearPlanLimit =
    planLimitValue > 0 &&
    predictedTotalUsage >= planLimitValue * 0.85 &&
    predictedTotalUsage <= planLimitValue;
  const projectedOverage = Math.max(predictedTotalUsage - planLimitValue, 0);
  const forecastGap = Math.max(predictedTotalUsage - usedValue, 0);

  return {
    usedValue,
    daysPassedValue,
    totalDaysValue,
    planLimitValue,
    dailyUsage,
    predictedTotalUsage,
    projectedRemainingUsage,
    remainingDays,
    cycleProgress,
    usedProgress,
    willExceedPlan,
    isNearPlanLimit,
    projectedOverage,
    forecastGap,
  };
}
