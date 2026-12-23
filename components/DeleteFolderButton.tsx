"use client";

import { useState } from "react";
import type { Folder } from "@/lib/bookmarks";
import DeleteFolderModal from "./DeleteFolderModal";
import FolderActionButton from "./FolderActionButton";

const TRASH_ICON =
  "M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6M10 11v6M14 11v6";

type Props = {
  folder: Folder;
  isActive: boolean;
};

export default function DeleteFolderButton({ folder, isActive }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <FolderActionButton
        label={`${folder.name} 폴더 삭제`}
        iconPath={TRASH_ICON}
        variant="delete"
        onClick={() => setIsOpen(true)}
      />
      {isOpen && (
        <DeleteFolderModal
          folder={folder}
          isActive={isActive}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
