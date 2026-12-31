import type { Metadata } from "next";
import { Suspense } from "react";
import FolderBoard from "@/components/board/FolderBoard";
import { getFolders } from "@/lib/folders";

type Props = PageProps<"/folder/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const folders = await getFolders();
  const folder = folders.find((folder) => folder.id === id);

  if (!folder) return {};

  return {
    title: folder.name,
    description: `${folder.name} 폴더에 모아 둔 링크를 확인하세요.`,
  };
}

export default function FolderPage({ params }: Props) {
  return (
    <Suspense>
      <FolderContent params={params} />
    </Suspense>
  );
}

async function FolderContent({ params }: Pick<Props, "params">) {
  return <FolderBoard id={(await params).id} />;
}
