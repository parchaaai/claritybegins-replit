import { Suspense } from "react";
import { CareerDetail } from "./CareerDetail";

export const metadata = { title: "Career | ClarityBegins" };

export default function Page() {
  return (
    <Suspense>
      <CareerDetail />
    </Suspense>
  );
}
