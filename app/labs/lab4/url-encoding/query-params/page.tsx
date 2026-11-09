import { Suspense } from "react";
import QueryCalculator from "./QueryCalculator";

// The server reads ?a=…&b=… so the sum is in the first HTML response.
// QueryCalculator below repeats it on the client with useSearchParams (§4.3.3.1).
export default async function QueryCalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{ a?: string; b?: string }>;
}) {
  const { a = "0", b = "0" } = await searchParams;
  const sum = parseFloat(a) + parseFloat(b);
  return (
    <div id="wd-query-params-page">
      <h2 id="wd-query-server-sum">
        Server: {a} + {b} = {sum}
      </h2>
      <Suspense fallback={<p>Loading calculator…</p>}>
        <QueryCalculator />
      </Suspense>
    </div>
  );
}
