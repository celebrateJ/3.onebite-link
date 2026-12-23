import type { Folder } from "@/lib/bookmarks";

export default function FolderSelect({ folders }: { folders: Folder[] }) {
  return (
    <label className="flex flex-col gap-2 text-[13px] leading-[1.4] font-bold">
      폴더
      <span className="relative">
        <select
          name="folderId"
          required
          defaultValue=""
          className="field w-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] py-3 text-[16px] leading-[1.6] font-normal outline-none cursor-pointer appearance-none pr-10 pl-3.5 invalid:text-[var(--placeholder)]"
        >
          <option value="" disabled>
            폴더를 선택하세요
          </option>
          {folders.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute top-1/2 right-3.5 h-2 w-3 -translate-y-1/2 text-[var(--text-sub)]"
        >
          <path d="m1 1.5 5 5 5-5" />
        </svg>
      </span>
    </label>
  );
}
