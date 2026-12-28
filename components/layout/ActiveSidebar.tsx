"use client";

import { usePathname } from "next/navigation";
import { useFolders } from "@/components/folder/FoldersProvider";
import Sidebar from "./Sidebar";

// 현재 경로와 폴더 목록을 읽어 Sidebar에 전달한다
export default function ActiveSidebar() {
  const { folders } = useFolders();

  return <Sidebar folders={folders} currentPath={usePathname()} />;
}
