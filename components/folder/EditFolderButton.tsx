"use client";

import { useState } from "react";
import { renameFolder } from "@/app/actions/folders";
import type { Folder } from "@/lib/bookmarks";
import FolderNameModal from "./FolderNameModal";
import IconActionButton, { PENCIL_ICON } from "@/components/common/IconActionButton";

export default function EditFolderButton({ folder }: { folder: Folder }) {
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
