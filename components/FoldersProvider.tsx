"use client";

import { createContext, use, useState } from "react";
import type { ReactNode } from "react";
import type { Folder } from "@/lib/bookmarks";

type FoldersContextValue = {
  folders: Folder[];
  addFolder: (name: string) => void;
  deleteFolder: (id: string) => void;
};

const FoldersContext = createContext<FoldersContextValue | null>(null);

type Props = {
  initialFolders: Folder[];
  children: ReactNode;
};

export default function FoldersProvider({ initialFolders, children }: Props) {
  const [folders, setFolders] = useState(initialFolders);

  // TODO: 백엔드 연동 시 저장·삭제 요청으로 교체 (지금은 새로고침하면 초기화된다)
  const addFolder = (name: string) => {
    const folder = { id: crypto.randomUUID(), name };
    setFolders((prev) => [...prev, folder]);
  };

  const deleteFolder = (id: string) => {
    setFolders((prev) => prev.filter((folder) => folder.id !== id));
  };

  return (
    <FoldersContext value={{ folders, addFolder, deleteFolder }}>
      {children}
    </FoldersContext>
  );
}

export function useFolders() {
  const context = use(FoldersContext);
  if (!context) {
    throw new Error("useFolders는 FoldersProvider 안에서 사용해야 합니다.");
  }
  return context;
}
