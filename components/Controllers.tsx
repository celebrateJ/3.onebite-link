type ControllersProps = {
  isRunning: boolean;
  canStart: boolean;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
};

const buttonClass =
  "rounded-md border border-current px-4 py-2 font-medium transition duration-150 ease-out enabled:hover:-translate-y-0.5 enabled:hover:opacity-70 enabled:hover:shadow-md enabled:active:translate-y-0 enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 motion-reduce:transition-none motion-reduce:transform-none";

export default function Controllers({
  isRunning,
  canStart,
  onStart,
  onStop,
  onReset,
}: ControllersProps) {
  return (
    <div className="flex gap-3">
      <button type="button" className={buttonClass} onClick={onStart} disabled={isRunning || !canStart}>
        시작
      </button>
      <button type="button" className={buttonClass} onClick={onStop} disabled={!isRunning}>
        정지
      </button>
      <button type="button" className={buttonClass} onClick={onReset}>
        초기화
      </button>
    </div>
  );
}
