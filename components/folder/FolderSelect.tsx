import type { Folder } from "@/lib/bookmarks";
import { FIELD_CLASS, LABEL_CLASS } from "@/components/common/fieldStyles";

type Props = {
  folders: Folder[];
  defaultValue?: string;
};

export default function FolderSelect({ folders, defaultValue = "" }: Props) {
  return (
    <label className={LABEL_CLASS}>
      폴더
      <span className="relative">
        <select
          name="folderId"
          required
          defaultValue={defaultValue}
          className={`${FIELD_CLASS} cursor-pointer appearance-none pr-10 invalid:text-[var(--placeholder)]`}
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
