import { FIELD_CLASS, LABEL_CLASS } from "@/components/common/fieldStyles";

type Props = {
  label: string;
  type: "email" | "password";
  autoComplete: string;
  placeholder: string;
};

export default function AuthInput({ label, ...inputProps }: Props) {
  return (
    <label className={LABEL_CLASS}>
      {label}
      <input {...inputProps} required className={FIELD_CLASS} />
    </label>
  );
}
