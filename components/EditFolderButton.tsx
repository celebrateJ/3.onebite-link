"use client";

import { useState } from "react";
import type { Folder } from "@/lib/bookmarks";
import FolderActionButton from "./FolderActionButton";
import FolderNameModal from "./FolderNameModal";
import { useFolders } from "./FoldersProvider";

const PENCIL_ICON =
  "M17 3a2.83 2.83 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3ZM14.5 5.5l4 4";

export default function EditFolderButton({ folder }: { folder: Folder }) {
  const { renameFolder } = useFolders();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <FolderActionButton
        label={`${folder.name} 폴더 수정`}
        iconPath={PENCIL_ICON}
        variant="edit"
        onClick={() => setIsOpen(true)}
      />
      {isOpen && (
        <FolderNameModal
          title="폴더 수정"
          initialName={folder.name}
          onSave={(name) => renameFolder(folder.id, name)}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
