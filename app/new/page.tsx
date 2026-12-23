import type { Metadata } from "next";
import LinkForm from "@/components/LinkForm";
import { folders } from "@/lib/bookmarks";

export const metadata: Metadata = {
  title: "새 링크 | 한입 링크",
};

export default function NewLinkPage() {
  return (
    <>
      <h1 className="mb-4 text-lg font-semibold">새 링크</h1>
      <LinkForm folders={folders} />
    </>
  );
}
