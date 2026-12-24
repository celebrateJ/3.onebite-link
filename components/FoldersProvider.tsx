"use client";

import { createContext, use, useState } from "react";
import type { ReactNode } from "react";
import type { Folder } from "@/lib/bookmarks";

type FoldersContextValue = {
  foldersPromise: Promise<Folder[]>;
  deletedIds: string[];
  deleteFolder: (id: string) => void;
};

const FoldersContext = createContext<FoldersContextValue | null>(null);

type Props = {
  foldersPromise: Promise<Folder[]>;
  children: ReactNode;
};

export default function FoldersProvider({ foldersPromise, children }: Props) {
  // TODO: 백엔드 연동 시 삭제 요청으로 교체 (지금은 새로고침하면 초기화된다)
  const [deletedIds, setDeletedIds] = useState<string[]>([]);

  const deleteFolder = (id: string) => {
    setDeletedIds((prev) => [...prev, id]);
  };

  return (
    <FoldersContext
      value={{ foldersPromise, deletedIds, deleteFolder }}
    >
      {children}
    </FoldersContext>
  );
}

// 폴더 목록을 불러오는 동안 suspend되므로 Suspense 안에서 사용해야 한다
export function useFolders() {
  const context = use(FoldersContext);
  if (!context) {
    throw new Error("useFolders는 FoldersProvider 안에서 사용해야 합니다.");
  }

  const { foldersPromise, deletedIds, deleteFolder } = context;
  const folders = use(foldersPromise).filter(
    ({ id }) => !deletedIds.includes(id),
  );

  return { folders, deleteFolder };
}
