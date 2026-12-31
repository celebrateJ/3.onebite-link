import { Suspense } from "react";
import type { ReactNode } from "react";
import AccountChangeListener from "@/components/auth/AccountChangeListener";
import ActiveSidebar from "@/components/layout/ActiveSidebar";
import BookmarksProvider from "@/components/link/BookmarksProvider";
import FoldersProvider from "@/components/folder/FoldersProvider";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import { getFolders } from "@/lib/folders";
import { getLinks } from "@/lib/links";

// 헤더와 사이드바가 있는 페이지들의 레이아웃
export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <FoldersProvider foldersPromise={getFolders()}>
      <BookmarksProvider bookmarksPromise={getLinks()}>
        <AccountChangeListener />
        <Header />
        <div className="flex flex-1 flex-col md:flex-row">
          <Suspense fallback={<Sidebar folders={[]} />}>
            <ActiveSidebar />
          </Suspense>
          <main className="min-w-0 flex-1 px-5 pt-9 pb-16">
            <div className="mx-auto max-w-[640px]">{children}</div>
          </main>
        </div>
      </BookmarksProvider>
    </FoldersProvider>
  );
}
