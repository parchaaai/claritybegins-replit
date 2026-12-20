import { Suspense } from "react";
import { Explore } from "./Explore";

export const metadata = { title: "The World of Careers | ClarityBegins" };

export default function Page() {
  return (
    <Suspense>
      <Explore />
    </Suspense>
  );
}
