import { Suspense } from "react";
import { PathwayDetail } from "./PathwayDetail";

export const metadata = { title: "Decision route | ClarityBegins" };

export default function Page() {
  return (
    <Suspense>
      <PathwayDetail />
    </Suspense>
  );
}
