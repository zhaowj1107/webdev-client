"use client";
import { useState } from "react";
import { HTTP_SERVER } from "./client";

export default function PathParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  const ops = ["add", "subtract", "multiply", "divide"] as const;
  return (
    <div id="wd-path-parameters">
      <h3>Path Parameters</h3>
      <div className="mb-2 flex gap-2">
        <input className="rounded border border-neutral-300 px-3 py-1.5" value={a} onChange={(e) => setA(e.target.value)} id="wd-path-a" type="number" />
        <input className="rounded border border-neutral-300 px-3 py-1.5" value={b} onChange={(e) => setB(e.target.value)} id="wd-path-b" type="number" />
      </div>
      <div className="flex flex-wrap gap-2">
        {ops.map((op) => (
          <a
            key={op}
            id={`wd-path-parameter-${op}`}
            className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
            href={`${HTTP_SERVER}/lab5/${op}/${a}/${b}`}
          >
            {op[0].toUpperCase() + op.slice(1)} {a} and {b}
          </a>
        ))}
      </div>
      <hr />
    </div>
  );
}
