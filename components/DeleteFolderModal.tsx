"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";
import type { Folder } from "@/lib/bookmarks";
import DeleteModal from "./DeleteModal";
import { useFolders } from "./FoldersProvider";

type Props = {
  folder: Folder;
  // 지금 보고 있는 폴더인지 여부
  isActive: boolean;
  onClose: () => void;
};

export default function DeleteFolderModal({ folder, isActive, onClose }: Props) {
  const { deleteFolder } = useFolders();
  const router = useRouter();

  const handleDelete = () => {
    // 이동과 삭제를 함께 반영해 삭제된 폴더 화면이 잠깐 보이지 않게 한다
    startTransition(() => {
      if (isActive) router.replace("/");
      deleteFolder(folder.id);
    });
  };

  return (
    <DeleteModal
      title="폴더를 삭제할까요?"
      onDelete={handleDelete}
      onClose={onClose}
    >
      <strong>{folder.name}</strong> 폴더가 삭제돼요. 폴더 안의 링크는 All에
      그대로 남아요.
    </DeleteModal>
  );
}
