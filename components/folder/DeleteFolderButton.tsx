"use client";

import { useState } from "react";
import type { Folder } from "@/lib/bookmarks";
import DeleteFolderModal from "./DeleteFolderModal";
import IconActionButton, { TRASH_ICON } from "@/components/common/IconActionButton";

type Props = {
  folder: Folder;
  isActive: boolean;
};

export default function DeleteFolderButton({ folder, isActive }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <IconActionButton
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
