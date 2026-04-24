export function getAutoAlert(cycleProgress, dailyUsage, predictedTotalUsage) {
  if (predictedTotalUsage >= 25) {
    return {
      level: "warning",
      title: "High usage alert",
      body: "Your current trend suggests heavy month-end usage.",
    };
  }

  if (cycleProgress >= 75 && dailyUsage <= 0.35) {
    return {
      level: "info",
      title: "Savings alert",
      body: "Your average usage is low for this stage of the month.",
    };
  }

  return null;
}
