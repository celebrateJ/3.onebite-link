import { Suspense } from "react";
import AllBoard from "@/components/board/AllBoard";

export default function Home() {
  return (
    <Suspense>
      <AllBoard />
    </Suspense>
  );
}
