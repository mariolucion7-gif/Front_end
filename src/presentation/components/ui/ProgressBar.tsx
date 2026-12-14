export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="progress-wrap">
      <div className="progress-track">
        <span style={{ width: `${Math.min(100, value)}%` }} />
      </div>
      <small>{value}% arrecadado</small>
    </div>
  );
}
