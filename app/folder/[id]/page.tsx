import type { Metadata } from "next";
import { Suspense } from "react";
import FolderBoard from "@/components/FolderBoard";
import { bookmarks, folders } from "@/lib/bookmarks";

type Props = PageProps<"/folder/[id]">;

export function generateStaticParams() {
  return folders.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const folder = folders.find((folder) => folder.id === id);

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
  const { id } = await params;

  return (
    <FolderBoard
      id={id}
      bookmarks={bookmarks.filter(({ folderId }) => folderId === id)}
    />
  );
}
