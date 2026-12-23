export default function LinkInput() {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      링크
      <input
        type="url"
        name="url"
        required
        placeholder="https://example.com"
        className="h-11 rounded-lg border border-foreground/20 bg-background px-3 font-normal placeholder:text-foreground/50"
      />
    </label>
  );
}
