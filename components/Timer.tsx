type TimerProps = {
  remainingMs: number;
};

function formatTime(ms: number) {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function Timer({ remainingMs }: TimerProps) {
  return (
    <p className="font-mono text-7xl font-semibold tabular-nums" aria-live="polite">
      {formatTime(remainingMs)}
    </p>
  );
}
