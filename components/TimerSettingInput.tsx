import { MAX_MINUTES, MIN_MINUTES } from "@/lib/timer-storage";

type TimerSettingInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function TimerSettingInput({ value, onChange }: TimerSettingInputProps) {
  return (
    <label className="flex items-center gap-2">
      <span>타이머 시간</span>
      <input
        type="number"
        inputMode="numeric"
        min={MIN_MINUTES}
        max={MAX_MINUTES}
        step={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-24 rounded-md border border-current bg-transparent px-3 py-2"
      />
      <span>분</span>
    </label>
  );
}
