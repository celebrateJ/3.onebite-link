import type { Metadata } from "next";
import { Suspense } from "react";
import ActiveSidebar from "@/components/layout/ActiveSidebar";
import BookmarksProvider from "@/components/link/BookmarksProvider";
import FoldersProvider from "@/components/folder/FoldersProvider";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import { getFolders } from "@/lib/folders";
import { getLinks } from "@/lib/links";
import "./globals.css";

export const metadata: Metadata = {
  title: "한입 링크",
  description: "링크를 폴더별로 모아 보는 북마크 서비스",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <FoldersProvider foldersPromise={getFolders()}>
          <BookmarksProvider bookmarksPromise={getLinks()}>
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
      </body>
    </html>
  );
}
