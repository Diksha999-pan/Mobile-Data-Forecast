export default function UsageProgressCard({
  usedProgress,
  usedValue,
  projectedRemainingUsage,
}) {
  return (
    <div className="card usage-card">
      <div className="usage-heading">
        <div>
          <p className="eyebrow chart-eyebrow">Projection</p>
          <h2>Used vs Remaining</h2>
        </div>
        <strong>{usedProgress.toFixed(0)}%</strong>
      </div>

      <div className="stacked-progress">
        <div
          className="stacked-progress-used"
          style={{ width: `${usedProgress}%` }}
        />
        <div
          className="stacked-progress-remaining"
          style={{ width: `${Math.max(100 - usedProgress, 0)}%` }}
        />
      </div>

      <div className="usage-legend">
        <span>Used: {usedValue.toFixed(2)} GB</span>
        <span>Remaining: {projectedRemainingUsage.toFixed(2)} GB</span>
      </div>
    </div>
  );
}
