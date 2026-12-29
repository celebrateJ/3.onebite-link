import { FIELD_CLASS, LABEL_CLASS } from "@/components/common/fieldStyles";

type Props = {
  label: string;
  type: "email" | "password";
  autoComplete: string;
  placeholder: string;
  value?: string;
  onValueChange?: (value: string) => void;
};

export default function AuthInput({
  label,
  onValueChange,
  ...inputProps
}: Props) {
  return (
    <label className={LABEL_CLASS}>
      {label}
      <input
        {...inputProps}
        onChange={onValueChange && ((e) => onValueChange(e.target.value))}
        required
        className={FIELD_CLASS}
      />
    </label>
  );
}
