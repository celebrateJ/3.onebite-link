"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";
import { deleteFolder } from "@/app/actions/folders";
import type { Folder } from "@/lib/bookmarks";
import DeleteModal from "@/components/common/DeleteModal";

type Props = {
  folder: Folder;
  // 지금 보고 있는 폴더인지 여부
  isActive: boolean;
  onClose: () => void;
};

export default function DeleteFolderModal({ folder, isActive, onClose }: Props) {
  const router = useRouter();

  const handleDelete = async () => {
    await deleteFolder(folder.id);
    // 이동과 목록 갱신을 함께 반영해 삭제된 폴더 화면이 잠깐 보이지 않게 한다
    startTransition(() => {
      if (isActive) router.replace("/");
      router.refresh();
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
