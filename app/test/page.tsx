import Link from "next/link";

export default function TestPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 p-8">
      <h1 className="text-4xl font-bold">test</h1>
      <p>임시 테스트 페이지입니다.</p>
      <Link href="/" className="underline underline-offset-4 hover:opacity-70">
        홈으로
      </Link>
    </main>
  );
}
