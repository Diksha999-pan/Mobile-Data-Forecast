export default function ProgressRow({ label, value, width, tone }) {
  return (
    <div className="progress-row">
      <div className="progress-copy">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="progress-track">
        <div
          className={`progress-fill ${tone}`}
          style={{ width: `${Math.min(width, 100)}%` }}
        />
      </div>
    </div>
  );
}
