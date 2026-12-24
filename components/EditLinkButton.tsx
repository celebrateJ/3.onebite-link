"use client";

import { Suspense, useState } from "react";
import type { Bookmark } from "@/lib/bookmarks";
import EditLinkModal from "./EditLinkModal";
import IconActionButton, { PENCIL_ICON } from "./IconActionButton";

export default function EditLinkButton({ bookmark }: { bookmark: Bookmark }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <IconActionButton
        label={`${bookmark.title} 링크 수정`}
        iconPath={PENCIL_ICON}
        variant="edit"
        onClick={() => setIsOpen(true)}
        className="bg-[var(--surface)] shadow-[var(--shadow-card-hover)]"
      />
      {isOpen && (
        <Suspense>
          <EditLinkModal bookmark={bookmark} onClose={() => setIsOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
