"use client";

import { useRouter } from "next/navigation";
import { startTransition, useRef } from "react";
import type { Folder } from "@/lib/bookmarks";
import CancelButton from "./CancelButton";
import { useFolders } from "./FoldersProvider";
import Modal from "./Modal";

type Props = {
  folder: Folder;
  // 지금 보고 있는 폴더인지 여부
  isActive: boolean;
  onClose: () => void;
};

export default function DeleteFolderModal({ folder, isActive, onClose }: Props) {
  const { deleteFolder } = useFolders();
  const router = useRouter();

  const dialogRef = useRef<HTMLDialogElement>(null);

  const close = () => dialogRef.current?.close();

  const handleDelete = () => {
    close();
    // 이동과 삭제를 함께 반영해 삭제된 폴더 화면이 잠깐 보이지 않게 한다
    startTransition(() => {
      if (isActive) router.replace("/");
      deleteFolder(folder.id);
    });
  };

  return (
    <Modal
      dialogRef={dialogRef}
      title="폴더를 삭제할까요?"
      onClose={onClose}
    >
      <p className="mb-5 break-words">
        <strong>{folder.name}</strong> 폴더가 삭제돼요. 폴더 안의 링크는
        All에 그대로 남아요.
      </p>
      <div className="grid grid-cols-2 gap-3">
        <CancelButton onClick={close} />
        <button
          type="button"
          onClick={handleDelete}
          className="button-danger-hover cursor-pointer rounded-[12px] bg-[var(--error)] px-6 py-3.5 text-[16px] font-bold text-white"
        >
          삭제
        </button>
      </div>
    </Modal>
  );
}
