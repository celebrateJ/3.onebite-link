"use client";

import { useState } from "react";
import type { Bookmark } from "@/lib/bookmarks";
import { useBookmarks } from "./BookmarksProvider";
import DeleteModal from "@/components/common/DeleteModal";
import IconActionButton, { TRASH_ICON } from "@/components/common/IconActionButton";

export default function DeleteLinkButton({ bookmark }: { bookmark: Bookmark }) {
  const { deleteBookmark } = useBookmarks();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <IconActionButton
        label={`${bookmark.title} 링크 삭제`}
        iconPath={TRASH_ICON}
        variant="delete"
        onClick={() => setIsOpen(true)}
        className="bg-[var(--surface)] shadow-[var(--shadow-card-hover)]"
      />
      {isOpen && (
        <DeleteModal
          title="링크를 삭제할까요?"
          onDelete={() => deleteBookmark(bookmark.id)}
          onClose={() => setIsOpen(false)}
        >
          <strong>{bookmark.title}</strong> 링크가 삭제돼요.
        </DeleteModal>
      )}
    </>
  );
}
