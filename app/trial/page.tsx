import { Suspense } from "react";
import { TrialPlayer } from "./TrialPlayer";

export const metadata = { title: "Trial | ClarityBegins" };

export default function Page() {
  return (
    <Suspense>
      <TrialPlayer />
    </Suspense>
  );
}
