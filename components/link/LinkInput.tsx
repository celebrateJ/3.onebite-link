import { useId } from "react";
import { FIELD_CLASS, LABEL_CLASS } from "@/components/common/fieldStyles";

type Props = {
  defaultValue?: string;
  error?: string;
};

export default function LinkInput({ defaultValue, error }: Props) {
  const errorId = useId();

  return (
    <label className={LABEL_CLASS}>
      링크
      <input
        type="url"
        name="url"
        required
        defaultValue={defaultValue}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        placeholder="https://example.com"
        className={FIELD_CLASS}
      />
      {error && (
        <span
          id={errorId}
          role="alert"
          className="font-normal text-[var(--error)]"
        >
          {error}
        </span>
      )}
    </label>
  );
}
