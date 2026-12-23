"use client";

import { usePathname } from "next/navigation";
import type { Folder } from "@/lib/bookmarks";
import Sidebar from "./Sidebar";

// 현재 경로를 읽어 Sidebar에 전달한다
export default function ActiveSidebar({ folders }: { folders: Folder[] }) {
  return <Sidebar folders={folders} currentPath={usePathname()} />;
}
