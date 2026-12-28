import { Suspense } from "react";
import AllBoard from "@/components/AllBoard";

export default function Home() {
  return (
    <Suspense>
      <AllBoard />
    </Suspense>
  );
}
