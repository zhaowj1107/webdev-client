"use client";
import { useCallback, useEffect, useState } from "react";

const OPS = [
  { value: "add", label: "+" },
  { value: "subtract", label: "−" },
  { value: "multiply", label: "×" },
  { value: "divide", label: "÷" },
];

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const calculate = useCallback(async () => {
    const params = new URLSearchParams({ a, b, operation });
    const response = await fetch(`/api/lab5/calculator?${params}`);
    const data = await response.json();
    if (!response.ok) {
      setError(data.error);
      setResult(null);
    } else {
      setError(null);
      setResult(data.result);
    }
  }, [a, b, operation]);

  useEffect(() => {
    // Recalculate when the operation changes
    // eslint-disable-next-line react-hooks/set-state-in-effect
    calculate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [operation]);

  const symbol = OPS.find((op) => op.value === operation)?.label;
  return (
    <div id="wd-calculator-next-api">
      <h3>Calculator (Next.js Web API)</h3>
      <div className="flex flex-wrap items-end gap-2">
        <label className="flex flex-col text-sm">
          A
          <input id="wd-calc-a" type="number" className="rounded border border-neutral-300 px-3 py-1.5 w-24" value={a} onChange={(e) => setA(e.target.value)} />
        </label>
        <label className="flex flex-col text-sm">
          Operation
          <select id="wd-calc-operation" className="rounded border border-neutral-300 px-3 py-1.5" value={operation} onChange={(e) => setOperation(e.target.value)}>
            {OPS.map((op) => (
              <option key={op.value} value={op.value}>
                {op.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col text-sm">
          B
          <input id="wd-calc-b" type="number" className="rounded border border-neutral-300 px-3 py-1.5 w-24" value={b} onChange={(e) => setB(e.target.value)} />
        </label>
        <button
          type="button"
          id="wd-calc-calculate"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          onClick={calculate}
        >
          Calculate
        </button>
      </div>
      {error ? (
        <p id="wd-calc-error" className="mt-2 text-red-700">{error}</p>
      ) : (
        <p id="wd-calc-result" className="mt-2 text-lg">
          {a} {symbol} {b} = {result ?? "…"}
        </p>
      )}
      <a
        id="wd-calc-api-link"
        className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
        href={`/api/lab5/calculator?a=${a}&b=${b}&operation=${operation}`}
      >
        Open /api/lab5/calculator
      </a>
      <hr />
    </div>
  );
}
