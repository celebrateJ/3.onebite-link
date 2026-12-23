export default function LinkInput({ error }: { error?: string }) {
  return (
    <label className="flex flex-col gap-2 text-[13px] leading-[1.4] font-bold">
      링크
      <input
        type="url"
        name="url"
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "link-error" : undefined}
        placeholder="https://example.com"
        className="field w-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] py-3 text-[16px] leading-[1.6] font-normal outline-none px-3.5 placeholder:text-[var(--placeholder)]"
      />
      {error && (
        <span
          id="link-error"
          role="alert"
          className="font-normal text-[var(--error)]"
        >
          {error}
        </span>
      )}
    </label>
  );
}
