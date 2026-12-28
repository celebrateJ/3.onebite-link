"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Bookmark } from "@/lib/bookmarks";
import { fetchOpenGraph, getLinkErrorMessage } from "@/lib/fetch-open-graph";
import { useBookmarks } from "./BookmarksProvider";
import CancelButton from "@/components/common/CancelButton";
import { FIELD_CLASS, LABEL_CLASS } from "@/components/common/fieldStyles";
import FolderSelect from "@/components/folder/FolderSelect";
import { useFolders } from "@/components/folder/FoldersProvider";
import LinkInput from "./LinkInput";
import Modal from "@/components/common/Modal";
import SaveButton from "@/components/common/SaveButton";

type Props = {
  bookmark: Bookmark;
  onClose: () => void;
};

export default function EditLinkModal({ bookmark, onClose }: Props) {
  const { folders } = useFolders();
  const { updateBookmark } = useBookmarks();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [title, setTitle] = useState(bookmark.title);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");
  const trimmedTitle = title.trim();

  // 링크의 폴더가 삭제됐다면 새 폴더를 고르도록 비워둔다
  const hasFolder = folders.some(({ id }) => id === bookmark.folderId);

  const close = () => dialogRef.current?.close();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trimmedTitle) return;

    const formData = new FormData(e.currentTarget);
    const url = String(formData.get("url")).trim();
    const changes = {
      folderId: String(formData.get("folderId")),
      title: trimmedTitle,
      description: String(formData.get("description")).trim(),
    };

    if (url === bookmark.url) {
      close();
      updateBookmark(bookmark.id, changes);
      return;
    }

    // 주소가 바뀌면 썸네일도 새 페이지의 것으로 바꾼다. 제목과 설명은 입력한 값을 쓴다
    setIsPending(true);
    setError("");
    try {
      const openGraph = await fetchOpenGraph(url);
      // 기다리는 동안 모달을 닫았다면 저장하지 않는다
      if (!dialogRef.current?.open) return;

      close();
      updateBookmark(bookmark.id, {
        ...changes,
        url: openGraph.url,
        thumbnail: openGraph.thumbnail,
      });
    } catch (error) {
      setError(getLinkErrorMessage(error));
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Modal dialogRef={dialogRef} title="링크 수정" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-3.5">
          <LinkInput defaultValue={bookmark.url} error={error} />
          <FolderSelect
            folders={folders}
            defaultValue={hasFolder ? bookmark.folderId : ""}
          />
          <label className={LABEL_CLASS}>
            제목
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              autoComplete="off"
              placeholder="제목을 입력하세요"
              className={FIELD_CLASS}
            />
          </label>
          <label className={LABEL_CLASS}>
            설명
            <textarea
              name="description"
              rows={3}
              defaultValue={bookmark.description}
              placeholder="설명을 입력하세요"
              className={`${FIELD_CLASS} resize-none`}
            />
          </label>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <CancelButton onClick={close} />
          <SaveButton
            label={isPending ? "저장하는 중…" : "저장"}
            disabled={!trimmedTitle || isPending}
          />
        </div>
      </form>
    </Modal>
  );
}
