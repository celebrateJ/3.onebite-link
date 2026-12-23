import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BookmarkBoard from "@/components/BookmarkBoard";
import { bookmarks, folders } from "@/lib/bookmarks";

type Props = PageProps<"/folder/[id]">;

const findFolder = (id: string) => folders.find((folder) => folder.id === id);

export function generateStaticParams() {
  return folders.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const folder = findFolder((await params).id);

  return folder ? { title: `${folder.name} | 한입 링크` } : {};
}

export default function FolderPage({ params }: Props) {
  return (
    <Suspense>
      <FolderContent params={params} />
    </Suspense>
  );
}

async function FolderContent({ params }: Pick<Props, "params">) {
  const folder = findFolder((await params).id);
  if (!folder) notFound();

  return (
    <BookmarkBoard
      title={folder.name}
      bookmarks={bookmarks.filter(({ folderId }) => folderId === folder.id)}
    />
  );
}
