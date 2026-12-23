export default function LinkInput() {
  return (
    <label className="flex flex-col gap-2 text-[13px] leading-[1.4] font-bold">
      링크
      <input
        type="url"
        name="url"
        required
        placeholder="https://example.com"
        className="field w-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] py-3 text-[16px] leading-[1.6] font-normal outline-none px-3.5 placeholder:text-[var(--placeholder)]"
      />
    </label>
  );
}
