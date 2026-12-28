"use client";

import { createContext, use } from "react";
import type { ReactNode } from "react";
import type { Folder } from "@/lib/bookmarks";

const FoldersContext = createContext<Promise<Folder[]> | null>(null);

type Props = {
  foldersPromise: Promise<Folder[]>;
  children: ReactNode;
};

export default function FoldersProvider({ foldersPromise, children }: Props) {
  return <FoldersContext value={foldersPromise}>{children}</FoldersContext>;
}

// 폴더 목록을 불러오는 동안 suspend되므로 Suspense 안에서 사용해야 한다
export function useFolders() {
  const foldersPromise = use(FoldersContext);
  if (!foldersPromise) {
    throw new Error("useFolders는 FoldersProvider 안에서 사용해야 합니다.");
  }

  return { folders: use(foldersPromise) };
}
