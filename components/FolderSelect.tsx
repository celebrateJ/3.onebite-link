import type { Folder } from "@/lib/bookmarks";

export default function FolderSelect({ folders }: { folders: Folder[] }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      폴더
      <select
        name="folderId"
        required
        defaultValue=""
        className="h-11 cursor-pointer rounded-lg border border-foreground/20 bg-background px-3 font-normal"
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
    </label>
  );
}
