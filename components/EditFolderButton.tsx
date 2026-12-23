"use client";

import { useState } from "react";
import type { Folder } from "@/lib/bookmarks";
import FolderNameModal from "./FolderNameModal";
import { useFolders } from "./FoldersProvider";
import IconActionButton, { PENCIL_ICON } from "./IconActionButton";

export default function EditFolderButton({ folder }: { folder: Folder }) {
  const { renameFolder } = useFolders();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <IconActionButton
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
